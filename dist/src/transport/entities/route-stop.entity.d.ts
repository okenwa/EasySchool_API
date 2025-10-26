import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Route } from './route.entity';
export declare class RouteStop extends TenantBaseEntity {
    routeId: string;
    name: string;
    address: string;
    latitude: number;
    longitude: number;
    sequence: number;
    arrivalTime: string;
    departureTime: string;
    isPickupPoint: boolean;
    isDropPoint: boolean;
    isSchoolStop: boolean;
    waitingTime: number;
    landmarks: string;
    contactPerson: string;
    contactNumber: string;
    facilities: string[];
    notes: string;
    route: Route;
}
