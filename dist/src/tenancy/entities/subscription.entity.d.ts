import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Tenant } from './tenant.entity';
import { SubscriptionStatus } from '../enums/subscription-status.enum';
import { SubscriptionPlan } from '../enums/subscription-plan.enum';
export declare class Subscription extends TenantBaseEntity {
    tenantId: string;
    plan: SubscriptionPlan;
    status: SubscriptionStatus;
    startDate: Date;
    endDate: Date;
    trialEndsAt: Date;
    amount: number;
    discountAmount: number;
    paymentMethod: string;
    transactionId: string;
    features: string[];
    studentLimit: number;
    staffLimit: number;
    storageLimit: number;
    lastPaymentDate: Date;
    nextPaymentDate: Date;
    billingInfo: {
        billingCycle?: string;
        autoRenew?: boolean;
        paymentGateway?: string;
    };
    tenant: Tenant;
}
