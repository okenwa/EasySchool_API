import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Role } from '../enums/role.enum';
import { UserProfile } from './user-profile.entity';
import { LoginSession } from './login-session.entity';
export declare class User extends TenantBaseEntity {
    email: string;
    password: string;
    role: Role;
    isActive: boolean;
    isEmailVerified: boolean;
    emailVerificationToken: string;
    passwordResetToken: string;
    passwordResetExpires: Date;
    lastLoginAt: Date;
    lastLoginIp: string;
    loginAttempts: number;
    lockedUntil: Date;
    preferences: Record<string, any>;
    profiles: UserProfile[];
    profile?: UserProfile;
    sessions: LoginSession[];
    get isLocked(): boolean;
}
