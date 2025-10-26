# ✅ GraphQL Setup Complete!

## What Was Done

### 1. Enabled GraphQL Module ✅

Updated `src/app.module.ts` to enable GraphQL:

```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  autoSchemaFile: true,        // Auto-generate schema from code
  sortSchema: true,             // Sort schema alphabetically
  playground: true,             // Enable GraphQL Playground
  introspection: true,          // Enable schema introspection
})
```

### 2. Available GraphQL Resolvers ✅

Your application already has comprehensive GraphQL support:

**AppResolver** (`src/app.resolver.ts`):
- `hello` - Simple hello world query
- `health` - Health check query

**AuthResolver** (`src/auth/auth.resolver.ts`):
- **Mutations:**
  - `register` - Register new user
  - `login` - Login user
  - `logout` - Logout user
  - `refreshToken` - Refresh authentication token
  - `resetPassword` - Request password reset
  - `changePassword` - Change user password
  - `updateUserStatus` - Update user active status

- **Queries:**
  - `me` - Get current authenticated user
  - `users` - Get all users (admin only)
  - `dateScalar` - Test date scalar

### 3. GraphQL-Ready Entities ✅

Your entities already have GraphQL decorators:
- `User` entity with `@ObjectType()` and `@Field()` decorators
- `AuthResponseType` for authentication responses
- Custom Date scalar type

## 🚀 How to Use GraphQL

### Start the Server

```bash
npm run start:dev
```

### Access GraphQL Playground

Once the server is running, open:
**http://localhost:3000/graphql**

### Example Queries

#### 1. Simple Hello Query
```graphql
query {
  hello
  health
}
```

#### 2. Login Mutation
```graphql
mutation {
  login(input: {
    email: "admin@example.com"
    password: "password123"
    tenantId: "your-tenant-id"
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

#### 3. Get Current User (Authenticated)
```graphql
query {
  me {
    id
    email
    role
    isActive
  }
}
```

**Note:** Add authorization header:
```json
{
  "Authorization": "Bearer YOUR_JWT_TOKEN"
}
```

#### 4. Register New User
```graphql
mutation {
  register(input: {
    email: "newuser@example.com"
    password: "SecurePass123!"
    role: TEACHER
    tenantId: "tenant-id"
    schoolId: "school-id"
  }) {
    user {
      id
      email
      role
    }
    accessToken
  }
}
```

## 📊 GraphQL + REST API

Your application now supports **both** REST and GraphQL APIs:

| Feature | REST Endpoint | GraphQL |
|---------|---------------|---------|
| Login | `POST /api/auth/login` | `mutation { login(...) }` |
| Register | `POST /api/auth/register` | `mutation { register(...) }` |
| Get User | `GET /api/auth/me` | `query { me { ... } }` |
| Get Users | `GET /api/auth/users` | `query { users { ... } }` |

## 🎯 When to Use GraphQL vs REST

### Use GraphQL When:
- ✅ You need to fetch multiple related resources in one request
- ✅ You want to fetch only specific fields (no over-fetching)
- ✅ Building a modern frontend (React, Vue, Angular) with Apollo Client
- ✅ Need real-time subscriptions (can be added)
- ✅ Want type-safe API with schema introspection

### Use REST When:
- ✅ File uploads/downloads
- ✅ Simple CRUD operations
- ✅ Caching is critical (REST has better HTTP caching)
- ✅ Working with legacy systems
- ✅ Webhooks and callbacks

## 🔧 Configuration

GraphQL is configured in `src/app.module.ts`:

```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  autoSchemaFile: true,      // Schema auto-generated
  sortSchema: true,          // Alphabetically sorted
  playground: true,          // Playground enabled
  introspection: true,       // Schema introspection enabled
})
```

### Environment-Specific Settings

For production, you might want to:
```typescript
playground: process.env.NODE_ENV !== 'production',
introspection: process.env.NODE_ENV !== 'production',
```

## 📚 Documentation

I've created comprehensive guides for you:

1. **GRAPHQL_GUIDE.md** - Complete GraphQL guide including:
   - How to use GraphQL Playground
   - Authentication with GraphQL
   - Creating new resolvers
   - Adding GraphQL to existing modules
   - Best practices
   - Production considerations

2. **DOCKER_SETUP.md** - Docker & PostgreSQL setup guide

3. **QUICK_START.md** - Quick reference for common tasks

## 🧪 Testing GraphQL

### Manual Testing

1. Start server: `npm run start:dev`
2. Open: http://localhost:3000/graphql
3. Try this query:
```graphql
{
  hello
  health
}
```

### Using curl

```bash
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query":"{ hello }"}'
```

### Using PowerShell

```powershell
$body = '{"query":"{ hello }"}'
Invoke-RestMethod -Uri http://localhost:3000/graphql -Method Post -Body $body -ContentType application/json
```

## 🔐 Authentication Flow

1. **Login via GraphQL or REST** to get JWT token:
```graphql
mutation {
  login(input: {
    email: "user@example.com"
    password: "password"
    tenantId: "tenant-id"
  }) {
    accessToken
  }
}
```

2. **Use token in subsequent requests**:
In GraphQL Playground, add to HTTP Headers:
```json
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1..."
}
```

3. **Access protected queries**:
```graphql
query {
  me {
    id
    email
    role
  }
}
```

## 🎨 Frontend Integration

### Apollo Client (React)

```typescript
import { ApolloClient, InMemoryCache, createHttpLink } from '@apollo/client';
import { setContext } from '@apollo/client/link/context';

const httpLink = createHttpLink({
  uri: 'http://localhost:3000/graphql',
});

const authLink = setContext((_, { headers }) => {
  const token = localStorage.getItem('token');
  return {
    headers: {
      ...headers,
      authorization: token ? `Bearer ${token}` : "",
    }
  }
});

const client = new ApolloClient({
  link: authLink.concat(httpLink),
  cache: new InMemoryCache()
});
```

### Example Query

```typescript
import { gql, useQuery } from '@apollo/client';

const GET_ME = gql`
  query GetMe {
    me {
      id
      email
      role
    }
  }
`;

function Profile() {
  const { loading, error, data } = useQuery(GET_ME);
  
  if (loading) return <p>Loading...</p>;
  if (error) return <p>Error: {error.message}</p>;
  
  return <div>Welcome, {data.me.email}!</div>;
}
```

## ✨ Next Steps

1. ✅ **GraphQL is enabled** - No action needed
2. 📝 **Start the server**: `npm run start:dev`
3. 🌐 **Open Playground**: http://localhost:3000/graphql
4. 🧪 **Try example queries** from this document
5. 📖 **Read GRAPHQL_GUIDE.md** for advanced usage
6. 🏗️ **Add GraphQL to other modules** as needed

## 🆘 Troubleshooting

### Server won't start
```bash
# Check if port 3000 is in use
netstat -ano | findstr :3000

# Kill process if needed (Windows)
taskkill /PID <PID> /F

# Or change port in environment
PORT=3001 npm run start:dev
```

### GraphQL Playground not loading
- Ensure server is running: `npm run start:dev`
- Check console for errors
- Try: http://localhost:3000/graphql directly in browser

### Authentication errors
- Make sure to include Authorization header
- Token format: `Bearer <token>`
- Get token first via login mutation

## 🎉 Summary

✅ GraphQL is **fully enabled and configured**  
✅ **Both REST and GraphQL** APIs available  
✅ **Authentication** working with JWT  
✅ **PostgreSQL** running in Docker  
✅ Comprehensive **documentation** created

Your School Suite backend now has a powerful GraphQL API alongside your REST endpoints! 🚀


