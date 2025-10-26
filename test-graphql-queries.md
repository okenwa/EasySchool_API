# GraphQL Test Queries

## ✅ Valid Test Data

Here are working queries with proper validation-compliant data:

## 1. Simple Queries (No validation needed)

```graphql
query {
  hello
  health
}
```

## 2. Register New User (with valid UUIDs)

```graphql
mutation {
  register(input: {
    email: "john.doe@example.com"
    password: "SecurePass123!"
    role: TEACHER
    tenantId: "123e4567-e89b-12d3-a456-426614174000"
    schoolId: "123e4567-e89b-12d3-a456-426614174001"
    firstName: "John"
    lastName: "Doe"
    phoneNumber: "+1234567890"
    gender: MALE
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

## 3. Login (with valid UUIDs)

```graphql
mutation {
  login(input: {
    email: "john.doe@example.com"
    password: "SecurePass123!"
    tenantId: "123e4567-e89b-12d3-a456-426614174000"
    schoolId: "123e4567-e89b-12d3-a456-426614174001"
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

## 4. Register Without Phone Number (optional field)

```graphql
mutation {
  register(input: {
    email: "jane.smith@example.com"
    password: "SecurePass123!"
    role: STUDENT
    tenantId: "123e4567-e89b-12d3-a456-426614174000"
    schoolId: "123e4567-e89b-12d3-a456-426614174001"
    firstName: "Jane"
    lastName: "Smith"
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

## Valid UUID Format

UUIDs must follow this format: `xxxxxxxx-xxxx-xxxx-xxxx-xxxxxxxxxxxx`

Example valid UUIDs:
- `123e4567-e89b-12d3-a456-426614174000`
- `550e8400-e29b-41d4-a716-446655440000`
- `6ba7b810-9dad-11d1-80b4-00c04fd430c8`

## Valid Phone Number Formats

Phone numbers should include country code:
- `+1234567890` ✅
- `+14155552671` ✅
- `+447911123456` ✅

Invalid formats:
- `1234567890` ❌ (missing +)
- `123-456-7890` ❌ (dashes not supported by default)

## Generate UUID in Browser Console

```javascript
// In browser console (or use online UUID generator)
crypto.randomUUID()
// Output: "550e8400-e29b-41d4-a716-446655440000"
```

## Testing Tips

1. **Use GraphQL Playground Variables** for easier testing:

Query:
```graphql
mutation Register($input: CreateUserDto!) {
  register(input: $input) {
    user {
      id
      email
    }
    accessToken
  }
}
```

Variables:
```json
{
  "input": {
    "email": "test@example.com",
    "password": "SecurePass123!",
    "role": "TEACHER",
    "tenantId": "123e4567-e89b-12d3-a456-426614174000",
    "schoolId": "123e4567-e89b-12d3-a456-426614174001",
    "firstName": "Test",
    "lastName": "User"
  }
}
```

2. **Save common UUIDs** for your tenant and school to reuse in tests.

3. **Phone number is optional** - you can omit it in the register mutation.


