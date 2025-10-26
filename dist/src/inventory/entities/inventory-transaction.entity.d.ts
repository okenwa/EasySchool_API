import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { InventoryItem } from './inventory-item.entity';
import { Staff } from '../../staff/entities/staff.entity';
import { TransactionType } from '../enums/transaction-type.enum';
export declare class InventoryTransaction extends TenantBaseEntity {
    itemId: string;
    type: TransactionType;
    quantity: number;
    unitPrice: number;
    totalValue: number;
    balanceAfter: number;
    staffId: string;
    reference: string;
    notes: string;
    supplier: string;
    recipient: string;
    location: string;
    metadata: Record<string, any>;
    item: InventoryItem;
    staff: Staff;
}
