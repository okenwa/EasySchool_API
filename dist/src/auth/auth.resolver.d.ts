import { AuthService } from './auth.service';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { ChangePasswordDto } from './dto/change-password.dto';
import { ResetPasswordDto } from './dto/reset-password.dto';
import { User } from './entities/user.entity';
import { AuthResponse } from './interfaces/auth-response.interface';
export declare class AuthResolver {
    private authService;
    constructor(authService: AuthService);
    register(createUserDto: CreateUserDto): Promise<AuthResponse>;
    login(loginDto: LoginDto): Promise<AuthResponse>;
    logout(context: any): Promise<string>;
    refreshToken(context: any): Promise<AuthResponse>;
    resetPassword(resetPasswordDto: ResetPasswordDto): Promise<string>;
    changePassword(user: User, changePasswordDto: ChangePasswordDto): Promise<string>;
    me(user: User): Promise<User>;
    users(user: User, schoolId?: string): Promise<User[]>;
    updateUserStatus(userId: string, isActive: boolean): Promise<string>;
    dateScalar(): Date;
}
