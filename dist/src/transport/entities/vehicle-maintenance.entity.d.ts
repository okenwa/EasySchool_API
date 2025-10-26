import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Vehicle } from './vehicle.entity';
import { MaintenanceType } from '../enums/maintenance-type.enum';
import { MaintenanceStatus } from '../enums/maintenance-status.enum';
export declare class VehicleMaintenance extends TenantBaseEntity {
    vehicleId: string;
    type: MaintenanceType;
    status: MaintenanceStatus;
    scheduledDate: Date;
    completedDate: Date;
    mileageAtService: number;
    cost: number;
    serviceProvider: string;
    serviceLocation: string;
    description: string;
    workPerformed: string;
    notes: string;
    performedBy: string;
    partsReplaced: {
        name: string;
        partNumber: string;
        quantity: number;
        cost: number;
    }[];
    fluidsChanged: {
        type: string;
        brand: string;
        quantity: number;
        cost: number;
    }[];
    nextServiceDue: Date;
    nextServiceMileage: number;
    attachments: string[];
    vehicle: Vehicle;
}
