import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryCategory } from './inventory-category.entity';
import { InventoryTransaction } from './inventory-transaction.entity';
import { ItemStatus } from '../enums/item-status.enum';
export declare class InventoryItem extends TenantBaseEntity {
    categoryId: string;
    name: string;
    description: string;
    sku: string;
    barcode: string;
    brand: string;
    model: string;
    quantity: number;
    minimumStock: number;
    maximumStock: number;
    unitPrice: number;
    totalValue: number;
    status: ItemStatus;
    unit: string;
    supplier: string;
    purchaseDate: Date;
    expiryDate: Date;
    location: string;
    storageLocation: string;
    specifications: Record<string, any>;
    images: string[];
    tags: string[];
    maintenanceSchedule: {
        type: string;
        frequency: string;
        lastMaintenance?: Date;
        nextMaintenance?: Date;
    }[];
    isConsumable: boolean;
    isTrackable: boolean;
    warranty: {
        period: number;
        startDate: Date;
        endDate?: Date;
        terms: string;
    };
    category: InventoryCategory;
    transactions: InventoryTransaction[];
}
