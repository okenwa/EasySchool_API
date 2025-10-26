import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { VehicleRoute } from './vehicle-route.entity';
import { VehicleMaintenance } from './vehicle-maintenance.entity';
import { VehicleStatus } from '../enums/vehicle-status.enum';
import { VehicleType } from '../enums/vehicle-type.enum';
export declare class Vehicle extends TenantBaseEntity {
    registrationNumber: string;
    make: string;
    model: string;
    year: number;
    type: VehicleType;
    capacity: number;
    color: string;
    engineNumber: string;
    chassisNumber: string;
    purchaseDate: Date;
    purchasePrice: number;
    status: VehicleStatus;
    insuranceNumber: string;
    insuranceExpiry: Date;
    permitNumber: string;
    permitExpiry: Date;
    fitnessExpiry: Date;
    features: string[];
    safetyEquipment: {
        name: string;
        quantity: number;
        expiryDate?: Date;
        lastChecked?: Date;
    }[];
    mileage: number;
    fuelCapacity: number;
    driver: {
        id: string;
        name: string;
        licenseNumber: string;
        contactNumber: string;
    };
    conductor: {
        id: string;
        name: string;
        contactNumber: string;
    };
    images: string[];
    notes: string;
    routes: VehicleRoute[];
    maintenanceRecords: VehicleMaintenance[];
}
