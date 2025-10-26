import { FeeStatus } from '../enums/fee-status.enum';
export declare class CreateStudentFeeDto {
    tenantId: string;
    schoolId: string;
    studentId: string;
    feeStructureId: string;
    status?: FeeStatus;
    totalAmount: number;
    dueDate: Date;
    allowInstallments?: boolean;
    installmentCount?: number;
    feeBreakdown?: {
        componentId: string;
        componentName: string;
        amount: number;
        paidAmount: number;
        pendingAmount: number;
        dueDate: Date;
    }[];
    discountAmount?: number;
    waiverAmount?: number;
}
