"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
const core_1 = require("@nestjs/core");
const app_module_1 = require("../src/app.module");
const typeorm_1 = require("typeorm");
const bcrypt = __importStar(require("bcryptjs"));
async function createSuperAdmin() {
    console.log('\n🔐 Creating Super Admin Account...\n');
    const app = await core_1.NestFactory.createApplicationContext(app_module_1.AppModule);
    const dataSource = app.get(typeorm_1.DataSource);
    try {
        const SUPER_ADMIN_EMAIL = 'superadmin@schoolsuite.com';
        const SUPER_ADMIN_PASSWORD = 'SuperAdmin123!';
        const SUPER_ADMIN_FIRSTNAME = 'Super';
        const SUPER_ADMIN_LASTNAME = 'Admin';
        const existingUser = await dataSource.query('SELECT * FROM users WHERE email = $1', [SUPER_ADMIN_EMAIL]);
        if (existingUser.length > 0) {
            console.log('⚠️  Super admin already exists!');
            console.log('📧 Email:', SUPER_ADMIN_EMAIL);
            console.log('🔑 Using existing account\n');
            await dataSource.query('UPDATE users SET role = $1 WHERE email = $2', ['super_admin', SUPER_ADMIN_EMAIL]);
            console.log('✅ Updated role to super_admin\n');
        }
        else {
            const hashedPassword = await bcrypt.hash(SUPER_ADMIN_PASSWORD, 12);
            const dummyId = '00000000-0000-0000-0000-000000000000';
            const result = await dataSource.query(`INSERT INTO users 
        (id, email, password, role, "tenantId", "schoolId", "isActive", "createdAt", "updatedAt") 
        VALUES 
        (gen_random_uuid(), $1, $2, $3, $4, $5, true, NOW(), NOW())
        RETURNING id`, [
                SUPER_ADMIN_EMAIL,
                hashedPassword,
                'super_admin',
                dummyId,
                dummyId
            ]);
            const userId = result[0].id;
            await dataSource.query(`INSERT INTO user_profiles 
        (id, "userId", "tenantId", "schoolId", "firstName", "lastName", "createdAt", "updatedAt") 
        VALUES 
        (gen_random_uuid(), $1, $2, $3, $4, $5, NOW(), NOW())`, [
                userId,
                dummyId,
                dummyId,
                SUPER_ADMIN_FIRSTNAME,
                SUPER_ADMIN_LASTNAME
            ]);
            console.log('✅ Super Admin Created Successfully!\n');
        }
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('🎯 SUPER ADMIN CREDENTIALS');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('📧 Email:    ', SUPER_ADMIN_EMAIL);
        console.log('🔑 Password: ', SUPER_ADMIN_PASSWORD);
        console.log('👤 Role:     ', 'super_admin');
        console.log('━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━');
        console.log('\n🚀 Login at: http://localhost:3001/login');
        console.log('✅ This account has access to ALL tenants\n');
        const verifyUser = await dataSource.query(`SELECT u.id, u.email, u.role, p."firstName", p."lastName" 
       FROM users u 
       LEFT JOIN user_profiles p ON p."userId" = u.id 
       WHERE u.email = $1`, [SUPER_ADMIN_EMAIL]);
        if (verifyUser.length > 0) {
            console.log('✅ Verification: User exists in database');
            console.log('   ID:', verifyUser[0].id);
            console.log('   Email:', verifyUser[0].email);
            console.log('   Role:', verifyUser[0].role);
            console.log('   Name:', verifyUser[0].firstName, verifyUser[0].lastName);
            console.log('');
        }
    }
    catch (error) {
        console.error('❌ Error creating super admin:', error);
    }
    finally {
        await app.close();
    }
}
createSuperAdmin();
//# sourceMappingURL=create-super-admin.js.map