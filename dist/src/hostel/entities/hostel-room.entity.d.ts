import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Hostel } from './hostel.entity';
import { HostelAllocation } from './hostel-allocation.entity';
import { RoomType } from '../enums/room-type.enum';
import { RoomStatus } from '../enums/room-status.enum';
export declare class HostelRoom extends TenantBaseEntity {
    hostelId: string;
    roomNumber: string;
    floor: string;
    type: RoomType;
    capacity: number;
    currentOccupancy: number;
    status: RoomStatus;
    monthlyRent: number;
    facilities: string[];
    furniture: {
        item: string;
        quantity: number;
        condition: string;
    }[];
    amenities: {
        name: string;
        working: boolean;
        notes?: string;
    }[];
    notes: string;
    maintenanceHistory: {
        date: Date;
        issue: string;
        resolution: string;
        cost: number;
        performedBy: string;
    }[];
    images: string[];
    hostel: Hostel;
    allocations: HostelAllocation[];
}
