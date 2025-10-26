import { Repository } from 'typeorm';
import { AcademicYear } from './entities/academic-year.entity';
import { Class } from './entities/class.entity';
import { ClassSection } from './entities/class-section.entity';
import { Subject } from './entities/subject.entity';
import { CreateAcademicYearDto } from './dto/create-academic-year.dto';
import { UpdateAcademicYearDto } from './dto/update-academic-year.dto';
import { CreateClassDto } from './dto/create-class.dto';
import { UpdateClassDto } from './dto/update-class.dto';
import { CreateClassSectionDto } from './dto/create-class-section.dto';
import { UpdateClassSectionDto } from './dto/update-class-section.dto';
import { CreateSubjectDto } from './dto/create-subject.dto';
import { UpdateSubjectDto } from './dto/update-subject.dto';
export declare class AcademicsService {
    private academicYearRepository;
    private classRepository;
    private classSectionRepository;
    private subjectRepository;
    constructor(academicYearRepository: Repository<AcademicYear>, classRepository: Repository<Class>, classSectionRepository: Repository<ClassSection>, subjectRepository: Repository<Subject>);
    createAcademicYear(createDto: CreateAcademicYearDto): Promise<AcademicYear>;
    findAllAcademicYears(filters?: {
        tenantId?: string;
        schoolId?: string;
        isCurrent?: boolean;
        isActive?: boolean;
    }): Promise<AcademicYear[]>;
    findOneAcademicYear(id: string): Promise<AcademicYear>;
    getCurrentAcademicYear(schoolId: string): Promise<AcademicYear | null>;
    updateAcademicYear(id: string, updateDto: UpdateAcademicYearDto): Promise<AcademicYear>;
    removeAcademicYear(id: string): Promise<void>;
    setCurrentAcademicYear(id: string): Promise<AcademicYear>;
    createClass(createDto: CreateClassDto): Promise<Class>;
    findAllClasses(filters?: {
        tenantId?: string;
        schoolId?: string;
        academicYearId?: string;
        isActive?: boolean;
        search?: string;
    }): Promise<Class[]>;
    findOneClass(id: string): Promise<Class>;
    findClassesByAcademicYear(academicYearId: string): Promise<Class[]>;
    updateClass(id: string, updateDto: UpdateClassDto): Promise<Class>;
    removeClass(id: string): Promise<void>;
    toggleClassStatus(id: string, isActive: boolean): Promise<Class>;
    createClassSection(createDto: CreateClassSectionDto): Promise<ClassSection>;
    findAllClassSections(filters?: {
        tenantId?: string;
        schoolId?: string;
        classId?: string;
        isActive?: boolean;
    }): Promise<ClassSection[]>;
    findOneClassSection(id: string): Promise<ClassSection>;
    findSectionsByClass(classId: string): Promise<ClassSection[]>;
    updateClassSection(id: string, updateDto: UpdateClassSectionDto): Promise<ClassSection>;
    removeClassSection(id: string): Promise<void>;
    toggleClassSectionStatus(id: string, isActive: boolean): Promise<ClassSection>;
    createSubject(createDto: CreateSubjectDto): Promise<Subject>;
    findAllSubjects(filters?: {
        tenantId?: string;
        schoolId?: string;
        classId?: string;
        type?: string;
        category?: string;
        isActive?: boolean;
        search?: string;
    }): Promise<Subject[]>;
    findOneSubject(id: string): Promise<Subject>;
    findSubjectsByClass(classId: string): Promise<Subject[]>;
    updateSubject(id: string, updateDto: UpdateSubjectDto): Promise<Subject>;
    removeSubject(id: string): Promise<void>;
    toggleSubjectStatus(id: string, isActive: boolean): Promise<Subject>;
    getAcademicYearStatistics(academicYearId: string): Promise<{
        totalClasses: number;
        totalSections: number;
        totalSubjects: number;
        totalStudents: number;
    }>;
    getClassStatistics(classId: string): Promise<{
        totalSections: number;
        totalSubjects: number;
        totalStudents: number;
        maxStudents: number;
        availableSeats: number;
    }>;
}
