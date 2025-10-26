import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Exam } from './exam.entity';
import { ClassSection } from '../../academics/entities/class-section.entity';
export declare class ExamSchedule extends TenantBaseEntity {
    examId: string;
    sectionId: string;
    examDate: Date;
    startTime: string;
    endTime: string;
    venue: string;
    invigilator: string;
    additionalInstructions: string[];
    isActive: boolean;
    exam: Exam;
    section: ClassSection;
}
