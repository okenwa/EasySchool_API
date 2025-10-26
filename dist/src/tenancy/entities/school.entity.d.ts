import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Tenant } from './tenant.entity';
import { AcademicYear } from '../../academics/entities/academic-year.entity';
export declare class School extends TenantBaseEntity {
    tenantId: string;
    name: string;
    shortName: string;
    motto: string;
    logo: string;
    address: string;
    city: string;
    state: string;
    country: string;
    postalCode: string;
    phone: string;
    email: string;
    website: string;
    principalName: string;
    principalEmail: string;
    principalPhone: string;
    registrationNumber: string;
    licenseNumber: string;
    establishedDate: Date;
    academicSettings: {
        gradingSystem?: string;
        attendanceThreshold?: number;
        maxAbsenceDays?: number;
        examWeightage?: Record<string, number>;
    };
    feeSettings: {
        currency?: string;
        lateFeePercentage?: number;
        gracePeriod?: number;
        installmentCount?: number;
    };
    isActive: boolean;
    tenant: Tenant;
    academicYears: AcademicYear[];
}
