import { SubscriptionPlan } from '../enums/subscription-plan.enum';
import { SubscriptionStatus } from '../enums/subscription-status.enum';
export declare class CreateSubscriptionDto {
    tenantId: string;
    plan: SubscriptionPlan;
    status?: SubscriptionStatus;
    startDate: Date;
    endDate: Date;
    trialEndsAt?: Date;
    amount: number;
    discountAmount?: number;
    paymentMethod?: string;
    transactionId?: string;
    features?: string[];
    studentLimit?: number;
    staffLimit?: number;
    storageLimit?: number;
    billingInfo?: {
        billingCycle?: string;
        autoRenew?: boolean;
        paymentGateway?: string;
    };
}
