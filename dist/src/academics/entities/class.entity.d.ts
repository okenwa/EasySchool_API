import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { AcademicYear } from './academic-year.entity';
import { Student } from '../../sis/entities/student.entity';
import { ClassSection } from './class-section.entity';
import { Subject } from './subject.entity';
export declare class Class extends TenantBaseEntity {
    academicYearId: string;
    name: string;
    shortName: string;
    description: string;
    maxStudents: number;
    fees: number;
    gradeLevel: {
        level: number;
        category: string;
    };
    requirements: {
        minimumAge?: number;
        prerequisites?: string[];
        documents?: string[];
    };
    isActive: boolean;
    settings: {
        attendanceRequired?: boolean;
        homeworkWeight?: number;
        examWeight?: number;
        projectWeight?: number;
    };
    academicYear: AcademicYear;
    students: Student[];
    sections: ClassSection[];
    subjects: Subject[];
}
