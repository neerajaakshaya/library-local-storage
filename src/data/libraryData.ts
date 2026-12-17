import { Book, LibraryPreferences, LoanRecord } from '../types/library';

export const STUDENT_PROFILE = {
  name: 'Priya Reddy',
  id: 'IITM-2024-CS108',
  program: 'B.Tech Computer Science (Semester 5)',
  institution: 'Indian Institute of Technology Madras',
  booksReadSemester: 14,
  languagesReadSemester: 4,
  maxBorrowSlots: 6,
  avatar:
    'https://lh3.googleusercontent.com/aida/ALJJyrCBws0gQEDb7-ylw1Z-rlUOhrscT5hivhoYzIDOrOnEpuxrXHSChcf9pnPBgzB7O_4eoJQQDRJYypwJfzJYSdbSsngbNoBVChbr0flb6J6Ijq-UheQ4CcZFtfAUY15ZlCTkyGwUMBHyV-C3Xtt8y1vBlsosf6klWsgPyesuGYyH1oLbZqf210T2bxg6PopHAl9PjCTRJOCm-tqZd071Msom5x-LCLMI0zhVYG6sTyfe-8cWX7rx5w',
};

export const CAMPUS_BRANCHES = [
  'Central Library — IIT Madras',
  'Vikram Sarabhai Library — IIM Ahmedabad',
  'JRD Tata Memorial Library — IISc Bengaluru',
  'Central Library — NIT Surathkal',
];

