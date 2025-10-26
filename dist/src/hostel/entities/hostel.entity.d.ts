import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { HostelRoom } from './hostel-room.entity';
import { HostelFee } from './hostel-fee.entity';
import { HostelStatus } from '../enums/hostel-status.enum';
export declare class Hostel extends TenantBaseEntity {
    name: string;
    description: string;
    address: string;
    contactNumber: string;
    wardenName: string;
    wardenContact: string;
    status: HostelStatus;
    totalRooms: number;
    totalCapacity: number;
    currentOccupancy: number;
    facilities: string[];
    rules: string[];
    amenities: {
        name: string;
        description: string;
        availability: boolean;
    }[];
    mealPlan: {
        breakfast: boolean;
        lunch: boolean;
        dinner: boolean;
        price: number;
    };
    visitingHours: {
        start: string;
        end: string;
        days: string[];
    };
    curfewTimings: {
        weekdays: string;
        weekends: string;
    };
    monthlyFee: number;
    securityDeposit: number;
    additionalFees: {
        name: string;
        amount: number;
        frequency: string;
    }[];
    images: string[];
    rooms: HostelRoom[];
    fees: HostelFee[];
}
