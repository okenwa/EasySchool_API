# Database Access Guide

## 🎯 Quick Access Links

| Method | URL/Command | Port |
|--------|-------------|------|
| **pgAdmin Web UI** | http://localhost:5050 | 5050 |
| **Direct PostgreSQL** | localhost:5432 | 5432 |
| **Connection String** | `postgresql://postgres:postgres123@localhost:5432/school_suite` | - |

## 🌐 Method 1: pgAdmin Web Interface (Recommended for Beginners)

### Access URL
**http://localhost:5050**

### Step 1: Login
- **Email:** `admin@schoolsuite.com`
- **Password:** `admin123`

### Step 2: Add Database Server
1. Right-click **"Servers"** → **"Register"** → **"Server"**
2. **General Tab:**
   - Name: `School Suite Local`
3. **Connection Tab:**
   - **Host:** `postgres` (Docker internal) or `localhost` (from host machine)
   - **Port:** `5432`
   - **Maintenance database:** `school_suite`
   - **Username:** `postgres`
   - **Password:** `postgres123`
   - Save Password: ✅ Yes
4. Click **Save**

### Step 3: Browse Your Data
- Expand: **Servers** → **School Suite Local** → **Databases** → **school_suite** → **Schemas** → **public** → **Tables**
- Right-click any table → **View/Edit Data** → **All Rows**

## 🔗 Method 2: Database URL (For Database Tools)

### Connection String
```
postgresql://postgres:postgres123@localhost:5432/school_suite
```

### Format Breakdown
```
postgresql://[username]:[password]@[host]:[port]/[database]
```

### Where to Use:
- Application connection strings
- Environment variables (`.env` file)
- Database migration tools
- ORMs (TypeORM, Prisma, Sequelize)

## 💻 Method 3: Command Line Access

### Option A: Direct Connection (requires psql installed)
```bash
psql postgresql://postgres:postgres123@localhost:5432/school_suite
```

### Option B: Via Docker (no local psql needed)
```bash
# Interactive shell
docker exec -it school-suite-postgres psql -U postgres -d school_suite

# Once inside, try these commands:
\dt                    # List all tables
\d users              # Describe users table
SELECT * FROM users;  # Query users
\q                    # Quit
```

### Option C: One-liner Queries
```bash
# List all tables
docker exec -it school-suite-postgres psql -U postgres -d school_suite -c "\dt"

# Count users
docker exec -it school-suite-postgres psql -U postgres -d school_suite -c "SELECT COUNT(*) FROM users;"

# Get all users
docker exec -it school-suite-postgres psql -U postgres -d school_suite -c "SELECT * FROM users;"
```

## 🛠️ Method 4: Desktop Database Clients

### 1. DBeaver (Free & Cross-Platform) ⭐ Recommended

**Download:** https://dbeaver.io/download/

**Setup:**
1. Open DBeaver
2. Click **Database** → **New Database Connection**
3. Select **PostgreSQL**
4. Enter connection details:
   ```
   Host: localhost
   Port: 5432
   Database: school_suite
   Username: postgres
   Password: postgres123
   ```
5. Click **Test Connection**
6. Click **Finish**

**Features:**
- ✅ Free and open source
- ✅ Cross-platform (Windows, Mac, Linux)
- ✅ Visual query builder
- ✅ Data export/import
- ✅ ER diagrams

### 2. TablePlus (Free Tier Available)

**Download:** https://tableplus.com/

**Setup:**
1. Create new connection
2. Select **PostgreSQL**
3. Enter:
   ```
   Name: School Suite
   Host: localhost
   Port: 5432
   User: postgres
   Password: postgres123
   Database: school_suite
   ```
4. Click **Test** → **Connect**

**Features:**
- ✅ Beautiful UI
- ✅ Fast performance
- ✅ Multi-tab interface
- ✅ Code highlighting

### 3. DataGrip (JetBrains - Paid)

**Download:** https://www.jetbrains.com/datagrip/

**Setup:**
1. **Data Sources** → **+** → **PostgreSQL**
2. Enter same connection details as above
3. Download driver if prompted

**Features:**
- ✅ Professional IDE
- ✅ Intelligent code completion
- ✅ Advanced refactoring
- ✅ Version control integration

