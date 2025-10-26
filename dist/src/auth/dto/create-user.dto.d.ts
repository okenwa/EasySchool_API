import { Role } from '../enums/role.enum';
import { Gender } from '../enums/gender.enum';
export declare class CreateUserDto {
    email: string;
    password: string;
    role: Role;
    tenantId: string;
    schoolId: string;
    firstName: string;
    lastName: string;
    middleName?: string;
    gender?: Gender;
    dateOfBirth?: Date;
    phoneNumber?: string;
    address?: string;
    city?: string;
    state?: string;
    country?: string;
    zipCode?: string;
    emergencyContact?: string;
    emergencyPhone?: string;
    profilePicture?: string;
    bio?: string;
    nationality?: string;
    religion?: string;
    bloodGroup?: string;
    medicalInfo?: string;
    notes?: string;
}
