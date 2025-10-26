import { Repository } from 'typeorm';
import { Tenant } from './entities/tenant.entity';
import { School } from './entities/school.entity';
import { Subscription } from './entities/subscription.entity';
import { CreateTenantDto } from './dto/create-tenant.dto';
import { UpdateTenantDto } from './dto/update-tenant.dto';
import { CreateSchoolDto } from './dto/create-school.dto';
import { UpdateSchoolDto } from './dto/update-school.dto';
import { CreateSubscriptionDto } from './dto/create-subscription.dto';
import { UpdateSubscriptionDto } from './dto/update-subscription.dto';
import { SubscriptionStatus } from './enums/subscription-status.enum';
import { SubscriptionPlan } from './enums/subscription-plan.enum';
export declare class TenancyService {
    private tenantRepository;
    private schoolRepository;
    private subscriptionRepository;
    constructor(tenantRepository: Repository<Tenant>, schoolRepository: Repository<School>, subscriptionRepository: Repository<Subscription>);
    createTenant(createTenantDto: CreateTenantDto): Promise<Tenant>;
    findAllTenants(filters?: {
        isActive?: boolean;
        isTrialActive?: boolean;
        search?: string;
    }): Promise<Tenant[]>;
    findOneTenant(id: string): Promise<Tenant>;
    findTenantBySubdomain(subdomain: string): Promise<Tenant>;
    updateTenant(id: string, updateTenantDto: UpdateTenantDto): Promise<Tenant>;
    removeTenant(id: string): Promise<void>;
    toggleTenantStatus(id: string, isActive: boolean): Promise<Tenant>;
    createSchool(createSchoolDto: CreateSchoolDto): Promise<School>;
    findAllSchools(tenantId?: string, filters?: {
        isActive?: boolean;
        search?: string;
    }): Promise<School[]>;
    findOneSchool(id: string): Promise<School>;
    findSchoolsByTenant(tenantId: string): Promise<School[]>;
    updateSchool(id: string, updateSchoolDto: UpdateSchoolDto): Promise<School>;
    removeSchool(id: string): Promise<void>;
    toggleSchoolStatus(id: string, isActive: boolean): Promise<School>;
    createSubscription(createSubscriptionDto: CreateSubscriptionDto): Promise<Subscription>;
    findAllSubscriptions(tenantId?: string, filters?: {
        status?: SubscriptionStatus;
        plan?: SubscriptionPlan;
    }): Promise<Subscription[]>;
    findOneSubscription(id: string): Promise<Subscription>;
    findActiveSubscriptionByTenant(tenantId: string): Promise<Subscription | null>;
    updateSubscription(id: string, updateSubscriptionDto: UpdateSubscriptionDto): Promise<Subscription>;
    cancelSubscription(id: string): Promise<Subscription>;
    renewSubscription(id: string, endDate: Date): Promise<Subscription>;
    hasActiveSubscription(tenantId: string): Promise<boolean>;
    getSubscriptionLimits(tenantId: string): Promise<{
        studentLimit: number;
        staffLimit: number;
        storageLimit: number;
        features: string[];
    }>;
    private getDefaultLimitsForPlan;
    private getDefaultFeaturesForPlan;
    getTenantStatistics(tenantId: string): Promise<{
        totalSchools: number;
        activeSchools: number;
        hasActiveSubscription: boolean;
        subscriptionPlan: string | null;
        subscriptionExpiresAt: Date | null;
    }>;
}
