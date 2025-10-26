import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { User } from '../../auth/entities/user.entity';
import { Class } from '../../academics/entities/class.entity';
import { StudentStatus } from '../enums/student-status.enum';
import { BloodGroup } from '../enums/blood-group.enum';
import { StudentGuardian } from './student-guardian.entity';
import { StudentDocument } from './student-document.entity';
export declare class Student extends TenantBaseEntity {
    userId: string;
    admissionNumber: string;
    admissionDate: Date;
    rollNumber: string;
    status: StudentStatus;
    currentClassId: string;
    currentSectionId: string;
    previousSchool: string;
    dateOfBirth: Date;
    placeOfBirth: string;
    bloodGroup: BloodGroup;
    nationality: string;
    religion: string;
    caste: string;
    motherTongue: string;
    medicalInfo: {
        allergies?: string[];
        medications?: string[];
        medicalConditions?: string[];
        doctorName?: string;
        doctorPhone?: string;
        insuranceNumber?: string;
    };
    academicHistory: {
        previousGrades?: Record<string, string>;
        achievements?: string[];
        disciplinaryActions?: string[];
    };
    extracurricularActivities: {
        sports?: string[];
        clubs?: string[];
        competitions?: string[];
    };
    isTransportRequired: boolean;
    isHostelRequired: boolean;
    isMealRequired: boolean;
    specialNeeds: {
        learningDisabilities?: string[];
        physicalDisabilities?: string[];
        accommodations?: string[];
    };
    user: User;
    currentClass: Class;
    guardians: StudentGuardian[];
    documents: StudentDocument[];
}
