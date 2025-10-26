import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { User } from './user.entity';
export declare class LoginSession extends TenantBaseEntity {
    userId: string;
    sessionToken: string;
    token: string;
    refreshToken: string;
    ipAddress: string;
    userAgent: string;
    deviceType: string;
    browser: string;
    os: string;
    isActive: boolean;
    expiresAt: Date;
    loginAt: Date;
    logoutAt: Date;
    lastActivityAt: Date;
    location: {
        country?: string;
        region?: string;
        city?: string;
        latitude?: number;
        longitude?: number;
    };
    user: User;
}
