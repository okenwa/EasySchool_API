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
exports.TenancyController = void 0;
const common_1 = require("@nestjs/common");
const tenancy_service_1 = require("./tenancy.service");
const create_tenant_dto_1 = require("./dto/create-tenant.dto");
const update_tenant_dto_1 = require("./dto/update-tenant.dto");
const create_school_dto_1 = require("./dto/create-school.dto");
const update_school_dto_1 = require("./dto/update-school.dto");
const create_subscription_dto_1 = require("./dto/create-subscription.dto");
const update_subscription_dto_1 = require("./dto/update-subscription.dto");
const jwt_auth_guard_1 = require("../auth/guards/jwt-auth.guard");
const roles_guard_1 = require("../auth/guards/roles.guard");
const roles_decorator_1 = require("../auth/decorators/roles.decorator");
const role_enum_1 = require("../auth/enums/role.enum");
const subscription_status_enum_1 = require("./enums/subscription-status.enum");
const subscription_plan_enum_1 = require("./enums/subscription-plan.enum");
let TenancyController = class TenancyController {
    tenancyService;
    constructor(tenancyService) {
        this.tenancyService = tenancyService;
    }
    async createTenant(createTenantDto) {
        return await this.tenancyService.createTenant(createTenantDto);
    }
    async findAllTenants(isActive, isTrialActive, search) {
        const filters = {};
        if (isActive !== undefined) {
            filters.isActive = isActive === 'true';
        }
        if (isTrialActive !== undefined) {
            filters.isTrialActive = isTrialActive === 'true';
        }
        if (search) {
            filters.search = search;
        }
        return await this.tenancyService.findAllTenants(filters);
    }
    async findOneTenant(id) {
        return await this.tenancyService.findOneTenant(id);
    }
    async findTenantBySubdomain(subdomain) {
        return await this.tenancyService.findTenantBySubdomain(subdomain);
    }
    async updateTenant(id, updateTenantDto) {
        return await this.tenancyService.updateTenant(id, updateTenantDto);
    }
    async removeTenant(id) {
        return await this.tenancyService.removeTenant(id);
    }
    async toggleTenantStatus(id, isActive) {
        return await this.tenancyService.toggleTenantStatus(id, isActive);
    }
    async getTenantStatistics(id) {
        return await this.tenancyService.getTenantStatistics(id);
    }
    async createSchool(createSchoolDto) {
        return await this.tenancyService.createSchool(createSchoolDto);
    }
    async findAllSchools(tenantId, isActive, search) {
        const filters = {};
        if (isActive !== undefined) {
            filters.isActive = isActive === 'true';
        }
        if (search) {
            filters.search = search;
        }
        return await this.tenancyService.findAllSchools(tenantId, filters);
    }
    async findOneSchool(id) {
        return await this.tenancyService.findOneSchool(id);
    }
    async findSchoolsByTenant(tenantId) {
        return await this.tenancyService.findSchoolsByTenant(tenantId);
    }
    async updateSchool(id, updateSchoolDto) {
        return await this.tenancyService.updateSchool(id, updateSchoolDto);
    }
    async removeSchool(id) {
        return await this.tenancyService.removeSchool(id);
    }
    async toggleSchoolStatus(id, isActive) {
        return await this.tenancyService.toggleSchoolStatus(id, isActive);
    }
    async createSubscription(createSubscriptionDto) {
        return await this.tenancyService.createSubscription(createSubscriptionDto);
    }
    async findAllSubscriptions(tenantId, status, plan) {
        const filters = {};
        if (status) {
            filters.status = status;
        }
        if (plan) {
            filters.plan = plan;
        }
        return await this.tenancyService.findAllSubscriptions(tenantId, filters);
    }
    async findOneSubscription(id) {
        return await this.tenancyService.findOneSubscription(id);
    }
    async findActiveSubscriptionByTenant(tenantId) {
        return await this.tenancyService.findActiveSubscriptionByTenant(tenantId);
    }
    async updateSubscription(id, updateSubscriptionDto) {
        return await this.tenancyService.updateSubscription(id, updateSubscriptionDto);
    }
    async cancelSubscription(id) {
        return await this.tenancyService.cancelSubscription(id);
    }
    async renewSubscription(id, endDate) {
        return await this.tenancyService.renewSubscription(id, endDate);
    }
    async hasActiveSubscription(tenantId) {
        const hasActive = await this.tenancyService.hasActiveSubscription(tenantId);
        return { hasActiveSubscription: hasActive };
    }
    async getSubscriptionLimits(tenantId) {
        return await this.tenancyService.getSubscriptionLimits(tenantId);
    }
};
exports.TenancyController = TenancyController;
__decorate([
    (0, common_1.Post)('tenants'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_tenant_dto_1.CreateTenantDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "createTenant", null);
__decorate([
    (0, common_1.Get)('tenants'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Query)('isActive')),
    __param(1, (0, common_1.Query)('isTrialActive')),
    __param(2, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findAllTenants", null);
__decorate([
    (0, common_1.Get)('tenants/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findOneTenant", null);
__decorate([
    (0, common_1.Get)('tenants/subdomain/:subdomain'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('subdomain')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findTenantBySubdomain", null);
__decorate([
    (0, common_1.Patch)('tenants/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_tenant_dto_1.UpdateTenantDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "updateTenant", null);
__decorate([
    (0, common_1.Delete)('tenants/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "removeTenant", null);
__decorate([
    (0, common_1.Patch)('tenants/:id/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "toggleTenantStatus", null);
__decorate([
    (0, common_1.Get)('tenants/:id/statistics'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "getTenantStatistics", null);
__decorate([
    (0, common_1.Post)('schools'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_school_dto_1.CreateSchoolDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "createSchool", null);
__decorate([
    (0, common_1.Get)('schools'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.TEACHER),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('isActive')),
    __param(2, (0, common_1.Query)('search')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findAllSchools", null);
__decorate([
    (0, common_1.Get)('schools/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN, role_enum_1.Role.TEACHER, role_enum_1.Role.STUDENT, role_enum_1.Role.PARENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findOneSchool", null);
__decorate([
    (0, common_1.Get)('tenants/:tenantId/schools'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findSchoolsByTenant", null);
__decorate([
    (0, common_1.Patch)('schools/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_school_dto_1.UpdateSchoolDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "updateSchool", null);
__decorate([
    (0, common_1.Delete)('schools/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.NO_CONTENT),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "removeSchool", null);
__decorate([
    (0, common_1.Patch)('schools/:id/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('isActive')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Boolean]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "toggleSchoolStatus", null);
__decorate([
    (0, common_1.Post)('subscriptions'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    (0, common_1.HttpCode)(common_1.HttpStatus.CREATED),
    __param(0, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [create_subscription_dto_1.CreateSubscriptionDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "createSubscription", null);
__decorate([
    (0, common_1.Get)('subscriptions'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Query)('tenantId')),
    __param(1, (0, common_1.Query)('status')),
    __param(2, (0, common_1.Query)('plan')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, String, String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findAllSubscriptions", null);
__decorate([
    (0, common_1.Get)('subscriptions/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findOneSubscription", null);
__decorate([
    (0, common_1.Get)('tenants/:tenantId/subscription/active'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "findActiveSubscriptionByTenant", null);
__decorate([
    (0, common_1.Patch)('subscriptions/:id'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)()),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, update_subscription_dto_1.UpdateSubscriptionDto]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "updateSubscription", null);
__decorate([
    (0, common_1.Post)('subscriptions/:id/cancel'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "cancelSubscription", null);
__decorate([
    (0, common_1.Post)('subscriptions/:id/renew'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN),
    __param(0, (0, common_1.Param)('id')),
    __param(1, (0, common_1.Body)('endDate')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String, Date]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "renewSubscription", null);
__decorate([
    (0, common_1.Get)('tenants/:tenantId/subscription/status'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "hasActiveSubscription", null);
__decorate([
    (0, common_1.Get)('tenants/:tenantId/subscription/limits'),
    (0, roles_decorator_1.Roles)(role_enum_1.Role.SUPER_ADMIN, role_enum_1.Role.ADMIN),
    __param(0, (0, common_1.Param)('tenantId')),
    __metadata("design:type", Function),
    __metadata("design:paramtypes", [String]),
    __metadata("design:returntype", Promise)
], TenancyController.prototype, "getSubscriptionLimits", null);
exports.TenancyController = TenancyController = __decorate([
    (0, common_1.Controller)('tenancy'),
    (0, common_1.UseGuards)(jwt_auth_guard_1.JwtAuthGuard, roles_guard_1.RolesGuard),
    __metadata("design:paramtypes", [tenancy_service_1.TenancyService])
], TenancyController);
//# sourceMappingURL=tenancy.controller.js.map