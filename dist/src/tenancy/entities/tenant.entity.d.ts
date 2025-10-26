import { BaseEntity } from '../../common/entities/base.entity';
import { School } from './school.entity';
import { Subscription } from './subscription.entity';
export declare class Tenant extends BaseEntity {
    name: string;
    subdomain: string;
    domain: string;
    contactEmail: string;
    contactPhone: string;
    logo: string;
    favicon: string;
    branding: {
        primaryColor?: string;
        secondaryColor?: string;
        fontFamily?: string;
        customCss?: string;
    };
    settings: {
        timezone?: string;
        dateFormat?: string;
        currency?: string;
        language?: string;
        features?: string[];
    };
    isActive: boolean;
    trialEndsAt: Date;
    isTrialActive: boolean;
    schools: School[];
    subscriptions: Subscription[];
}