### 4. Postbird (Free, Lightweight)

**Download:** https://github.com/Paxa/postbird

**Setup:**
- Simple GUI PostgreSQL client
- Same connection details

### 5. VS Code Extension

**Extension:** PostgreSQL by Chris Kolkman

**Setup:**
1. Install extension in VS Code
2. Click PostgreSQL icon in sidebar
3. Add connection with URL:
   ```
   postgresql://postgres:postgres123@localhost:5432/school_suite
   ```

## 📱 Method 5: From Your Application

### Already Configured! ✅

Your NestJS app is already connected:

**`.env` file:**
```env
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres123
DB_NAME=school_suite
```

### TypeORM Connection:
The app automatically connects when you run:
```bash
npm run start:dev
```

You can see database queries in the terminal (as shown in your logs)!

## 🔍 Viewing Live Queries

### See Real-Time Database Activity

**In pgAdmin:**
1. Right-click your server
2. **Dashboard**
3. View **Server Activity** section

**In Command Line:**
```bash
# Watch active queries
docker exec -it school-suite-postgres psql -U postgres -c "SELECT * FROM pg_stat_activity;"
```

## 📊 Quick SQL Queries to Try

### Check Your Data

```sql
-- List all tables
SELECT table_name 
FROM information_schema.tables 
WHERE table_schema = 'public';

-- Count users
SELECT COUNT(*) FROM users;

-- View all users
SELECT id, email, role, "isActive", "createdAt" 
FROM users;

-- Check recent registrations
SELECT email, role, "createdAt" 
FROM users 
ORDER BY "createdAt" DESC 
LIMIT 5;

-- View user profiles
SELECT u.email, p."firstName", p."lastName", p.gender 
FROM users u 
LEFT JOIN user_profiles p ON u.id = p."userId";
```

## 🎯 Recommended Setup

**For Development:**
1. **Primary:** pgAdmin (http://localhost:5050) - Already running!
2. **Alternative:** DBeaver or TablePlus - Install if you prefer desktop apps
3. **Quick checks:** Command line via Docker

**For Production:**
- Use secure connections (SSL)
- Restrict pgAdmin access
- Use read-only users for analytics

## 🔐 Connection Details Summary

| Parameter | Value |
|-----------|-------|
| **Host** | `localhost` (or `postgres` from Docker) |
| **Port** | `5432` |
| **Database** | `school_suite` |
| **Username** | `postgres` |
| **Password** | `postgres123` |
| **Connection String** | `postgresql://postgres:postgres123@localhost:5432/school_suite` |

## 🚀 Quick Start Commands

```bash
# Start Docker (if not running)
npm run docker:up

# Access pgAdmin
# Open: http://localhost:5050

# Test database connection
npm run test:db

# Access PostgreSQL directly
docker exec -it school-suite-postgres psql -U postgres -d school_suite

# View logs
npm run docker:logs

# Check container status
docker-compose ps
```

## 💡 Pro Tips

1. **Bookmark pgAdmin:** http://localhost:5050
2. **Save connection string** in your notes for quick access
3. **Use VS Code extension** for quick queries while coding
4. **Watch logs** to see queries your app is making: `npm run docker:logs`
5. **Backup regularly:**
   ```bash
   docker exec school-suite-postgres pg_dump -U postgres school_suite > backup.sql
   ```

## 🆘 Troubleshooting

### Can't connect to pgAdmin?
- Ensure Docker is running: `docker-compose ps`
- Check port 5050: `netstat -ano | findstr :5050`
- Restart container: `docker-compose restart pgadmin`

### Can't connect to PostgreSQL?
- Check if running: `docker-compose ps`
- Test connection: `npm run test:db`
- Check logs: `docker-compose logs postgres`

### Wrong password?
Default is `postgres123`. Check your `.env` and `docker-compose.yml` match.

## 🎉 You're All Set!

Your database is accessible from:
- ✅ Web Browser (pgAdmin)
- ✅ Desktop Apps (DBeaver, TablePlus, etc.)
- ✅ Command Line
- ✅ Your NestJS Application
- ✅ VS Code

Choose your preferred method and start exploring your data! 🚀


