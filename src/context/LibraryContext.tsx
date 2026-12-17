import React, { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import {
  BOOKS,
  DEFAULT_HISTORY,
  DEFAULT_LOANS,
  DEFAULT_PREFS,
  DEFAULT_RECENT,
  DEFAULT_WISHLIST,
  STUDENT_PROFILE,
  VALID_BOOK_IDS,
  addDaysToDDMMYYYY,
  formatDDMMYYYY,
  safeReadStorage,
  safeWriteStorage,
} from '../data/libraryData';
import { Book, LibraryPreferences, LoanRecord, PageId, SessionFilters } from '../types/library';

interface LibraryContextValue {
  currentPage: PageId;
  navigate: (page: PageId) => void;
  mobileNavOpen: boolean;
  setMobileNavOpen: (open: boolean) => void;
  wishlist: string[];
  toggleWishlist: (bookId: string) => void;
  removeFromWishlist: (bookId: string) => void;
  clearWishlist: () => void;
  recentlyViewed: string[];
  recordRecentlyViewed: (bookId: string) => void;
  preferences: LibraryPreferences;
  savePreferences: (prefs: LibraryPreferences) => void;
  searchHistory: string[];
  addSearchHistory: (term: string) => void;
  clearSearchHistory: () => void;
  sessionFilters: SessionFilters;
  updateSessionFilters: (filters: SessionFilters) => void;
  resetSessionFilters: () => void;
  loans: LoanRecord[];
  activeLoans: LoanRecord[];
  totalFine: number;
  getAvailableCopies: (book: Book) => number;
  borrowBook: (bookId: string) => void;
  renewLoan: (loanId: string) => void;
  returnLoan: (loanId: string) => void;
  restoreDefaults: () => void;
  selectedBookId: string | null;
  openBookDetail: (bookId: string) => void;
  closeBookDetail: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
}

const LibraryContext = createContext<LibraryContextValue | null>(null);

const isStringArray = (val: unknown): val is string[] =>
  Array.isArray(val) && val.every((item) => typeof item === 'string');

const isValidBookIdArray = (val: unknown): val is string[] =>
  isStringArray(val) && val.every((id) => VALID_BOOK_IDS.has(id));

const isValidRecentArray = (val: unknown): val is string[] =>
  isValidBookIdArray(val) && val.length > 0;

const isValidPrefs = (val: unknown): val is LibraryPreferences => {
  if (!val || typeof val !== 'object') return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.preferredLanguage === 'string' &&
    typeof obj.defaultSort === 'string' &&
    typeof obj.campusBranch === 'string'
  );
};

const isValidSessionFilters = (val: unknown): val is SessionFilters => {
  if (!val || typeof val !== 'object') return false;
  const obj = val as Record<string, unknown>;
  return (
    typeof obj.query === 'string' &&
    typeof obj.language === 'string' &&
    typeof obj.category === 'string' &&
    typeof obj.availability === 'string' &&
    typeof obj.sort === 'string'
  );
};

const isValidLoans = (val: unknown): val is LoanRecord[] =>
  Array.isArray(val) &&
  val.every(
    (item) =>
      item &&
      typeof item === 'object' &&
      typeof (item as LoanRecord).id === 'string' &&
      typeof (item as LoanRecord).bookId === 'string' &&
      typeof (item as LoanRecord).status === 'string'
  );

