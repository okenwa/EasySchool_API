# School Suite Backend - Quick Start Guide

## ✅ Setup Complete!

Your PostgreSQL Docker environment is now running! All containers are healthy and ready to use.

## 🐳 Running Services

| Service | Status | Port | URL |
|---------|--------|------|-----|
| **PostgreSQL 16** | ✅ Running | 5432 | localhost:5432 |
| **pgAdmin** | ✅ Running | 5050 | http://localhost:5050 |
| **Redis** | ✅ Running | 6379 | localhost:6379 |

## 📝 Database Connection Details

```env
Host: localhost
Port: 5432
User: postgres
Password: postgres123
Database: school_suite
```

## 🚀 Quick Commands

### Start the Backend Application

```bash
npm run start:dev
```

The application will automatically connect to PostgreSQL running in Docker.

### Manage Docker Containers

```bash
# Start containers
npm run docker:up

# Stop containers (keeps data)
npm run docker:down

# View logs
npm run docker:logs

# Reset everything (deletes all data)
npm run docker:reset

# Test database connection
npm run test:db
```

### Check Container Status

```bash
docker-compose ps
```

### View PostgreSQL Logs

```bash
docker-compose logs -f postgres
```

## 🗄️ Database Management

### Option 1: pgAdmin (Web UI)

1. Open http://localhost:5050
2. Login:
   - Email: `admin@schoolsuite.com`
   - Password: `admin123`
3. Add server:
   - Name: `School Suite Local`
   - Host: `postgres` (or `localhost` from host machine)
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres123`

### Option 2: Command Line

```bash
# Connect to PostgreSQL
docker exec -it school-suite-postgres psql -U postgres -d school_suite

# Common commands:
\dt          # List tables
\d+ table    # Describe table
\l           # List databases
\q           # Quit
```

### Option 3: Your Favorite Database Tool

Use any PostgreSQL client (DBeaver, DataGrip, TablePlus, etc.) with the connection details above.

## 📊 Initialize Database

### Run Migrations (if any exist)

```bash
npm run migration:run
```

### Seed Sample Data

```bash
npm run db:seed
```

### Create Super Admin User

```bash
npm run admin:create
```

## 🔧 Development Workflow

1. **Start Docker**
   ```bash
   npm run docker:up
   ```

2. **Start Development Server**
   ```bash
   npm run start:dev
   ```

3. **Make Changes** - The server will auto-reload on file changes

4. **Test** - Run tests as needed
   ```bash
   npm test
   ```

5. **Stop Docker** (when done)
   ```bash
   npm run docker:down
   ```

## 🌐 API Endpoints

Once the application is running:

- **REST API**: http://localhost:3000/api
- **GraphQL** (when enabled): http://localhost:3000/graphql
- **Health Check**: http://localhost:3000/health

## 📖 Documentation

For more details, see:
- [DOCKER_SETUP.md](./DOCKER_SETUP.md) - Complete Docker setup guide
- [README.md](./README.md) - Project overview

## ⚠️ Troubleshooting

### Containers won't start

```bash
# Check what's running
docker-compose ps

# Check logs
docker-compose logs

# Reset everything
npm run docker:reset
```

### Can't connect to database

```bash
# Test connection
npm run test:db

# Check PostgreSQL status
docker exec -it school-suite-postgres pg_isready -U postgres
```

### Port already in use

Edit `docker-compose.yml` and change the port mapping:
```yaml
ports:
  - "5433:5432"  # Use port 5433 instead
```

Then update `.env`:
```env
DB_PORT=5433
```

## 🎯 Next Steps

1. ✅ Docker containers are running
2. ✅ Database is accessible
3. 📝 Initialize database schema: `npm run migration:run`
4. 📝 Seed data (optional): `npm run db:seed`
5. 📝 Create admin user: `npm run admin:create`
6. 🚀 Start development: `npm run start:dev`

Happy coding! 🎉

