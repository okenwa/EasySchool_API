import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { AnnouncementRecipient } from './announcement-recipient.entity';
import { AnnouncementStatus } from '../enums/announcement-status.enum';
import { AnnouncementType } from '../enums/announcement-type.enum';
import { Priority } from '../enums/priority.enum';
export declare class Announcement extends TenantBaseEntity {
    title: string;
    content: string;
    type: AnnouncementType;
    priority: Priority;
    status: AnnouncementStatus;
    scheduledAt: Date;
    publishedAt: Date;
    expiresAt: Date;
    authorId: string;
    authorName: string;
    authorRole: string;
    isPinned: boolean;
    allowComments: boolean;
    requireAcknowledgment: boolean;
    attachments: {
        name: string;
        url: string;
        type: string;
        size: number;
    }[];
    targetAudience: {
        roles?: string[];
        departments?: string[];
        grades?: string[];
        classes?: string[];
        individuals?: string[];
    };
    channels: string[];
    tags: string[];
    metadata: {
        viewCount: number;
        likeCount: number;
        shareCount: number;
        commentCount: number;
    };
    notes: string;
    recipients: AnnouncementRecipient[];
}
