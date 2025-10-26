# GraphQL API Guide

GraphQL is now **enabled** in your School Suite application! 🎉

## 🚀 Quick Start

### 1. Start the Application

```bash
npm run start:dev
```

### 2. Access GraphQL Playground

Once the server is running, open your browser:

**GraphQL Playground**: http://localhost:3000/graphql

This interactive IDE allows you to:
- Write and test queries
- Explore the schema documentation
- View available types and fields

## 📝 Example Queries

### Basic Health Check

```graphql
query {
  hello
  health
}
```

### Authentication Queries

```graphql
# Get current user profile (requires authentication)
query {
  me {
    id
    email
    username
    role
    tenantId
  }
}
```

## 🔐 Authentication with GraphQL

### Using HTTP Headers

To make authenticated GraphQL requests, include the JWT token in headers:

```json
{
  "Authorization": "Bearer YOUR_JWT_TOKEN"
}
```

In GraphQL Playground:
1. Click **HTTP HEADERS** at the bottom
2. Add:
```json
{
  "Authorization": "Bearer eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9..."
}
```

### Login via REST API First

Since authentication typically happens via REST:

```bash
# Login via REST
curl -X POST http://localhost:3000/api/auth/login \
  -H "Content-Type: application/json" \
  -d '{"email": "admin@example.com", "password": "password"}'
```

Then use the returned token in GraphQL requests.

## 🏗️ Current GraphQL Schema

### Available Queries

```graphql
type Query {
  hello: String!
  health: String!
  me: User    # Returns current authenticated user
}
```

### Available Types

```graphql
type User {
  id: String!
  email: String!
  username: String
  role: UserRole!
  tenantId: String
  isActive: Boolean!
  lastLoginAt: DateTime
  createdAt: DateTime!
  updatedAt: DateTime!
}

enum UserRole {
  SUPER_ADMIN
  SCHOOL_ADMIN
  TEACHER
  STUDENT
  PARENT
  ACCOUNTANT
  LIBRARIAN
  # ... other roles
}
```

## 🛠️ Creating GraphQL Resolvers

GraphQL works alongside your REST API. Here's how to add GraphQL support:

### 1. Create a Resolver

```typescript
// src/students/students.resolver.ts
import { Resolver, Query, Args, Mutation } from '@nestjs/graphql';
import { UseGuards } from '@nestjs/common';
import { GqlAuthGuard } from '../auth/guards/gql-auth.guard';
import { StudentsService } from './students.service';
import { Student } from './entities/student.entity';

@Resolver(() => Student)
export class StudentsResolver {
  constructor(private studentsService: StudentsService) {}

  @Query(() => [Student], { name: 'students' })
  @UseGuards(GqlAuthGuard)
  async getStudents() {
    return this.studentsService.findAll();
  }

  @Query(() => Student, { name: 'student' })
  @UseGuards(GqlAuthGuard)
  async getStudent(@Args('id') id: string) {
    return this.studentsService.findOne(id);
  }

  @Mutation(() => Student)
  @UseGuards(GqlAuthGuard)
  async createStudent(@Args('input') input: CreateStudentInput) {
    return this.studentsService.create(input);
  }
}
```

### 2. Add GraphQL Decorators to Entities

```typescript
// src/students/entities/student.entity.ts
import { ObjectType, Field, ID } from '@nestjs/graphql';
import { Entity, Column, PrimaryGeneratedColumn } from 'typeorm';

@ObjectType() // GraphQL type
@Entity()
export class Student {
  @Field(() => ID)
  @PrimaryGeneratedColumn('uuid')
  id: string;

  @Field()
  @Column()
  firstName: string;

  @Field()
  @Column()
  lastName: string;

  @Field()
  @Column()
  email: string;

  @Field({ nullable: true })
  @Column({ nullable: true })
  phoneNumber?: string;
}
```

### 3. Create Input Types

```typescript
// src/students/dto/create-student.input.ts
import { InputType, Field } from '@nestjs/graphql';
import { IsEmail, IsNotEmpty, IsOptional } from 'class-validator';

@InputType()
export class CreateStudentInput {
  @Field()
  @IsNotEmpty()
  firstName: string;

  @Field()
  @IsNotEmpty()
  lastName: string;

  @Field()
  @IsEmail()
  email: string;

  @Field({ nullable: true })
  @IsOptional()
  phoneNumber?: string;
}
```

### 4. Register Resolver in Module

```typescript
// src/students/students.module.ts
import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { StudentsController } from './students.controller';
import { StudentsService } from './students.service';
import { StudentsResolver } from './students.resolver'; // Add this
import { Student } from './entities/student.entity';

@Module({
  imports: [TypeOrmModule.forFeature([Student])],
  controllers: [StudentsController],
  providers: [StudentsService, StudentsResolver], // Add resolver
  exports: [StudentsService],
})
export class StudentsModule {}
```

## 🔒 GraphQL Authentication Guard

Create a GraphQL-specific auth guard:

```typescript
// src/auth/guards/gql-auth.guard.ts
import { ExecutionContext, Injectable } from '@nestjs/common';
import { GqlExecutionContext } from '@nestjs/graphql';
import { AuthGuard } from '@nestjs/passport';

@Injectable()
export class GqlAuthGuard extends AuthGuard('jwt') {
  getRequest(context: ExecutionContext) {
    const ctx = GqlExecutionContext.create(context);
    return ctx.getContext().req;
  }
}
```

