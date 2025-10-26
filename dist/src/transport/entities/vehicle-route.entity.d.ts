import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Vehicle } from './vehicle.entity';
import { Route } from './route.entity';
export declare class VehicleRoute extends TenantBaseEntity {
    vehicleId: string;
    routeId: string;
    assignedDate: Date;
    unassignedDate: Date;
    isActive: boolean;
    assignedBy: string;
    unassignedBy: string;
    reason: string;
    notes: string;
    vehicle: Vehicle;
    route: Route;
}
