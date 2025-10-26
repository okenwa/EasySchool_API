# 🔐 Super Admin Credentials

## ✅ Super Admin Account Created

Your super admin account has been successfully created with full access to ALL tenants!

## 🎯 Credentials

```
Email:    superadmin@schoolsuite.com
Password: SuperAdmin123!
Role:     super_admin
User ID:  d6955567-786d-4b-b4c1-22e552f9a1fc
```

⚠️ **IMPORTANT**: Change this password in production!

## 🌐 Login Instructions

### REST API Login (Recommended)

**Endpoint**: `POST http://localhost:3000/auth/login`

**Request Body**:
```json
{
  "email": "superadmin@schoolsuite.com",
  "password": "SuperAdmin123!",
  "tenantId": "00000000-0000-0000-0000-000000000000",
  "schoolId": "00000000-0000-0000-0000-000000000000"
}
```

**Using curl**:
```bash
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{
    "email": "superadmin@schoolsuite.com",
    "password": "SuperAdmin123!",
    "tenantId": "00000000-0000-0000-0000-000000000000",
    "schoolId": "00000000-0000-0000-0000-000000000000"
  }'
```

**Using PowerShell**:
```powershell
$body = @{
    email = "superadmin@schoolsuite.com"
    password = "SuperAdmin123!"
    tenantId = "00000000-0000-0000-0000-000000000000"
    schoolId = "00000000-0000-0000-0000-000000000000"
} | ConvertTo-Json

$response = Invoke-RestMethod -Uri http://localhost:3000/auth/login -Method Post -Body $body -ContentType "application/json"

# Display token
$response.accessToken
```

### GraphQL Login

**Endpoint**: `POST http://localhost:3000/graphql`

**Query**:
```graphql
mutation {
  login(input: {
    email: "superadmin@schoolsuite.com"
    password: "SuperAdmin123!"
    tenantId: "00000000-0000-0000-0000-000000000000"
    schoolId: "00000000-0000-0000-0000-000000000000"
  }) {
    user {
      id
      email
      role
    }
    accessToken
    expiresIn
  }
}
```

## 🔑 Using the Access Token

Once you login, you'll receive an access token. Use it in subsequent requests:

**REST API**:
```bash
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer YOUR_TOKEN_HERE"
```

**GraphQL**:
```graphql
query {
  me {
    id
    email
    role
  }
}
```

With HTTP Headers:
```json
{
  "Authorization": "Bearer YOUR_TOKEN_HERE"
}
```

## 💪 Super Admin Capabilities

As a Super Admin, you have:

✅ **Full Access** to ALL tenants
✅ **Manage** all schools across all tenants
✅ **Create** new tenants and schools
✅ **Manage** all users (teachers, students, admins)
✅ **Access** all modules (Finance, Academics, etc.)
✅ **System-wide** permissions

### Special Tenant ID

The super admin uses a special tenant ID:
```
00000000-0000-0000-0000-000000000000
```

This is a dummy ID that indicates global/system-level access.

## 🔄 Managing the Super Admin

### Re-run Creation Script

You can run the creation script again to verify or update the account:

```bash
npm run admin:create
```

- If the user exists, it will update the role to ensure it's `super_admin`
- If not, it will create a new super admin account

### Change Password

After logging in, use the change password endpoint:

```bash
curl -X PUT http://localhost:3000/auth/change-password \
  -H "Authorization: Bearer YOUR_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "currentPassword": "SuperAdmin123!",
    "newPassword": "YourNewSecurePassword!"
  }'
```

## 🗃️ Database Access

You can view the super admin in the database:

**pgAdmin**: http://localhost:5050

**SQL Query**:
```sql
SELECT 
  u.id, 
  u.email, 
  u.role, 
  u."isActive",
  p."firstName",
  p."lastName"
FROM users u
LEFT JOIN user_profiles p ON p."userId" = u.id
WHERE u.role = 'super_admin';
```

## 🔒 Security Best Practices

1. **Change Password Immediately** in production
2. **Use Environment Variables** for credentials
3. **Enable 2FA** (if implemented)
4. **Limit Super Admin Access** - create school-level admins for day-to-day operations
5. **Audit Logs** - Monitor super admin activities
6. **Rotate Credentials** regularly

## 📝 Creating Additional Admins

Once logged in as super admin, you can create school-level admins:

```bash
curl -X POST http://localhost:3000/auth/register \
  -H "Authorization: Bearer YOUR_SUPER_ADMIN_TOKEN" \
  -H "Content-Type: application/json" \
  -d '{
    "email": "schooladmin@school.com",
    "password": "SecurePass123!",
    "role": "ADMIN",
    "tenantId": "actual-tenant-uuid",
    "schoolId": "actual-school-uuid",
    "firstName": "School",
    "lastName": "Admin"
  }'
```

## 🎯 Quick Test

To quickly test if super admin is working:

```bash
# 1. Login
curl -X POST http://localhost:3000/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email":"superadmin@schoolsuite.com","password":"SuperAdmin123!","tenantId":"00000000-0000-0000-0000-000000000000","schoolId":"00000000-0000-0000-0000-000000000000"}'

# 2. Copy the access token from response

# 3. Test authenticated endpoint
curl -X GET http://localhost:3000/auth/me \
  -H "Authorization: Bearer <paste-token-here>"
```

## 📚 Related Documentation

- `DOCKER_SETUP.md` - Database access
- `GRAPHQL_GUIDE.md` - GraphQL API usage
- `DATABASE_ACCESS_GUIDE.md` - Database management
- `QUICK_START.md` - General quick start

---

## ✅ Summary

- **Account**: Created and verified ✓
- **Database**: User exists with super_admin role ✓
- **Access Level**: All tenants ✓
- **Ready to Use**: Yes ✓

**You're all set! Start building your school management system!** 🚀




