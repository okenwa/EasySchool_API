import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { CbtQuestion } from './cbt-question.entity';
export declare class CbtQuestionOption extends TenantBaseEntity {
    questionId: string;
    text: string;
    description: string;
    isCorrect: boolean;
    mediaFiles: {
        type: string;
        url: string;
        caption?: string;
    }[];
    order: number;
    question: CbtQuestion;
}
