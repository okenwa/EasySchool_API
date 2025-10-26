import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Student } from './student.entity';
import { DocumentType } from '../enums/document-type.enum';
export declare class StudentDocument extends TenantBaseEntity {
    studentId: string;
    name: string;
    fileName: string;
    filePath: string;
    mimeType: string;
    fileSize: number;
    type: DocumentType;
    description: string;
    isRequired: boolean;
    isVerified: boolean;
    verifiedAt: Date;
    verifiedBy: string;
    verificationNotes: string;
    expiryDate: Date;
    metadata: Record<string, any>;
    student: Student;
}
