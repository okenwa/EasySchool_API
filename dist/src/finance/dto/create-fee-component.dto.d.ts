import { FeeType } from '../enums/fee-type.enum';
import { PaymentFrequency } from '../enums/payment-frequency.enum';
export declare class CreateFeeComponentDto {
    tenantId: string;
    schoolId: string;
    feeStructureId: string;
    name: string;
    description?: string;
    type: FeeType;
    frequency?: PaymentFrequency;
    amount: number;
    discountPercentage?: number;
    discountAmount?: number;
    isMandatory?: boolean;
    isRefundable?: boolean;
    isWaivable?: boolean;
    dueDate?: Date;
    lateFeeStartDate?: Date;
    lateFeePercentage?: number;
    conditions?: {
        minMarks?: number;
        attendancePercentage?: number;
        parentIncome?: number;
        scholarshipEligible?: boolean;
    };
    order?: number;
}
