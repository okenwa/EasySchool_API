import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { ReportType } from '../enums/report-type.enum';
import { ReportStatus } from '../enums/report-status.enum';
export declare class Report extends TenantBaseEntity {
    name: string;
    description: string;
    type: ReportType;
    status: ReportStatus;
    createdById: string;
    createdByName: string;
    configuration: {
        dataSource: string;
        query: string;
        filters: Record<string, any>;
        parameters: Record<string, any>;
        format: string;
        template: string;
    };
    schedule: {
        enabled: boolean;
        frequency: string;
        time: string;
        days: string[];
        recipients: string[];
    };
    output: {
        format: string;
        location: string;
        filename: string;
        size: number;
        generatedAt: Date;
    };
    permissions: {
        view: string[];
        edit: string[];
        delete: string[];
        share: string[];
    };
    metadata: {
        version: number;
        lastRun: Date;
        runCount: number;
        averageRunTime: number;
        errorCount: number;
        lastError?: string;
    };
    notes: string;
}
