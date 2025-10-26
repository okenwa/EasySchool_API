import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Staff } from './staff.entity';
import { LeaveType } from '../enums/leave-type.enum';
import { LeaveStatus } from '../enums/leave-status.enum';
export declare class StaffLeave extends TenantBaseEntity {
    staffId: string;
    type: LeaveType;
    status: LeaveStatus;
    startDate: Date;
    endDate: Date;
    totalDays: number;
    reason: string;
    comments: string;
    approvedBy: string;
    approvedAt: Date;
    approvalComments: string;
    rejectedBy: string;
    rejectedAt: Date;
    rejectionReason: string;
    isEmergency: boolean;
    attachments: {
        fileName: string;
        filePath: string;
        mimeType: string;
    }[];
    coveringStaff: {
        staffId: string;
        responsibilities: string[];
    }[];
    staff: Staff;
}
