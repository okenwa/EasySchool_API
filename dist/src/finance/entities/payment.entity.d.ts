import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { StudentFee } from './student-fee.entity';
import { Student } from '../../sis/entities/student.entity';
import { PaymentMethod } from '../enums/payment-method.enum';
import { PaymentStatus } from '../enums/payment-status.enum';
export declare class Payment extends TenantBaseEntity {
    studentFeeId: string;
    studentId: string;
    amount: number;
    method: PaymentMethod;
    status: PaymentStatus;
    transactionId: string;
    referenceNumber: string;
    gatewayResponse: string;
    processedAt: Date;
    failedAt: Date;
    failureReason: string;
    gatewayDetails: {
        gateway: string;
        gatewayTransactionId?: string;
        gatewayResponse?: any;
        processingFee?: number;
    };
    paymentBreakdown: {
        componentId: string;
        componentName: string;
        amount: number;
    }[];
    receiptNumber: string;
    receiptData: {
        fileName: string;
        filePath: string;
        generatedAt: Date;
    };
    remarks: string;
    processedBy: string;
    auditTrail: {
        action: string;
        performedBy: string;
        timestamp: Date;
        details: string;
    }[];
    studentFee: StudentFee;
    student: Student;
}
