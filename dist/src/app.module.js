"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.AppModule = void 0;
const common_1 = require("@nestjs/common");
const config_1 = require("@nestjs/config");
const typeorm_1 = require("@nestjs/typeorm");
const graphql_1 = require("@nestjs/graphql");
const apollo_1 = require("@nestjs/apollo");
const app_controller_1 = require("./app.controller");
const app_service_1 = require("./app.service");
const app_resolver_1 = require("./app.resolver");
const tenancy_module_1 = require("./tenancy/tenancy.module");
const auth_module_1 = require("./auth/auth.module");
const sis_module_1 = require("./sis/sis.module");
const staff_module_1 = require("./staff/staff.module");
const academics_module_1 = require("./academics/academics.module");
const exams_module_1 = require("./exams/exams.module");
const finance_module_1 = require("./finance/finance.module");
const comms_module_1 = require("./comms/comms.module");
const library_module_1 = require("./library/library.module");
const hostel_module_1 = require("./hostel/hostel.module");
const transport_module_1 = require("./transport/transport.module");
const inventory_module_1 = require("./inventory/inventory.module");
const portal_parent_module_1 = require("./portal-parent/portal-parent.module");
const portal_student_module_1 = require("./portal-student/portal-student.module");
const pta_module_1 = require("./pta/pta.module");
const analytics_module_1 = require("./analytics/analytics.module");
const cbt_module_1 = require("./cbt/cbt.module");
const database_config_1 = require("./config/database.config");
const sqlite_config_1 = require("./config/sqlite.config");
let AppModule = class AppModule {
};
exports.AppModule = AppModule;
exports.AppModule = AppModule = __decorate([
    (0, common_1.Module)({
        imports: [
            config_1.ConfigModule.forRoot({
                isGlobal: true,
                load: [() => require('./config/environment.config').environmentConfig],
            }),
            typeorm_1.TypeOrmModule.forRootAsync({
                inject: [config_1.ConfigService],
                useFactory: (configService) => {
                    const useSqlite = process.env.USE_SQLITE === 'true' || !process.env.DB_HOST;
                    return useSqlite ? (0, sqlite_config_1.getSqliteConfig)(configService) : (0, database_config_1.getDatabaseConfig)(configService);
                },
            }),
            graphql_1.GraphQLModule.forRoot({
                driver: apollo_1.ApolloDriver,
                autoSchemaFile: true,
                sortSchema: true,
                playground: true,
                introspection: true,
            }),
            tenancy_module_1.TenancyModule,
            auth_module_1.AuthModule,
            sis_module_1.SisModule,
            staff_module_1.StaffModule,
            academics_module_1.AcademicsModule,
            exams_module_1.ExamsModule,
            finance_module_1.FinanceModule,
            comms_module_1.CommsModule,
            library_module_1.LibraryModule,
            hostel_module_1.HostelModule,
            transport_module_1.TransportModule,
            inventory_module_1.InventoryModule,
            portal_parent_module_1.PortalParentModule,
            portal_student_module_1.PortalStudentModule,
            pta_module_1.PtaModule,
            analytics_module_1.AnalyticsModule,
            cbt_module_1.CbtModule,
        ],
        controllers: [app_controller_1.AppController],
        providers: [app_service_1.AppService, app_resolver_1.AppResolver],
    })
], AppModule);
//# sourceMappingURL=app.module.js.map