export function LibraryProvider({ children }: { children: React.ReactNode }) {
  const [currentPage, setCurrentPage] = useState<PageId>('dashboard');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [selectedBookId, setSelectedBookId] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  const [preferences, setPreferences] = useState<LibraryPreferences>(() =>
    safeReadStorage(window.localStorage, 'shelfspace_prefs', isValidPrefs, DEFAULT_PREFS)
  );

  const [wishlist, setWishlist] = useState<string[]>(() =>
    safeReadStorage(window.localStorage, 'shelfspace_wishlist', isValidBookIdArray, DEFAULT_WISHLIST)
  );

  const [recentlyViewed, setRecentlyViewed] = useState<string[]>(() =>
    safeReadStorage(
      window.localStorage,
      'shelfspace_recently_viewed',
      isValidRecentArray,
      DEFAULT_RECENT
    )
  );

  const [searchHistory, setSearchHistory] = useState<string[]>(() =>
    safeReadStorage(window.localStorage, 'shelfspace_search_history', isStringArray, DEFAULT_HISTORY)
  );

  const [loans, setLoans] = useState<LoanRecord[]>(() =>
    safeReadStorage(window.localStorage, 'shelfspace_loans', isValidLoans, DEFAULT_LOANS)
  );

  const [sessionFilters, setSessionFilters] = useState<SessionFilters>(() => {
    const prefs = safeReadStorage(window.localStorage, 'shelfspace_prefs', isValidPrefs, DEFAULT_PREFS);
    return safeReadStorage(window.sessionStorage, 'shelfspace_session_filters', isValidSessionFilters, {
      query: '',
      language: prefs.preferredLanguage || 'All',
      category: 'All',
      availability: 'All',
      sort: prefs.defaultSort || 'newest',
    });
  });

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2600);
  }, []);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const navigate = useCallback((page: PageId) => {
    setCurrentPage(page);
    setMobileNavOpen(false);
    safeWriteStorage(window.sessionStorage, 'shelfspace_session_nav', {
      lastPage: page,
      visitedAt: Date.now(),
    });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleWishlist = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      setWishlist((prev) => {
        const exists = prev.includes(bookId);
        const next = exists ? prev.filter((id) => id !== bookId) : [...prev, bookId];
        safeWriteStorage(window.localStorage, 'shelfspace_wishlist', next);
        showToast(
          exists
            ? `Removed "${book ? book.title : 'Book'}" from Wishlist`
            : `Added "${book ? book.title : 'Book'}" to Wishlist`
        );
        return next;
      });
    },
    [showToast]
  );

  const removeFromWishlist = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      setWishlist((prev) => {
        const next = prev.filter((id) => id !== bookId);
        safeWriteStorage(window.localStorage, 'shelfspace_wishlist', next);
        showToast(`Removed "${book ? book.title : 'Book'}"`);
        return next;
      });
    },
    [showToast]
  );

  const clearWishlist = useCallback(() => {
    setWishlist([]);
    safeWriteStorage(window.localStorage, 'shelfspace_wishlist', []);
    showToast('All bookmarked books cleared');
  }, [showToast]);

  const recordRecentlyViewed = useCallback((bookId: string) => {
    if (!VALID_BOOK_IDS.has(bookId)) return;
    setRecentlyViewed((prev) => {
      const next = [bookId, ...prev.filter((id) => id !== bookId)].slice(0, 6);
      safeWriteStorage(window.localStorage, 'shelfspace_recently_viewed', next);
      return next;
    });
  }, []);

  const openBookDetail = useCallback(
    (bookId: string) => {
      setSelectedBookId(bookId);
      recordRecentlyViewed(bookId);
    },
    [recordRecentlyViewed]
  );

  const closeBookDetail = useCallback(() => {
    setSelectedBookId(null);
  }, []);

  const savePreferences = useCallback(
    (nextPrefs: LibraryPreferences) => {
      setPreferences(nextPrefs);
      safeWriteStorage(window.localStorage, 'shelfspace_prefs', nextPrefs);
      setSessionFilters((prev) => {
        const updated: SessionFilters = {
          ...prev,
          language: nextPrefs.preferredLanguage,
          sort: nextPrefs.defaultSort,
        };
        safeWriteStorage(window.sessionStorage, 'shelfspace_session_filters', updated);
        return updated;
      });
      showToast('Preferences saved to browser storage');
    },
    [showToast]
  );

  const addSearchHistory = useCallback((term: string) => {
    const trimmed = term.trim();
    if (trimmed.length < 3) return;
    setSearchHistory((prev) => {
      if (prev[0] === trimmed) return prev;
      const next = [trimmed, ...prev.filter((t) => t !== trimmed)].slice(0, 8);
      safeWriteStorage(window.localStorage, 'shelfspace_search_history', next);
      return next;
    });
  }, []);

  const clearSearchHistory = useCallback(() => {
    setSearchHistory([]);
    safeWriteStorage(window.localStorage, 'shelfspace_search_history', []);
    showToast('Search history cleared');
  }, [showToast]);

  const updateSessionFilters = useCallback((nextFilters: SessionFilters) => {
    setSessionFilters(nextFilters);
    safeWriteStorage(window.sessionStorage, 'shelfspace_session_filters', nextFilters);
  }, []);

  const resetSessionFilters = useCallback(() => {
    const fresh: SessionFilters = {
      query: '',
      language: 'All',
      category: 'All',
      availability: 'All',
      sort: 'newest',
    };
    setSessionFilters(fresh);
    try {
      window.sessionStorage.removeItem('shelfspace_session_filters');
    } catch {
      // ignore
    }
    showToast('Filters reset');
  }, [showToast]);

  const activeLoans = useMemo(
    () => loans.filter((loan) => loan.status !== 'Returned'),
    [loans]
  );

  const totalFine = useMemo(
    () => loans.reduce((sum, loan) => sum + (loan.status === 'Returned' ? 0 : loan.fine), 0),
    [loans]
  );

  const getAvailableCopies = useCallback(
    (book: Book) => {
      const defaultActiveCount = DEFAULT_LOANS.filter(
        (l) => l.bookId === book.id && l.status !== 'Returned'
      ).length;
      const currentActiveCount = loans.filter(
        (l) => l.bookId === book.id && l.status !== 'Returned'
      ).length;
      const delta = currentActiveCount - defaultActiveCount;
      const initialAvailable = Math.max(0, book.totalCopies - book.baseCheckedOut);
      return Math.max(0, initialAvailable - delta);
    },
    [loans]
  );

  const borrowBook = useCallback(
    (bookId: string) => {
      const book = BOOKS.find((b) => b.id === bookId);
      if (!book) return;

      if (activeLoans.length >= STUDENT_PROFILE.maxBorrowSlots) {
        showToast(`Maximum borrow limit (${STUDENT_PROFILE.maxBorrowSlots} books) reached`);
        return;
      }

      if (activeLoans.some((l) => l.bookId === bookId)) {
        showToast(`"${book.title}" is already in your active loans`);
        return;
      }

      if (getAvailableCopies(book) <= 0) {
        showToast(`No copies of "${book.title}" currently on shelf`);
        return;
      }

      const today = new Date(2026, 11, 17);
      const issueDate = formatDDMMYYYY(today);
      const dueDate = addDaysToDDMMYYYY(issueDate, 14);
      const newLoan: LoanRecord = {
        id: `loan-${Date.now()}`,
        bookId: book.id,
        title: book.title,
        author: book.author,
        language: book.language,
        issueDate,
        dueDate,
        status: 'Borrowed',
        fine: 0,
        renewals: 0,
        dueNote: `Due in 14 days • ${book.language}`,
      };

      setLoans((prev) => {
        const next = [newLoan, ...prev];
        safeWriteStorage(window.localStorage, 'shelfspace_loans', next);
        return next;
      });
      showToast(`Borrowed "${book.title}" (due ${dueDate})`);
    },
    [activeLoans, getAvailableCopies, showToast]
  );

  const renewLoan = useCallback(
    (loanId: string) => {
      setLoans((prev) => {
        const target = prev.find((l) => l.id === loanId);
        if (!target || target.status === 'Returned') return prev;
        const newDue = addDaysToDDMMYYYY(target.dueDate, 14);
        const next = prev.map((l) =>
          l.id === loanId
            ? {
                ...l,
                dueDate: newDue,
                status: 'Borrowed' as const,
                fine: 0,
                renewals: l.renewals + 1,
                dueNote: `Renewed until ${newDue} • ${l.language}`,
              }
            : l
        );
        safeWriteStorage(window.localStorage, 'shelfspace_loans', next);
        showToast(`Renewed "${target.title}" until ${newDue}`);
        return next;
      });
    },
    [showToast]
  );

  const returnLoan = useCallback(
    (loanId: string) => {
      setLoans((prev) => {
        const target = prev.find((l) => l.id === loanId);
        if (!target || target.status === 'Returned') return prev;
        const next = prev.map((l) =>
          l.id === loanId
            ? {
                ...l,
                status: 'Returned' as const,
                fine: 0,
                dueNote: undefined,
              }
            : l
        );
        safeWriteStorage(window.localStorage, 'shelfspace_loans', next);
        showToast(`Returned "${target.title}" to library`);
        return next;
      });
    },
    [showToast]
  );

  const restoreDefaults = useCallback(() => {
    setPreferences(DEFAULT_PREFS);
    setSearchHistory(DEFAULT_HISTORY);
    setWishlist(DEFAULT_WISHLIST);
    setRecentlyViewed(DEFAULT_RECENT);
    setLoans(DEFAULT_LOANS);
    const freshFilters: SessionFilters = {
      query: '',
      language: 'All',
      category: 'All',
      availability: 'All',
      sort: 'newest',
    };
    setSessionFilters(freshFilters);
    safeWriteStorage(window.localStorage, 'shelfspace_prefs', DEFAULT_PREFS);
    safeWriteStorage(window.localStorage, 'shelfspace_search_history', DEFAULT_HISTORY);
    safeWriteStorage(window.localStorage, 'shelfspace_wishlist', DEFAULT_WISHLIST);
    safeWriteStorage(window.localStorage, 'shelfspace_recently_viewed', DEFAULT_RECENT);
    safeWriteStorage(window.localStorage, 'shelfspace_loans', DEFAULT_LOANS);
    try {
      window.sessionStorage.removeItem('shelfspace_session_filters');
    } catch {
      // ignore
    }
    showToast('Default library preferences restored');
  }, [showToast]);

  const value: LibraryContextValue = {
    currentPage,
    navigate,
    mobileNavOpen,
    setMobileNavOpen,
    wishlist,
    toggleWishlist,
    removeFromWishlist,
    clearWishlist,
    recentlyViewed,
    recordRecentlyViewed,
    preferences,
    savePreferences,
    searchHistory,
    addSearchHistory,
    clearSearchHistory,
    sessionFilters,
    updateSessionFilters,
    resetSessionFilters,
    loans,
    activeLoans,
    totalFine,
    getAvailableCopies,
    borrowBook,
    renewLoan,
    returnLoan,
    restoreDefaults,
    selectedBookId,
    openBookDetail,
    closeBookDetail,
    toastMessage,
    showToast,
  };

  return <LibraryContext.Provider value={value}>{children}</LibraryContext.Provider>;
}

export function useLibrary(): LibraryContextValue {
  const ctx = useContext(LibraryContext);
  if (!ctx) {
    throw new Error('useLibrary must be used within LibraryProvider');
  }
  return ctx;
}
