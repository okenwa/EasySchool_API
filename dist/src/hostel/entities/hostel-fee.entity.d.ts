import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Hostel } from './hostel.entity';
import { FeeType } from '../enums/fee-type.enum';
export declare class HostelFee extends TenantBaseEntity {
    hostelId: string;
    name: string;
    description: string;
    type: FeeType;
    amount: number;
    isRecurring: boolean;
    frequency: string;
    isActive: boolean;
    effectiveFrom: Date;
    effectiveTo: Date;
    isMandatory: boolean;
    category: string;
    conditions: {
        roomType?: string[];
        allocationType?: string[];
        duration?: number;
    };
    hostel: Hostel;
}
