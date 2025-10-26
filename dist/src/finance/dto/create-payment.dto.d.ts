import { PaymentMethod } from '../enums/payment-method.enum';
import { PaymentStatus } from '../enums/payment-status.enum';
export declare class CreatePaymentDto {
    tenantId: string;
    schoolId: string;
    studentFeeId: string;
    studentId: string;
    amount: number;
    method: PaymentMethod;
    status?: PaymentStatus;
    transactionId?: string;
    referenceNumber?: string;
    remarks?: string;
    gatewayDetails?: {
        gateway: string;
        gatewayTransactionId?: string;
        gatewayResponse?: any;
        processingFee?: number;
    };
    paymentBreakdown?: {
        componentId: string;
        componentName: string;
        amount: number;
    }[];
    processedBy?: string;
}
