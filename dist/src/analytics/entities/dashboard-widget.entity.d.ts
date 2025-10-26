import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Dashboard } from './dashboard.entity';
import { WidgetType } from '../enums/widget-type.enum';
export declare class DashboardWidget extends TenantBaseEntity {
    dashboardId: string;
    title: string;
    description: string;
    type: WidgetType;
    configuration: {
        dataSource: string;
        query: string;
        filters: Record<string, any>;
        chartOptions: Record<string, any>;
        displayOptions: Record<string, any>;
    };
    position: {
        x: number;
        y: number;
        width: number;
        height: number;
    };
    order: number;
    isVisible: boolean;
    isCollapsible: boolean;
    isResizable: boolean;
    isDraggable: boolean;
    refreshSettings: {
        autoRefresh: boolean;
        interval: number;
        lastRefresh: Date;
    };
    permissions: {
        view: string[];
        edit: string[];
        delete: string[];
    };
    metadata: {
        dataPoints: number;
        lastUpdated: Date;
        errorCount: number;
        lastError?: string;
    };
    dashboard: Dashboard;
}
