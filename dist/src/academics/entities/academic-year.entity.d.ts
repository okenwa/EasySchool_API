import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { School } from '../../tenancy/entities/school.entity';
import { Class } from './class.entity';
export declare class AcademicYear extends TenantBaseEntity {
    schoolId: string;
    name: string;
    startDate: Date;
    endDate: Date;
    isCurrent: boolean;
    isActive: boolean;
    terms: {
        name: string;
        startDate: Date;
        endDate: Date;
        weightage: number;
    }[];
    holidays: {
        name: string;
        date: Date;
        type: string;
    }[];
    settings: {
        gradingSystem?: string;
        attendanceThreshold?: number;
        maxAbsenceDays?: number;
        workingDays?: number;
    };
    school: School;
    classes: Class[];
}
