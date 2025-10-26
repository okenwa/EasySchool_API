# Docker Setup Guide for School Suite

This guide will help you set up PostgreSQL using Docker for the School Suite backend.

## Prerequisites

- Docker Desktop installed and running
- Docker Compose installed (comes with Docker Desktop)

## What's Included

The `docker-compose.yml` file sets up:

1. **PostgreSQL 16** - Main database server
   - Port: `5432`
   - Username: `postgres`
   - Password: `postgres123`
   - Database: `school_suite`

2. **pgAdmin** - Database management UI
   - URL: `http://localhost:5050`
   - Email: `admin@schoolsuite.com`
   - Password: `admin123`

3. **Redis** - For caching and queue management (BullMQ)
   - Port: `6379`

## Quick Start

### 1. Start Docker Containers

```bash
npm run docker:up
```

Or manually:
```bash
docker-compose up -d
```

### 2. Verify Containers are Running

```bash
docker-compose ps
```

You should see three containers running:
- `school-suite-postgres`
- `school-suite-pgadmin`
- `school-suite-redis`

### 3. Check Database Logs

```bash
npm run docker:logs
```

Or for PostgreSQL only:
```bash
docker-compose logs -f postgres
```

### 4. Test Database Connection

```bash
npm run test:db
```

Or manually test with PowerShell:
```powershell
.\scripts\test-db-connection.ps1
```

### 5. Run the Application

```bash
npm run start:dev
```

The application will automatically connect to PostgreSQL running in Docker.

## Database Management

### Using pgAdmin

1. Open your browser and go to: `http://localhost:5050`
2. Login with:
   - Email: `admin@schoolsuite.com`
   - Password: `admin123`
3. Add a new server:
   - **General Tab:**
     - Name: `School Suite Local`
   - **Connection Tab:**
     - Host: `postgres` (or `localhost` from host machine)
     - Port: `5432`
     - Username: `postgres`
     - Password: `postgres123`
     - Database: `school_suite`

### Using Command Line

Connect to PostgreSQL directly:
```bash
docker exec -it school-suite-postgres psql -U postgres -d school_suite
```

## Database Operations

### Initialize Database Schema

The database schema will be automatically created when you start the application (synchronize is enabled in development).

Alternatively, run migrations:
```bash
npm run migration:run
```

### Seed Data

```bash
npm run db:seed
```

### Create Super Admin

```bash
npm run admin:create
```

### Reset Database

To completely reset the database and start fresh:
```bash
npm run docker:reset
```

This will:
1. Stop and remove all containers
2. Delete all volumes (data)
3. Start fresh containers

## Useful Docker Commands

### Stop Containers (keeps data)
```bash
npm run docker:down
# or
docker-compose down
```

### Stop and Remove All Data
```bash
docker-compose down -v
```

### View Logs
```bash
# All services
docker-compose logs -f

# PostgreSQL only
docker-compose logs -f postgres

# Last 100 lines
docker-compose logs --tail=100 postgres
```

### Restart Containers
```bash
docker-compose restart
```

### Execute Commands in Container
```bash
# Open bash shell in PostgreSQL container
docker exec -it school-suite-postgres bash

# Run psql
docker exec -it school-suite-postgres psql -U postgres -d school_suite

# Create database backup
docker exec school-suite-postgres pg_dump -U postgres school_suite > backup.sql

# Restore database backup
docker exec -i school-suite-postgres psql -U postgres school_suite < backup.sql
```

## Environment Variables

Make sure your `.env` file has the following PostgreSQL configuration:

```env
# Database Configuration - PostgreSQL
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=school_suite

# Don't use SQLite
USE_SQLITE=false
```

## Troubleshooting

### Port Already in Use

If port 5432 is already in use:

1. **Option A:** Stop the conflicting service
   ```bash
   # On Windows, find what's using port 5432
   netstat -ano | findstr :5432
   # Kill the process (replace PID with actual process ID)
   taskkill /PID <PID> /F
   ```

2. **Option B:** Change the port in `docker-compose.yml`
   ```yaml
   ports:
     - "5433:5432"  # Use port 5433 on host machine
   ```
   Then update `.env`:
   ```env
   DB_PORT=5433
   ```

### Container Won't Start

Check logs:
```bash
docker-compose logs postgres
```

### Can't Connect to Database

1. Verify containers are running:
   ```bash
   docker-compose ps
   ```

2. Check if PostgreSQL is healthy:
   ```bash
   docker-compose exec postgres pg_isready -U postgres
   ```

3. Test connection:
   ```bash
   docker exec -it school-suite-postgres psql -U postgres -c "SELECT version();"
   ```

### Permission Denied (Linux/Mac)

If you get permission errors with volumes:
```bash
sudo chown -R $USER:$USER .
```

### Clean Start

If you want to completely clean and restart:
```bash
# Stop everything
docker-compose down -v

# Remove any dangling volumes
docker volume prune

# Start fresh
docker-compose up -d
```

## Production Considerations

For production environments:

1. **Change Default Passwords**
   - Update PostgreSQL password
   - Update pgAdmin credentials
   - Use strong, unique passwords

2. **Use Environment Variables**
   - Don't commit `.env` file
   - Use secrets management

3. **Disable pgAdmin**
   - Remove pgAdmin service from `docker-compose.yml`

4. **Enable SSL**
   - Configure PostgreSQL with SSL certificates
   - Update connection settings

5. **Backup Strategy**
   - Set up automated backups
   - Test restore procedures

6. **Resource Limits**
   - Add resource constraints to docker-compose.yml:
   ```yaml
   services:
     postgres:
       deploy:
         resources:
           limits:
             cpus: '2'
             memory: 2G
   ```

## Additional Resources

- [PostgreSQL Documentation](https://www.postgresql.org/docs/)
- [Docker Compose Documentation](https://docs.docker.com/compose/)
- [TypeORM Documentation](https://typeorm.io/)
- [NestJS Database Documentation](https://docs.nestjs.com/techniques/database)