export const BOOKS: Book[] = [
  {
    id: 'bk-godan',
    title: 'Godan',
    author: 'Munshi Premchand',
    language: 'Hindi',
    category: 'Classic Literature',
    publisher: 'Rajkamal Prakashan',
    isbn: '978-8126700585',
    totalCopies: 4,
    baseCheckedOut: 0,
    year: 2023,
    popularity: 96,
    shelfLocation: 'Floor 2 · Hindi Classics · Rack H-14',
    synopsis:
      'Premchand’s landmark Hindi novel portraying rural life in pre-independence India through the struggles and quiet dignity of Hori, a poor peasant farmer.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrA1ZtywcIiPA-i20k3f9DocW_q0IVDYa-oDnVsK5qCGt00A-2Agw3PSffFO6oIwfkrP7tLAps-_2z7L7c5mOuoePnrlfmtjVA6QWVKC3OYSZJjxzfUXNZOSWXsQJUXLgQfLNspxK-QZpq1Uga2QmVz5qlosAGVzE_LOh_faGGXO3iiwrTqUcZY8TkWJDTty0QnxjmQMBXqW3a1h9QMkwh3Xn7L-XwCsE3--V7B74bVJqYea7cY',
  },
  {
    id: 'bk-malgudi',
    title: 'Malgudi Days',
    author: 'R. K. Narayan',
    language: 'English',
    category: 'Indian Fiction',
    publisher: 'Indian Thought Publications',
    isbn: '978-8185986173',
    totalCopies: 2,
    baseCheckedOut: 0,
    year: 2022,
    popularity: 98,
    shelfLocation: 'Floor 1 · Indian Fiction · Rack E-08',
    synopsis:
      'A celebrated collection of interconnected short stories set in the fictional South Indian town of Malgudi, blending gentle humor with human warmth.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrAI0jABgR8unop0RkVijBGkwhEnktYMwYNFFpE0EJETnpdk2ZDq3KrLZ1exxcCc1dyvFyVCCVqtrMOBQu0dskofcHwvMKFyyg0JRyL8cSl5gmOACrAmQPZHTiV8iHTej0wL1sUkzrcJi79VwT_dumAHeYQ5zTz3yyDYP8XrLn06j_pcK6DgEsRE0h6bhPvzvzGmxUfuJO63qkNZWGRo5b1zhwVK9xmK45RRZbFaEirVHYblotaGKnzr',
  },
  {
    id: 'bk-ponniyin',
    title: 'Ponniyin Selvan',
    author: 'Kalki Krishnamurthy',
    language: 'Tamil',
    category: 'Historical Fiction',
    publisher: 'Vanathi Pathippagam',
    isbn: '978-8184461237',
    totalCopies: 1,
    baseCheckedOut: 1,
    year: 2024,
    popularity: 99,
    shelfLocation: 'Floor 2 · Tamil Literature · Rack T-03',
    synopsis:
      'Kalki’s sweeping Chola-era historical epic following Vandiyathevan across tenth-century Tamilakam amidst royal intrigue, loyalty, and maritime ambition.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrCvLZVU-FrlUTbCtAdI4cfzY4pImqnawx9qASm780iUkJeZ22u9RIN1mVfoSPc-Wf9pk1V4_4j3eFZXMe5ugG66tzolNOAurUnOEffMvqX6jQixTM2MNufBEfITSqpHLGuPMRDmUcoZ4yIxePtmoiQFKeDw_kk5N-GFMt1BpolWGXtfu8B6K0HAa1isO3nEHXgaIBZr2995AxdQdu0Bgtg3OEnuu9AjRlMIOS_Eu-4UxzPM9kYxFrbWqA',
  },
  {
    id: 'bk-veyipadagalu',
    title: 'Veyipadagalu',
    author: 'Viswanatha Satyanarayana',
    language: 'Telugu',
    category: 'Classic Literature',
    publisher: 'Vishalandhra Publishing',
    isbn: '978-8170981145',
    totalCopies: 3,
    baseCheckedOut: 0,
    year: 2021,
    popularity: 88,
    shelfLocation: 'Floor 2 · Telugu Classics · Rack TL-11',
    synopsis:
      'A Jnanpith-winning Telugu classic chronicling generational transformation, cultural heritage, and philosophical reflection in an Andhra village.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrDjmQcAbt3TfwyCqBfz8mRvr_oxFdd6V4eGrJgHF7p-sP4qnR67LGOuJM68E68hMhj3ISXy8gqNonaEVzPbDlo6sEXvalh3Ox3WuTGP-e2G6e8n9INxtNUu3UP3lgoqEAsYfIH6NkzyZUOwhy5-HJ6p8WA2yJ5aBY2tlPDyQBlZjTrY2ewzxTcaXQeIzUhIRJPHQEJpHM6mhI_ayLMoxUajJO_X1zh7FQKNghriqxbk0VF9rEWbRDOCAHEH9NY',
  },
  {
    id: 'bk-algorithms',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    language: 'English',
    category: 'Computer Science',
    publisher: 'Prentice Hall India',
    isbn: '978-8120340077',
    totalCopies: 1,
    baseCheckedOut: 1,
    year: 2025,
    popularity: 95,
    shelfLocation: 'Floor 3 · Computer Science · Rack CS-02',
    synopsis:
      'Comprehensive academic reference covering data structures, graph algorithms, dynamic programming, amortized analysis, and NP-completeness.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrAu6JUUj1w5vMBC9vt7uGVg-SBty8-i0bvWc9w3JPJX-9ZgKOMZNPiXMc4wzO3tieACAzbLhl5895iIscs6qhkt3C5Y1FJInIt58cAxcB2qTQQ_QJBQKDvsOCVn4nPjcIHw6spLWIAqeraNymswvCn0a5nk5KFxA9vi9tATmnM98SFc4rs_1rqBjh_F5_iBvclY5fXNF6aGTZwAavwAjIxQvcIMvL_JZPgzuPM-lso4Up7_fZAl-WykH_FG',
  },
  {
    id: 'bk-economics',
    title: 'An Uncertain Glory',
    author: 'Jean Drèze & Amartya Sen',
    language: 'English',
    category: 'Economics & Policy',
    publisher: 'Penguin Random House India',
    isbn: '978-0670086740',
    totalCopies: 5,
    baseCheckedOut: 0,
    year: 2024,
    popularity: 91,
    shelfLocation: 'Floor 3 · Economics & Policy · Rack EC-19',
    synopsis:
      'An empirical examination of India’s economic growth alongside public health, education, gender equity, and democratic accountability.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrCe602dsmMdiy-ECYalBiXmd8aKaC2SaQPgL4VOLzskH_M_s455ZLbYYV8LNCangEsPrSw4gAPiZNI5QmIApQngQk5AqXAxKiuPpGTkluO4tX2bz28yr-eXTYP5RYRrTMcS6FtwRvvUtpy1RHal4Nufingqa30GWvnCNTCHLXTC1cx4fq5gwTaHTR2NvFDui7pic-qJKboZkJQW25syFLLRNjOqmZi3Esl-dWgk3s_9Ev3civLqNMgyEoc',
  },
  {
    id: 'bk-wings',
    title: 'Wings of Fire',
    author: 'A. P. J. Abdul Kalam',
    language: 'English',
    category: 'Biography & STEM',
    publisher: 'Universities Press India',
    isbn: '978-8173711466',
    totalCopies: 1,
    baseCheckedOut: 1,
    year: 2023,
    popularity: 97,
    shelfLocation: 'Floor 1 · Biography & STEM · Rack B-05',
    synopsis:
      'The autobiography of Dr. A. P. J. Abdul Kalam, tracing his journey from Rameswaram to leading India’s satellite launch and missile programmes.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrDSnYIoIWcAU0WaTZwmZZ67GH9FzbVli8CXvHlelP59cfNNQKTCDIHiAw99KueozFVchMAgnC9oWNs83YQjSZGMHefpZulwVJxu7CpreNM5bvOD_hD-oYLVQz4xpiTZY8Hs1QkIk0bbdSF6kWNoLIERGYLnIDn57eVyr3rZIMoUunWgdGrzahYHvqPlehi3WI9tjpki6nB_P1YnHxPA9kG7PCUBWPmxZ8992F2aYiZbzJ86NX25vqWfwdWECg64',
  },
  {
    id: 'bk-tomb',
    title: 'Tomb of Sand',
    author: 'Geetanjali Shree',
    language: 'Hindi',
    category: 'Contemporary Fiction',
    publisher: 'Rajkamal Prakashan',
    isbn: '978-8126730414',
    totalCopies: 2,
    baseCheckedOut: 0,
    year: 2026,
    popularity: 94,
    shelfLocation: 'Floor 2 · Contemporary Hindi · Rack H-22',
    synopsis:
      'International Booker Prize-winning novel (Ret Samadhi) exploring memory, partition, family, and unexpected renewal in northern India.',
    cover:
      'https://lh3.googleusercontent.com/aida/ALJJyrC9VL8cs26FYyX8k_rg5tBtNDWKDYCtrwT7eSAP0EDnB8x6X2XzzOefhxALY_AJLl8ECv7NX7fKHpfQJPBMmFzmrN0qFt4fgxS14D7-sWSPvnwTqqpzgjWuGlhvMOavavjJzW2AXyQVjx5eSDRhiZEfvf3CIAWxtEfTPWrLRxo6AbjZLiECe5dl7DdsbIjaRHGsYIC26thjYQok5zkyy2DyQUqxFwJ4tT96_4NE7D1xNQlg5HCxB1VXneihC5g',
  },
];

