import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { Role } from './enums/role.enum';
import { User } from './entities/user.entity';
export declare class AuthController {
    private authService;
    constructor(authService: AuthService);
    register(createUserDto: CreateUserDto): Promise<import("./interfaces/auth-response.interface").AuthResponse>;
    login(req: any): Promise<any>;
    logout(req: any): Promise<{
        message: string;
    }>;
    refreshToken(req: any): Promise<import("./interfaces/auth-response.interface").AuthResponse>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<{
        message: string;
    }>;
    changePassword(user: User, changePasswordDto: ChangePasswordDto): Promise<{
        message: string;
    }>;
    getProfile(user: User): Promise<User>;
    getUsers(user: User, schoolId?: string): Promise<User[]>;
    updateUserStatus(user: User, userId: string, isActive: boolean): Promise<{
        message: string;
    }>;
    getCurrentUser(user: User): Promise<{
        id: string;
        email: string;
        role: Role;
        isActive: boolean;
        createdAt: Date;
        tenantId: string;
        schoolId: string;
    }>;
}
