"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.TenancyService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const tenant_entity_1 = require("./entities/tenant.entity");
const school_entity_1 = require("./entities/school.entity");
const subscription_entity_1 = require("./entities/subscription.entity");
const subscription_status_enum_1 = require("./enums/subscription-status.enum");
const subscription_plan_enum_1 = require("./enums/subscription-plan.enum");
let TenancyService = class TenancyService {
    tenantRepository;
    schoolRepository;
    subscriptionRepository;
    constructor(tenantRepository, schoolRepository, subscriptionRepository) {
        this.tenantRepository = tenantRepository;
        this.schoolRepository = schoolRepository;
        this.subscriptionRepository = subscriptionRepository;
    }
    async createTenant(createTenantDto) {
        const existingTenant = await this.tenantRepository.findOne({
            where: { subdomain: createTenantDto.subdomain },
        });
        if (existingTenant) {
            throw new common_1.ConflictException('Subdomain already exists');
        }
        const existingDomain = await this.tenantRepository.findOne({
            where: { domain: createTenantDto.domain },
        });
        if (existingDomain) {
            throw new common_1.ConflictException('Domain already exists');
        }
        if (createTenantDto.isTrialActive && !createTenantDto.trialEndsAt) {
            const trialEndDate = new Date();
            trialEndDate.setDate(trialEndDate.getDate() + 30);
            createTenantDto.trialEndsAt = trialEndDate;
        }
        if (!createTenantDto.settings) {
            createTenantDto.settings = {
                timezone: 'UTC',
                dateFormat: 'YYYY-MM-DD',
                currency: 'USD',
                language: 'en',
                features: [],
            };
        }
        const tenant = this.tenantRepository.create(createTenantDto);
        return await this.tenantRepository.save(tenant);
    }
    async findAllTenants(filters) {
        const where = {};
        if (filters?.isActive !== undefined) {
            where.isActive = filters.isActive;
        }
        if (filters?.isTrialActive !== undefined) {
            where.isTrialActive = filters.isTrialActive;
        }
        const queryBuilder = this.tenantRepository.createQueryBuilder('tenant');
        if (filters?.isActive !== undefined) {
            queryBuilder.andWhere('tenant.isActive = :isActive', { isActive: filters.isActive });
        }
        if (filters?.isTrialActive !== undefined) {
            queryBuilder.andWhere('tenant.isTrialActive = :isTrialActive', { isTrialActive: filters.isTrialActive });
        }
        if (filters?.search) {
            queryBuilder.andWhere('(tenant.name LIKE :search OR tenant.subdomain LIKE :search OR tenant.contactEmail LIKE :search)', { search: `%${filters.search}%` });
        }
        queryBuilder
            .leftJoinAndSelect('tenant.schools', 'schools')
            .leftJoinAndSelect('tenant.subscriptions', 'subscriptions')
            .orderBy('tenant.createdAt', 'DESC');
        return await queryBuilder.getMany();
    }
    async findOneTenant(id) {
        const tenant = await this.tenantRepository.findOne({
            where: { id },
            relations: ['schools', 'subscriptions'],
        });
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant with ID ${id} not found`);
        }
        return tenant;
    }
    async findTenantBySubdomain(subdomain) {
        const tenant = await this.tenantRepository.findOne({
            where: { subdomain },
            relations: ['schools', 'subscriptions'],
        });
        if (!tenant) {
            throw new common_1.NotFoundException(`Tenant with subdomain ${subdomain} not found`);
        }
        return tenant;
    }
    async updateTenant(id, updateTenantDto) {
        const tenant = await this.findOneTenant(id);
        if (updateTenantDto.subdomain && updateTenantDto.subdomain !== tenant.subdomain) {
            const existingTenant = await this.tenantRepository.findOne({
                where: { subdomain: updateTenantDto.subdomain },
            });
            if (existingTenant) {
                throw new common_1.ConflictException('Subdomain already exists');
            }
        }
        if (updateTenantDto.domain && updateTenantDto.domain !== tenant.domain) {
            const existingDomain = await this.tenantRepository.findOne({
                where: { domain: updateTenantDto.domain },
            });
            if (existingDomain) {
                throw new common_1.ConflictException('Domain already exists');
            }
        }
        Object.assign(tenant, updateTenantDto);
        return await this.tenantRepository.save(tenant);
    }
    async removeTenant(id) {
        const tenant = await this.findOneTenant(id);
        await this.tenantRepository.softDelete(id);
    }
    async toggleTenantStatus(id, isActive) {
        const tenant = await this.findOneTenant(id);
        tenant.isActive = isActive;
        return await this.tenantRepository.save(tenant);
    }
    async createSchool(createSchoolDto) {
        const tenant = await this.findOneTenant(createSchoolDto.tenantId);
        if (!tenant.isActive) {
            throw new common_1.BadRequestException('Cannot create school for inactive tenant');
        }
        if (!createSchoolDto.academicSettings) {
            createSchoolDto.academicSettings = {
                gradingSystem: 'percentage',
                attendanceThreshold: 75,
                maxAbsenceDays: 30,
                examWeightage: {
                    midterm: 30,
                    final: 70,
                },
            };
        }
        if (!createSchoolDto.feeSettings) {
            createSchoolDto.feeSettings = {
                currency: tenant.settings?.currency || 'USD',
                lateFeePercentage: 5,
                gracePeriod: 7,
                installmentCount: 3,
            };
        }
        const school = this.schoolRepository.create(createSchoolDto);
        return await this.schoolRepository.save(school);
    }
    async findAllSchools(tenantId, filters) {
        const queryBuilder = this.schoolRepository.createQueryBuilder('school');
        if (tenantId) {
            queryBuilder.where('school.tenantId = :tenantId', { tenantId });
        }
        if (filters?.isActive !== undefined) {
            queryBuilder.andWhere('school.isActive = :isActive', { isActive: filters.isActive });
        }
        if (filters?.search) {
            queryBuilder.andWhere('(school.name LIKE :search OR school.shortName LIKE :search OR school.city LIKE :search)', { search: `%${filters.search}%` });
        }
        queryBuilder
            .leftJoinAndSelect('school.tenant', 'tenant')
            .leftJoinAndSelect('school.academicYears', 'academicYears')
            .orderBy('school.createdAt', 'DESC');
        return await queryBuilder.getMany();
    }
    async findOneSchool(id) {
        const school = await this.schoolRepository.findOne({
            where: { id },
            relations: ['tenant', 'academicYears'],
        });
        if (!school) {
            throw new common_1.NotFoundException(`School with ID ${id} not found`);
        }
        return school;
    }
    async findSchoolsByTenant(tenantId) {
        return await this.schoolRepository.find({
            where: { tenantId },
            relations: ['academicYears'],
            order: { createdAt: 'DESC' },
        });
    }
    async updateSchool(id, updateSchoolDto) {
        const school = await this.findOneSchool(id);
        Object.assign(school, updateSchoolDto);
        return await this.schoolRepository.save(school);
    }
    async removeSchool(id) {
        const school = await this.findOneSchool(id);
        await this.schoolRepository.softDelete(id);
    }
    async toggleSchoolStatus(id, isActive) {
        const school = await this.findOneSchool(id);
        school.isActive = isActive;
        return await this.schoolRepository.save(school);
    }
    async createSubscription(createSubscriptionDto) {
        const tenant = await this.findOneTenant(createSubscriptionDto.tenantId);
        if (!createSubscriptionDto.studentLimit) {
            createSubscriptionDto.studentLimit = this.getDefaultLimitsForPlan(createSubscriptionDto.plan).students;
        }
        if (!createSubscriptionDto.staffLimit) {
            createSubscriptionDto.staffLimit = this.getDefaultLimitsForPlan(createSubscriptionDto.plan).staff;
        }
        if (!createSubscriptionDto.storageLimit) {
            createSubscriptionDto.storageLimit = this.getDefaultLimitsForPlan(createSubscriptionDto.plan).storage;
        }
        if (!createSubscriptionDto.features) {
            createSubscriptionDto.features = this.getDefaultFeaturesForPlan(createSubscriptionDto.plan);
        }
        if (!createSubscriptionDto.status) {
            createSubscriptionDto.status = subscription_status_enum_1.SubscriptionStatus.ACTIVE;
        }
        const subscription = this.subscriptionRepository.create(createSubscriptionDto);
        return await this.subscriptionRepository.save(subscription);
    }
    async findAllSubscriptions(tenantId, filters) {
        const where = {};
        if (tenantId) {
            where.tenantId = tenantId;
        }
        if (filters?.status) {
            where.status = filters.status;
        }
        if (filters?.plan) {
            where.plan = filters.plan;
        }
        return await this.subscriptionRepository.find({
            where,
            relations: ['tenant'],
            order: { createdAt: 'DESC' },
        });
    }
    async findOneSubscription(id) {
        const subscription = await this.subscriptionRepository.findOne({
            where: { id },
            relations: ['tenant'],
        });
        if (!subscription) {
            throw new common_1.NotFoundException(`Subscription with ID ${id} not found`);
        }
        return subscription;
    }
    async findActiveSubscriptionByTenant(tenantId) {
        return await this.subscriptionRepository.findOne({
            where: {
                tenantId,
                status: subscription_status_enum_1.SubscriptionStatus.ACTIVE,
            },
            order: { createdAt: 'DESC' },
        });
    }
    async updateSubscription(id, updateSubscriptionDto) {
        const subscription = await this.findOneSubscription(id);
        Object.assign(subscription, updateSubscriptionDto);
        return await this.subscriptionRepository.save(subscription);
    }
    async cancelSubscription(id) {
        const subscription = await this.findOneSubscription(id);
        subscription.status = subscription_status_enum_1.SubscriptionStatus.CANCELLED;
        return await this.subscriptionRepository.save(subscription);
    }
    async renewSubscription(id, endDate) {
        const subscription = await this.findOneSubscription(id);
        if (subscription.status !== subscription_status_enum_1.SubscriptionStatus.ACTIVE && subscription.status !== subscription_status_enum_1.SubscriptionStatus.EXPIRED) {
            throw new common_1.BadRequestException('Can only renew active or expired subscriptions');
        }
        subscription.endDate = endDate;
        subscription.status = subscription_status_enum_1.SubscriptionStatus.ACTIVE;
        subscription.lastPaymentDate = new Date();
        return await this.subscriptionRepository.save(subscription);
    }
    async hasActiveSubscription(tenantId) {
        const subscription = await this.findActiveSubscriptionByTenant(tenantId);
        if (!subscription) {
            return false;
        }
        if (new Date() > new Date(subscription.endDate)) {
            subscription.status = subscription_status_enum_1.SubscriptionStatus.EXPIRED;
            await this.subscriptionRepository.save(subscription);
            return false;
        }
        return true;
    }
    async getSubscriptionLimits(tenantId) {
        const subscription = await this.findActiveSubscriptionByTenant(tenantId);
        if (!subscription) {
            throw new common_1.NotFoundException('No active subscription found for this tenant');
        }
        return {
            studentLimit: subscription.studentLimit,
            staffLimit: subscription.staffLimit,
            storageLimit: subscription.storageLimit,
            features: subscription.features || [],
        };
    }
    getDefaultLimitsForPlan(plan) {
        const limits = {
            [subscription_plan_enum_1.SubscriptionPlan.BASIC]: { students: 100, staff: 10, storage: 5 },
            [subscription_plan_enum_1.SubscriptionPlan.STANDARD]: { students: 500, staff: 50, storage: 20 },
            [subscription_plan_enum_1.SubscriptionPlan.PREMIUM]: { students: 2000, staff: 200, storage: 100 },
            [subscription_plan_enum_1.SubscriptionPlan.ENTERPRISE]: { students: 10000, staff: 1000, storage: 500 },
            [subscription_plan_enum_1.SubscriptionPlan.CUSTOM]: { students: 0, staff: 0, storage: 0 },
        };
        return limits[plan];
    }
    getDefaultFeaturesForPlan(plan) {
        const features = {
            [subscription_plan_enum_1.SubscriptionPlan.BASIC]: [
                'student_management',
                'attendance',
                'basic_reports',
            ],
            [subscription_plan_enum_1.SubscriptionPlan.STANDARD]: [
                'student_management',
                'attendance',
                'basic_reports',
                'exams',
                'fee_management',
                'parent_portal',
            ],
            [subscription_plan_enum_1.SubscriptionPlan.PREMIUM]: [
                'student_management',
                'attendance',
                'basic_reports',
                'exams',
                'fee_management',
                'parent_portal',
                'staff_management',
                'library',
                'transport',
                'hostel',
                'cbt',
                'analytics',
            ],
            [subscription_plan_enum_1.SubscriptionPlan.ENTERPRISE]: [
                'student_management',
                'attendance',
                'basic_reports',
                'exams',
                'fee_management',
                'parent_portal',
                'staff_management',
                'library',
                'transport',
                'hostel',
                'cbt',
                'analytics',
                'api_access',
                'custom_integrations',
                'priority_support',
                'white_label',
            ],
            [subscription_plan_enum_1.SubscriptionPlan.CUSTOM]: [],
        };
        return features[plan];
    }
    async getTenantStatistics(tenantId) {
        const tenant = await this.findOneTenant(tenantId);
        const schools = await this.findSchoolsByTenant(tenantId);
        const activeSubscription = await this.findActiveSubscriptionByTenant(tenantId);
        return {
            totalSchools: schools.length,
            activeSchools: schools.filter(s => s.isActive).length,
            hasActiveSubscription: activeSubscription !== null,
            subscriptionPlan: activeSubscription?.plan || null,
            subscriptionExpiresAt: activeSubscription?.endDate || null,
        };
    }
};
exports.TenancyService = TenancyService;
exports.TenancyService = TenancyService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(tenant_entity_1.Tenant)),
    __param(1, (0, typeorm_1.InjectRepository)(school_entity_1.School)),
    __param(2, (0, typeorm_1.InjectRepository)(subscription_entity_1.Subscription)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        typeorm_2.Repository,
        typeorm_2.Repository])
], TenancyService);
//# sourceMappingURL=tenancy.service.js.map