## 📊 GraphQL Configuration

Current configuration in `app.module.ts`:

```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  autoSchemaFile: true,        // Auto-generate schema from code
  sortSchema: true,             // Sort schema alphabetically
  playground: true,             // Enable GraphQL Playground
  introspection: true,          // Enable schema introspection
})
```

### Additional Configuration Options

```typescript
GraphQLModule.forRoot<ApolloDriverConfig>({
  driver: ApolloDriver,
  autoSchemaFile: join(process.cwd(), 'src/schema.gql'), // Save schema to file
  sortSchema: true,
  playground: process.env.NODE_ENV !== 'production',
  introspection: process.env.NODE_ENV !== 'production',
  
  // Context - add user to context
  context: ({ req }) => ({ req, user: req.user }),
  
  // Error handling
  formatError: (error) => {
    return {
      message: error.message,
      code: error.extensions?.code,
      locations: error.locations,
      path: error.path,
    };
  },
  
  // CORS
  cors: {
    origin: process.env.FRONTEND_URL || 'http://localhost:4200',
    credentials: true,
  },
})
```

## 🎯 Best Practices

### 1. Use Both REST and GraphQL

- **REST** for authentication, file uploads, webhooks
- **GraphQL** for data fetching, complex queries, real-time updates

### 2. Organize Resolvers

```
src/
  students/
    ├── students.controller.ts    # REST endpoints
    ├── students.resolver.ts      # GraphQL resolvers
    ├── students.service.ts       # Business logic (shared)
    └── entities/
        └── student.entity.ts     # Entity with both TypeORM and GraphQL decorators
```

### 3. Field Resolvers for Complex Data

```typescript
@Resolver(() => Student)
export class StudentResolver {
  @ResolveField(() => [Grade])
  async grades(@Parent() student: Student) {
    return this.gradesService.findByStudent(student.id);
  }
}
```

### 4. DataLoader for N+1 Problem

Use DataLoader to batch and cache database requests:

```typescript
import * as DataLoader from 'dataloader';

@Injectable()
export class StudentsLoader {
  constructor(private studentsService: StudentsService) {}

  createLoader() {
    return new DataLoader(async (ids: string[]) => {
      const students = await this.studentsService.findByIds(ids);
      return ids.map(id => students.find(s => s.id === id));
    });
  }
}
```

## 🧪 Testing GraphQL

### Using GraphQL Playground

1. Start the server: `npm run start:dev`
2. Open: http://localhost:3000/graphql
3. Try the hello query:
```graphql
query {
  hello
}
```

### Using curl

```bash
curl -X POST http://localhost:3000/graphql \
  -H "Content-Type: application/json" \
  -d '{"query": "{ hello }"}'
```

### Using a GraphQL Client

Popular clients:
- **Apollo Client** (React, Vue, Angular)
- **urql** (React)
- **graphql-request** (Simple HTTP client)

## 📦 GraphQL Tools & Extensions

### Recommended VS Code Extensions

- **Apollo GraphQL** - Syntax highlighting and IntelliSense
- **GraphQL** - GraphQL language support

### Desktop Clients

- **Insomnia** - REST & GraphQL client
- **Postman** - Supports GraphQL
- **Altair GraphQL Client** - Dedicated GraphQL client

## 🚀 Production Considerations

### 1. Disable Playground in Production

```typescript
playground: process.env.NODE_ENV !== 'production',
```

### 2. Rate Limiting

```typescript
import { ThrottlerModule } from '@nestjs/throttler';

// In app.module.ts
ThrottlerModule.forRoot({
  ttl: 60,
  limit: 100,
}),
```

### 3. Query Complexity

Prevent expensive queries:

```typescript
import { GraphQLModule } from '@nestjs/graphql';
import {
  fieldExtensionsEstimator,
  getComplexity,
  simpleEstimator,
} from 'graphql-query-complexity';

GraphQLModule.forRoot({
  // ... other config
  plugins: [
    {
      requestDidStart: () => ({
        didResolveOperation({ request, document }) {
          const complexity = getComplexity({
            schema,
            operationName: request.operationName,
            query: document,
            variables: request.variables,
            estimators: [
              fieldExtensionsEstimator(),
              simpleEstimator({ defaultComplexity: 1 }),
            ],
          });
          if (complexity > 1000) {
            throw new Error(
              `Query too complex: ${complexity}. Maximum allowed: 1000`,
            );
          }
        },
      }),
    },
  ],
}),
```

### 4. Persistent Queries

For security and performance, use persisted queries in production.

## 📚 Resources

- [NestJS GraphQL Documentation](https://docs.nestjs.com/graphql/quick-start)
- [Apollo Server Documentation](https://www.apollographql.com/docs/apollo-server/)
- [GraphQL Best Practices](https://graphql.org/learn/best-practices/)
- [Apollo Client Documentation](https://www.apollographql.com/docs/react/)

## 🎉 You're Ready!

GraphQL is now enabled and ready to use. Start by:

1. Testing the basic queries in GraphQL Playground
2. Adding `@ObjectType()` decorators to your entities
3. Creating resolvers for your modules
4. Building your frontend to consume the GraphQL API

Happy querying! 🚀


