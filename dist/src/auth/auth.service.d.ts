import { Repository } from 'typeorm';
import { JwtService } from '@nestjs/jwt';
import { User } from './entities/user.entity';
import { UserProfile } from './entities/user-profile.entity';
import { LoginSession } from './entities/login-session.entity';
import { CreateUserDto } from './dto/create-user.dto';
import { LoginDto } from './dto/login.dto';
import { JwtPayload } from './interfaces/jwt-payload.interface';
import { AuthResponse } from './interfaces/auth-response.interface';
export declare class AuthService {
    private userRepository;
    private userProfileRepository;
    private loginSessionRepository;
    private jwtService;
    constructor(userRepository: Repository<User>, userProfileRepository: Repository<UserProfile>, loginSessionRepository: Repository<LoginSession>, jwtService: JwtService);
    register(createUserDto: CreateUserDto): Promise<AuthResponse>;
    login(loginDto: LoginDto): Promise<AuthResponse>;
    validateUser(payload: JwtPayload): Promise<User>;
    logout(token: string): Promise<void>;
    refreshToken(token: string): Promise<AuthResponse>;
    changePassword(userId: string, oldPassword: string, newPassword: string): Promise<void>;
    resetPassword(email: string, tenantId: string, schoolId: string): Promise<void>;
    getUserById(userId: string): Promise<User>;
    getUsersByTenant(tenantId: string, schoolId?: string): Promise<User[]>;
    updateUserStatus(userId: string, isActive: boolean): Promise<void>;
    private createLoginSession;
    private generateTemporaryPassword;
}