export const VALID_BOOK_IDS = new Set(BOOKS.map((b) => b.id));

export const DEFAULT_WISHLIST = ['bk-godan', 'bk-ponniyin', 'bk-algorithms', 'bk-tomb'];
export const DEFAULT_RECENT = ['bk-malgudi', 'bk-veyipadagalu', 'bk-economics', 'bk-godan'];
export const DEFAULT_HISTORY = ['Premchand', 'Algorithms', 'Telugu'];

export const DEFAULT_PREFS: LibraryPreferences = {
  preferredLanguage: 'All',
  defaultSort: 'newest',
  campusBranch: 'Central Library — IIT Madras',
};

export const DEFAULT_LOANS: LoanRecord[] = [
  {
    id: 'loan-1',
    bookId: 'bk-algorithms',
    title: 'Introduction to Algorithms',
    author: 'Thomas H. Cormen',
    language: 'English',
    issueDate: '02-12-2026',
    dueDate: '16-12-2026',
    status: 'Overdue',
    fine: 20,
    renewals: 0,
    dueNote: '1 day overdue • ₹20 fine',
  },
  {
    id: 'loan-2',
    bookId: 'bk-ponniyin',
    title: 'Ponniyin Selvan',
    author: 'Kalki Krishnamurthy',
    language: 'Tamil',
    issueDate: '08-12-2026',
    dueDate: '22-12-2026',
    status: 'Due Soon',
    fine: 0,
    renewals: 0,
    dueNote: 'Due in 5 days • Tamil',
  },
  {
    id: 'loan-3',
    bookId: 'bk-wings',
    title: 'Wings of Fire',
    author: 'A. P. J. Abdul Kalam',
    language: 'English',
    issueDate: '14-12-2026',
    dueDate: '28-12-2026',
    status: 'Borrowed',
    fine: 0,
    renewals: 0,
    dueNote: 'Due in 11 days • English',
  },
  {
    id: 'loan-4',
    bookId: 'bk-godan',
    title: 'Godan',
    author: 'Munshi Premchand',
    language: 'Hindi',
    issueDate: '10-11-2026',
    dueDate: '24-11-2026',
    status: 'Returned',
    fine: 0,
    renewals: 0,
  },
  {
    id: 'loan-5',
    bookId: 'bk-veyipadagalu',
    title: 'Veyipadagalu',
    author: 'Viswanatha Satyanarayana',
    language: 'Telugu',
    issueDate: '18-10-2026',
    dueDate: '01-11-2026',
    status: 'Returned',
    fine: 0,
    renewals: 0,
  },
  {
    id: 'loan-6',
    bookId: 'bk-economics',
    title: 'An Uncertain Glory',
    author: 'Jean Drèze & Amartya Sen',
    language: 'English',
    issueDate: '04-09-2026',
    dueDate: '18-09-2026',
    status: 'Returned',
    fine: 0,
    renewals: 0,
  },
];

