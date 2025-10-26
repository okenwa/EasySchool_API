import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Hostel } from './hostel.entity';
import { HostelRoom } from './hostel-room.entity';
import { Student } from '../../sis/entities/student.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { AllocationStatus } from '../enums/allocation-status.enum';
export declare class HostelAllocation extends TenantBaseEntity {
    hostelId: string;
    roomId: string;
    studentId: string;
    staffId: string;
    allocationDate: Date;
    deallocationDate: Date;
    status: AllocationStatus;
    monthlyRent: number;
    securityDeposit: number;
    paidAmount: number;
    pendingAmount: number;
    allocatedBy: string;
    deallocatedBy: string;
    reason: string;
    notes: string;
    paymentHistory: {
        date: Date;
        amount: number;
        method: string;
        reference: string;
    }[];
    maintenanceRequests: {
        date: Date;
        issue: string;
        status: string;
        resolution?: string;
    }[];
    violations: {
        date: Date;
        type: string;
        description: string;
        penalty: number;
        resolved: boolean;
    }[];
    hostel: Hostel;
    room: HostelRoom;
    student: Student;
    staff: Staff;
}
