export declare class CreateTenantDto {
    name: string;
    subdomain: string;
    domain: string;
    contactEmail: string;
    contactPhone?: string;
    logo?: string;
    favicon?: string;
    branding?: {
        primaryColor?: string;
        secondaryColor?: string;
        fontFamily?: string;
        customCss?: string;
    };
    settings?: {
        timezone?: string;
        dateFormat?: string;
        currency?: string;
        language?: string;
        features?: string[];
    };
    isTrialActive?: boolean;
    trialEndsAt?: Date;
}
