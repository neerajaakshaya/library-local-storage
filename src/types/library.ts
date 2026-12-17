export type PageId = 'dashboard' | 'explore' | 'wishlist' | 'history' | 'settings';

export type BookLanguage = 'English' | 'Hindi' | 'Telugu' | 'Tamil';

export type SortOption = 'newest' | 'popularity' | 'alphabetical';

export type AvailabilityFilter = 'All' | 'Available' | 'Checked Out';

export type LoanStatus = 'Overdue' | 'Due Soon' | 'Borrowed' | 'Returned';

export interface Book {
  id: string;
  title: string;
  author: string;
  language: BookLanguage;
  category: string;
  publisher: string;
  isbn: string;
  totalCopies: number;
  baseCheckedOut: number;
  year: number;
  popularity: number;
  shelfLocation: string;
  synopsis: string;
  cover: string;
}

export interface LoanRecord {
  id: string;
  bookId: string;
  title: string;
  author: string;
  language: BookLanguage;
  issueDate: string;
  dueDate: string;
  status: LoanStatus;
  fine: number;
  renewals: number;
  dueNote?: string;
}

export interface LibraryPreferences {
  preferredLanguage: 'All' | BookLanguage;
  defaultSort: SortOption;
  campusBranch: string;
}

export interface SessionFilters {
  query: string;
  language: 'All' | BookLanguage;
  category: string;
  availability: AvailabilityFilter;
  sort: SortOption;
}
