export declare class UserResponse {
    id: string;
    email: string;
    role: string;
    isActive: boolean;
    createdAt: Date;
    profile?: any;
}
export declare class AuthResponseType {
    user: UserResponse;
    accessToken: string;
    expiresIn: string;
}
