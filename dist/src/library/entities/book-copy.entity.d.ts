import { TenantBaseEntity } from '../../common/entities/tenant-base.entity';
import { Book } from './book.entity';
import { BookLoan } from './book-loan.entity';
import { BookStatus } from '../enums/book-status.enum';
export declare class BookCopy extends TenantBaseEntity {
    bookId: string;
    barcode: string;
    callNumber: string;
    status: BookStatus;
    acquisitionDate: Date;
    cost: number;
    location: string;
    shelf: string;
    notes: string;
    isReference: boolean;
    condition: {
        physical: string;
        binding: string;
        pages: string;
        notes?: string;
    };
    maintenanceHistory: {
        date: Date;
        type: string;
        description: string;
        performedBy: string;
    }[];
    book: Book;
    loans: BookLoan[];
}
