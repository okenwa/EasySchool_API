import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Announcement } from './announcement.entity';
import { User } from '../../auth/entities/user.entity';
import { RecipientStatus } from '../enums/recipient-status.enum';
export declare class AnnouncementRecipient extends TenantBaseEntity {
    announcementId: string;
    userId: string;
    status: RecipientStatus;
    sentAt: Date;
    deliveredAt: Date;
    readAt: Date;
    acknowledgedAt: Date;
    deliveryChannel: string;
    deliveryStatus: string;
    errorMessage: string;
    metadata: {
        deviceType?: string;
        platform?: string;
        location?: string;
    };
    announcement: Announcement;
    user: User;
}
