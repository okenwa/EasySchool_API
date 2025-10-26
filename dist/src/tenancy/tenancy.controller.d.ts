import { TenancyService } from './tenancy.service';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { SubscriptionStatus } from './enums/subscription-status.enum';
import { SubscriptionPlan } from './enums/subscription-plan.enum';
export declare class TenancyController {
    private readonly tenancyService;
    constructor(tenancyService: TenancyService);
    createTenant(createTenantDto: CreateTenantDto): Promise<import("./entities/tenant.entity").Tenant>;
    findAllTenants(isActive?: string, isTrialActive?: string, search?: string): Promise<import("./entities/tenant.entity").Tenant[]>;
    findOneTenant(id: string): Promise<import("./entities/tenant.entity").Tenant>;
    findTenantBySubdomain(subdomain: string): Promise<import("./entities/tenant.entity").Tenant>;
    updateTenant(id: string, updateTenantDto: UpdateTenantDto): Promise<import("./entities/tenant.entity").Tenant>;
    removeTenant(id: string): Promise<void>;
    toggleTenantStatus(id: string, isActive: boolean): Promise<import("./entities/tenant.entity").Tenant>;
    getTenantStatistics(id: string): Promise<{
        totalSchools: number;
        activeSchools: number;
        hasActiveSubscription: boolean;
        subscriptionPlan: string | null;
        subscriptionExpiresAt: Date | null;
    }>;
    createSchool(createSchoolDto: CreateSchoolDto): Promise<import("./entities/school.entity").School>;
    findAllSchools(tenantId?: string, isActive?: string, search?: string): Promise<import("./entities/school.entity").School[]>;
    findOneSchool(id: string): Promise<import("./entities/school.entity").School>;
    findSchoolsByTenant(tenantId: string): Promise<import("./entities/school.entity").School[]>;
    updateSchool(id: string, updateSchoolDto: UpdateSchoolDto): Promise<import("./entities/school.entity").School>;
    removeSchool(id: string): Promise<void>;
    toggleSchoolStatus(id: string, isActive: boolean): Promise<import("./entities/school.entity").School>;
    createSubscription(createSubscriptionDto: CreateSubscriptionDto): Promise<import("./entities/subscription.entity").Subscription>;
    findAllSubscriptions(tenantId?: string, status?: SubscriptionStatus, plan?: SubscriptionPlan): Promise<import("./entities/subscription.entity").Subscription[]>;
    findOneSubscription(id: string): Promise<import("./entities/subscription.entity").Subscription>;
    findActiveSubscriptionByTenant(tenantId: string): Promise<import("./entities/subscription.entity").Subscription | null>;
    updateSubscription(id: string, updateSubscriptionDto: UpdateSubscriptionDto): Promise<import("./entities/subscription.entity").Subscription>;
    cancelSubscription(id: string): Promise<import("./entities/subscription.entity").Subscription>;
    renewSubscription(id: string, endDate: Date): Promise<import("./entities/subscription.entity").Subscription>;
    hasActiveSubscription(tenantId: string): Promise<{
        hasActiveSubscription: boolean;
    }>;
    getSubscriptionLimits(tenantId: string): Promise<{
        studentLimit: number;
        staffLimit: number;
        storageLimit: number;
        features: string[];
    }>;
}
