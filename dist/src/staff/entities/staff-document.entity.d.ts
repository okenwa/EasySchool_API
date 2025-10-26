import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Staff } from './staff.entity';
import { StaffDocumentType } from '../enums/staff-document-type.enum';
export declare class StaffDocument extends TenantBaseEntity {
    staffId: string;
    name: string;
    fileName: string;
    filePath: string;
    mimeType: string;
    fileSize: number;
    type: StaffDocumentType;
    description: string;
    isRequired: boolean;
    isVerified: boolean;
    verifiedAt: Date;
    verifiedBy: string;
    verificationNotes: string;
    expiryDate: Date;
    metadata: Record<string, any>;
    staff: Staff;
}
