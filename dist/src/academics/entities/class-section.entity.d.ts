import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Class } from './class.entity';
export declare class ClassSection extends TenantBaseEntity {
    classId: string;
    name: string;
    shortName: string;
    maxStudents: number;
    isActive: boolean;
    settings: {
        roomNumber?: string;
        capacity?: number;
        equipment?: string[];
    };
    class: Class;
}
