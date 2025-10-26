const { Client } = require('pg');
require('dotenv').config();

// Seed data script for initial setup
async function seedData() {
  const client = new Client({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 5432,
    user: process.env.DB_USER || 'postgres',
    password: process.env.DB_PASSWORD || '',
    database: process.env.DB_NAME || 'school_suite',
  });

  try {
    console.log('🔌 Connecting to database...');
    await client.connect();

    // Create default tenant
    console.log('🏢 Creating default tenant...');
    const tenantResult = await client.query(`
      INSERT INTO tenants (id, name, subdomain, domain, "contactEmail", "isActive", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), 'Default School', 'default', 'localhost', 'admin@schoolsuite.com', true, NOW(), NOW())
      RETURNING id
    `);
    
    const tenantId = tenantResult.rows[0].id;
    console.log(`✅ Default tenant created with ID: ${tenantId}`);

    // Create default school
    console.log('🏫 Creating default school...');
    const schoolResult = await client.query(`
      INSERT INTO schools (id, "tenantId", name, "shortName", address, email, "isActive", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, 'Default School', 'DS', '123 School Street, City, State', 'info@schoolsuite.com', true, NOW(), NOW())
      RETURNING id
    `, [tenantId]);
    
    const schoolId = schoolResult.rows[0].id;
    console.log(`✅ Default school created with ID: ${schoolId}`);

    // Create default subscription
    console.log('💳 Creating default subscription...');
    await client.query(`
      INSERT INTO subscriptions (id, "tenantId", plan, status, "startDate", "endDate", amount, "studentLimit", "staffLimit", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, 'premium', 'active', NOW(), NOW() + INTERVAL '1 year', 0, 1000, 100, NOW(), NOW())
    `, [tenantId]);

    // Create super admin user
    console.log('👤 Creating super admin user...');
    const bcrypt = require('bcrypt');
    const hashedPassword = await bcrypt.hash('admin123', 12);
    
    const userResult = await client.query(`
      INSERT INTO users (id, "tenantId", "schoolId", email, password, role, "isActive", "isEmailVerified", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, 'admin@schoolsuite.com', $3, 'super_admin', true, true, NOW(), NOW())
      RETURNING id
    `, [tenantId, schoolId, hashedPassword]);
    
    const userId = userResult.rows[0].id;
    console.log(`✅ Super admin user created with ID: ${userId}`);

    // Create user profile
    console.log('👤 Creating user profile...');
    await client.query(`
      INSERT INTO user_profiles (id, "tenantId", "schoolId", "userId", "firstName", "lastName", "phoneNumber", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, $3, 'Super', 'Admin', '+1234567890', NOW(), NOW())
    `, [tenantId, schoolId, userId]);

    // Create default academic year
    console.log('📅 Creating default academic year...');
    const academicYearResult = await client.query(`
      INSERT INTO academic_years (id, "tenantId", "schoolId", name, "startDate", "endDate", "isCurrent", "isActive", "createdAt", "updatedAt")
      VALUES (gen_random_uuid(), $1, $2, '2024-2025', '2024-04-01', '2025-03-31', true, true, NOW(), NOW())
      RETURNING id
    `, [tenantId, schoolId]);
    
    const academicYearId = academicYearResult.rows[0].id;
    console.log(`✅ Default academic year created with ID: ${academicYearId}`);

    // Create sample classes
    console.log('📚 Creating sample classes...');
    const classes = [
      { name: 'Nursery', shortName: 'N', maxStudents: 25 },
      { name: 'LKG', shortName: 'LKG', maxStudents: 25 },
      { name: 'UKG', shortName: 'UKG', maxStudents: 25 },
      { name: 'Class 1', shortName: '1', maxStudents: 30 },
      { name: 'Class 2', shortName: '2', maxStudents: 30 },
      { name: 'Class 3', shortName: '3', maxStudents: 30 },
      { name: 'Class 4', shortName: '4', maxStudents: 30 },
      { name: 'Class 5', shortName: '5', maxStudents: 30 },
      { name: 'Class 6', shortName: '6', maxStudents: 35 },
      { name: 'Class 7', shortName: '7', maxStudents: 35 },
      { name: 'Class 8', shortName: '8', maxStudents: 35 },
      { name: 'Class 9', shortName: '9', maxStudents: 40 },
      { name: 'Class 10', shortName: '10', maxStudents: 40 },
      { name: 'Class 11', shortName: '11', maxStudents: 40 },
      { name: 'Class 12', shortName: '12', maxStudents: 40 },
    ];

    for (const cls of classes) {
      await client.query(`
        INSERT INTO classes (id, "tenantId", "academicYearId", name, "shortName", "maxStudents", "isActive", "createdAt", "updatedAt")
        VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, true, NOW(), NOW())
      `, [tenantId, academicYearId, cls.name, cls.shortName, cls.maxStudents]);
    }

    console.log('✅ Sample classes created');

    // Create sample subjects
    console.log('📖 Creating sample subjects...');
    const subjects = [
      { name: 'English', shortName: 'ENG', type: 'core', category: 'language', maxMarks: 100 },
      { name: 'Mathematics', shortName: 'MATH', type: 'core', category: 'mathematics', maxMarks: 100 },
      { name: 'Science', shortName: 'SCI', type: 'core', category: 'science', maxMarks: 100 },
      { name: 'Social Studies', shortName: 'SS', type: 'core', category: 'social_studies', maxMarks: 100 },
      { name: 'Hindi', shortName: 'HIN', type: 'core', category: 'language', maxMarks: 100 },
      { name: 'Computer Science', shortName: 'CS', type: 'core', category: 'computer_science', maxMarks: 100 },
      { name: 'Physical Education', shortName: 'PE', type: 'core', category: 'physical_education', maxMarks: 50 },
      { name: 'Art', shortName: 'ART', type: 'elective', category: 'arts', maxMarks: 50 },
    ];

    // Get all classes to assign subjects
    const classResult = await client.query('SELECT id FROM classes WHERE "tenantId" = $1', [tenantId]);
    
    for (const cls of classResult.rows) {
      for (const subject of subjects) {
        await client.query(`
          INSERT INTO subjects (id, "tenantId", "classId", name, "shortName", type, category, "maxMarks", "passMarks", "isActive", "createdAt", "updatedAt")
          VALUES (gen_random_uuid(), $1, $2, $3, $4, $5, $6, $7, 33, true, NOW(), NOW())
        `, [tenantId, cls.id, subject.name, subject.shortName, subject.type, subject.category, subject.maxMarks]);
      }
    }

    console.log('✅ Sample subjects created');

    console.log('🎉 Database seeding completed successfully!');
    console.log('\n📋 Default credentials:');
    console.log('Email: admin@schoolsuite.com');
    console.log('Password: admin123');
    console.log('\n⚠️  Please change the default password after first login!');
    
  } catch (error) {
    console.error('❌ Error seeding database:', error.message);
    process.exit(1);
  } finally {
    await client.end();
  }
}

// Run seeding
seedData();
