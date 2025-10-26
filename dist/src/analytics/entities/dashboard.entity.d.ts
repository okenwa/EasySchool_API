import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { DashboardWidget } from './dashboard-widget.entity';
export declare class Dashboard extends TenantBaseEntity {
    name: string;
    description: string;
    userId: string;
    isDefault: boolean;
    isActive: boolean;
    layout: {
        columns: number;
        rows: number;
        gap: number;
    };
    settings: {
        refreshInterval: number;
        autoRefresh: boolean;
        theme: string;
        timeRange: string;
    };
    permissions: {
        view: string[];
        edit: string[];
        share: string[];
    };
    filters: {
        academicYear?: string;
        dateRange?: {
            start: Date;
            end: Date;
        };
        departments?: string[];
        classes?: string[];
    };
    metadata: {
        views: number;
        lastViewed: Date;
        sharedWith: string[];
    };
    widgets: DashboardWidget[];
}
