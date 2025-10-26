import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { VehicleRoute } from './vehicle-route.entity';
import { RouteStop } from './route-stop.entity';
import { RouteStatus } from '../enums/route-status.enum';
export declare class Route extends TenantBaseEntity {
    name: string;
    code: string;
    description: string;
    status: RouteStatus;
    distance: number;
    estimatedDuration: number;
    monthlyFee: number;
    schedule: {
        startTime: string;
        endTime: string;
        frequency: number;
        days: string[];
    };
    pickupPoints: {
        name: string;
        address: string;
        coordinates: {
            latitude: number;
            longitude: number;
        };
        time: string;
    }[];
    dropPoints: {
        name: string;
        address: string;
        coordinates: {
            latitude: number;
            longitude: number;
        };
        time: string;
    }[];
    maxCapacity: number;
    currentRidership: number;
    restrictions: {
        gradeLevels?: string[];
        areas?: string[];
        specialRequirements?: string[];
    };
    emergencyContacts: {
        name: string;
        role: string;
        contactNumber: string;
    }[];
    safetyMeasures: string[];
    notes: string;
    vehicleRoutes: VehicleRoute[];
    stops: RouteStop[];
}
