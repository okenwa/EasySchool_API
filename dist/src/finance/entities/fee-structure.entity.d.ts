import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { AcademicYear } from '../../academics/entities/academic-year.entity';
import { Class } from '../../academics/entities/class.entity';
import { FeeComponent } from './fee-component.entity';
export declare class FeeStructure extends TenantBaseEntity {
    academicYearId: string;
    classId: string;
    name: string;
    description: string;
    isActive: boolean;
    settings: {
        allowInstallments?: boolean;
        installmentCount?: number;
        lateFeePercentage?: number;
        gracePeriod?: number;
        refundPolicy?: string;
    };
    academicYear: AcademicYear;
    class: Class;
    components: FeeComponent[];
}
