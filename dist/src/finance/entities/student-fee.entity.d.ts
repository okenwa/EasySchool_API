import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Student } from '../../sis/entities/student.entity';
import { FeeStructure } from './fee-structure.entity';
import { Payment } from './payment.entity';
import { FeeStatus } from '../enums/fee-status.enum';
export declare class StudentFee extends TenantBaseEntity {
    studentId: string;
    feeStructureId: string;
    status: FeeStatus;
    totalAmount: number;
    paidAmount: number;
    pendingAmount: number;
    lateFeeAmount: number;
    discountAmount: number;
    waiverAmount: number;
    dueDate: Date;
    lastPaymentDate: Date;
    nextDueDate: Date;
    allowInstallments: boolean;
    installmentCount: number;
    paidInstallments: number;
    installmentSchedule: {
        installmentNumber: number;
        amount: number;
        dueDate: Date;
        paidAmount: number;
        paidDate?: Date;
        status: string;
    }[];
    feeBreakdown: {
        componentId: string;
        componentName: string;
        amount: number;
        paidAmount: number;
        pendingAmount: number;
        dueDate: Date;
    }[];
    concessions: {
        type: string;
        amount: number;
        reason: string;
        approvedBy: string;
        approvedAt: Date;
    }[];
    reminders: {
        sentAt: Date;
        type: string;
        recipient: string;
        status: string;
    }[];
    student: Student;
    feeStructure: FeeStructure;
    payments: Payment[];
}
