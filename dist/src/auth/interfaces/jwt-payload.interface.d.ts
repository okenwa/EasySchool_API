export interface JwtPayload {
    sub: string;
    email: string;
    role: string;
    tenantId: string;
    schoolId: string;
    iat?: number;
    exp?: number;
}
