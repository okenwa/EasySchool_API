#!/usr/bin/env node

/**
 * Test script to verify Docker PostgreSQL connection
 * Usage: node scripts/test-docker-db.js
 */

const { Client } = require('pg');
require('dotenv').config();

const config = {
  host: process.env.DB_HOST || 'localhost',
  port: parseInt(process.env.DB_PORT || '5432', 10),
  user: process.env.DB_USER || 'postgres',
  password: process.env.DB_PASSWORD || 'postgres123',
  database: process.env.DB_NAME || 'school_suite',
};

async function testConnection() {
  console.log('🔍 Testing PostgreSQL Connection...\n');
  console.log('Configuration:');
  console.log(`  Host: ${config.host}`);
  console.log(`  Port: ${config.port}`);
  console.log(`  User: ${config.user}`);
  console.log(`  Database: ${config.database}\n`);

  const client = new Client(config);

  try {
    console.log('⏳ Connecting to PostgreSQL...');
    await client.connect();
    console.log('✅ Connected successfully!\n');

    // Test query
    console.log('⏳ Running test query...');
    const result = await client.query('SELECT version();');
    console.log('✅ Query executed successfully!\n');
    console.log('PostgreSQL Version:');
    console.log(`  ${result.rows[0].version}\n`);

    // Check extensions
    console.log('⏳ Checking installed extensions...');
    const extensions = await client.query(
      "SELECT extname, extversion FROM pg_extension WHERE extname IN ('uuid-ossp', 'pgcrypto');"
    );
    console.log('✅ Extensions:');
    if (extensions.rows.length > 0) {
      extensions.rows.forEach(ext => {
        console.log(`  - ${ext.extname} (version ${ext.extversion})`);
      });
    } else {
      console.log('  ⚠️  No extensions found. Init script may not have run.');
    }
    console.log('');

    // Check if database exists
    const dbCheck = await client.query(
      "SELECT datname FROM pg_database WHERE datname = $1",
      [config.database]
    );
    console.log('✅ Database check:');
    console.log(`  Database '${config.database}' exists: ${dbCheck.rows.length > 0 ? 'Yes' : 'No'}\n`);

    // Get table count
    const tables = await client.query(
      "SELECT COUNT(*) as count FROM information_schema.tables WHERE table_schema = 'public'"
    );
    console.log('📊 Tables in database:');
    console.log(`  Total tables: ${tables.rows[0].count}\n`);

    console.log('🎉 All tests passed! Your PostgreSQL Docker setup is working correctly.');
    
  } catch (error) {
    console.error('❌ Connection failed!\n');
    console.error('Error details:');
    console.error(`  Message: ${error.message}`);
    console.error(`  Code: ${error.code || 'N/A'}`);
    
    console.error('\n💡 Troubleshooting tips:');
    console.error('  1. Make sure Docker containers are running:');
    console.error('     npm run docker:up');
    console.error('  2. Check container status:');
    console.error('     docker-compose ps');
    console.error('  3. Check PostgreSQL logs:');
    console.error('     docker-compose logs postgres');
    console.error('  4. Verify .env file has correct credentials');
    
    process.exit(1);
  } finally {
    await client.end();
  }
}

testConnection();


