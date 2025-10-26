import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Staff } from './staff.entity';
export declare class Department extends TenantBaseEntity {
    name: string;
    shortName: string;
    description: string;
    headId: string;
    budget: number;
    isActive: boolean;
    responsibilities: string[];
    objectives: string[];
    staff: Staff[];
}