export const CATEGORIES = [
  'Classic Literature',
  'Indian Fiction',
  'Historical Fiction',
  'Contemporary Fiction',
  'Computer Science',
  'Economics & Policy',
  'Biography & STEM',
];

export function safeReadStorage<T>(
  storage: Storage,
  key: string,
  validator: (val: unknown) => val is T,
  fallback: T
): T {
  try {
    const raw = storage.getItem(key);
    if (!raw) return fallback;
    const parsed: unknown = JSON.parse(raw);
    return validator(parsed) ? parsed : fallback;
  } catch {
    return fallback;
  }
}

export function safeWriteStorage(storage: Storage, key: string, value: unknown): void {
  try {
    storage.setItem(key, JSON.stringify(value));
  } catch {
    // Ignore storage quota or private mode errors
  }
}

export function formatDDMMYYYY(date: Date): string {
  const dd = String(date.getDate()).padStart(2, '0');
  const mm = String(date.getMonth() + 1).padStart(2, '0');
  const yyyy = date.getFullYear();
  return `${dd}-${mm}-${yyyy}`;
}

export function addDaysToDDMMYYYY(dateStr: string, days: number): string {
  const parts = dateStr.split('-').map(Number);
  if (parts.length !== 3 || parts.some(Number.isNaN)) {
    return dateStr;
  }
  const [dd, mm, yyyy] = parts;
  const dt = new Date(yyyy, mm - 1, dd);
  dt.setDate(dt.getDate() + days);
  return formatDDMMYYYY(dt);
}
