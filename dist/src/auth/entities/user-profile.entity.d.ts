import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { User } from './user.entity';
import { Gender } from '../enums/gender.enum';
export declare class UserProfile extends TenantBaseEntity {
    userId: string;
    firstName: string;
    lastName: string;
    middleName: string;
    profilePicture: string;
    gender: Gender;
    dateOfBirth: Date;
    phoneNumber: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    emergencyContacts: {
        name: string;
        relationship: string;
        phone: string;
        email?: string;
    }[];
    additionalInfo: Record<string, any>;
    user: User;
}
