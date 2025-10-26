import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryItem } from './inventory-item.entity';
export declare class InventoryCategory extends TenantBaseEntity {
    name: string;
    description: string;
    code: string;
    parentCategoryId: string;
    level: number;
    isActive: boolean;
    attributes: {
        name: string;
        type: string;
        required: boolean;
        options?: string[];
    }[];
    settings: {
        allowSubcategories?: boolean;
        requireSerialNumbers?: boolean;
        trackExpiry?: boolean;
        allowMaintenance?: boolean;
    };
    items: InventoryItem[];
}
