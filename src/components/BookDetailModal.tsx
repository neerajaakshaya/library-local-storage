import { useEffect } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { BOOKS } from '../data/libraryData';
import { BookCoverImage } from './BookCoverImage';

export function BookDetailModal() {
  const {
    selectedBookId,
    closeBookDetail,
    wishlist,
    toggleWishlist,
    getAvailableCopies,
    activeLoans,
    borrowBook,
    renewLoan,
    navigate,
  } = useLibrary();

  useEffect(() => {
    if (!selectedBookId) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBookDetail();
    };
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [selectedBookId, closeBookDetail]);

  if (!selectedBookId) return null;

  const book = BOOKS.find((b) => b.id === selectedBookId);
  if (!book) return null;

  const isSaved = wishlist.includes(book.id);
  const availableCopies = getAvailableCopies(book);
  const isAvailable = availableCopies > 0;
  const activeLoan = activeLoans.find((l) => l.bookId === book.id);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-gutter-md bg-light-inverse-surface/50"
      onClick={closeBookDetail}
    >
      <div
        className="w-full max-w-2xl bg-light-surface-container-lowest border border-light-outline-variant rounded-lg overflow-hidden shadow-xl flex flex-col sm:flex-row"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="sm:w-56 shrink-0 bg-light-surface-container-low p-gutter-md flex items-center justify-center">
          <div className="aspect-[3/4] w-40 sm:w-full rounded-md overflow-hidden border border-light-outline-variant">
            <BookCoverImage
              src={book.cover}
              title={book.title}
              author={book.author}
              language={book.language}
            />
          </div>
        </div>

        <div className="flex-1 p-gutter-lg flex flex-col justify-between gap-gutter-md">
          <div className="flex flex-col gap-gutter-sm">
            <div className="flex items-start justify-between gap-gutter-sm">
              <div className="flex flex-wrap items-center gap-gutter-sm text-label-sm font-label">
                <span className="text-light-primary">{book.language}</span>
                <span className="text-light-on-surface-variant" aria-hidden="true">
                  ·
                </span>
                <span className="text-light-on-surface-variant">{book.category}</span>
                <span className="text-light-on-surface-variant" aria-hidden="true">
                  ·
                </span>
                <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                  {book.year}
                </span>
              </div>
              <button
                type="button"
                onClick={closeBookDetail}
                aria-label="Close book details"
                className="p-1 rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
              >
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  close
                </span>
              </button>
            </div>

            <h2
              id="book-modal-title"
              className="font-headline text-headline-md text-light-on-surface text-balance"
            >
              {book.title}
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant">{book.author}</p>

            <p className="font-body text-body-md text-light-on-surface pt-gutter-xs">
              {book.synopsis}
            </p>

            <dl className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant text-body-sm">
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">Publisher</dt>
                <dd className="font-body text-body-sm text-light-on-surface">{book.publisher}</dd>
              </div>
              <div>
                <dt className="font-label text-label-sm text-light-on-surface-variant">ISBN</dt>
                <dd className="font-mono text-mono-sm text-light-on-surface tabular-nums">
                  {book.isbn}
                </dd>
              </div>
              <div className="sm:col-span-2">
                <dt className="font-label text-label-sm text-light-on-surface-variant">
                  Shelf Location
                </dt>
                <dd className="font-body text-body-sm text-light-on-surface">
                  {book.shelfLocation}
                </dd>
              </div>
            </dl>
          </div>

          <div className="pt-gutter-md border-t border-light-outline-variant flex flex-wrap items-center justify-between gap-gutter-sm">
            <span
              className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full ${
                isAvailable
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-warning-container text-on-warning-container'
              }`}
            >
              {isAvailable ? `Available (${availableCopies})` : 'Checked Out'}
            </span>

            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                onClick={() => toggleWishlist(book.id)}
                className={`inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded font-label text-label-md transition-colors duration-state-change cursor-pointer ${
                  isSaved
                    ? 'bg-light-secondary-container text-light-on-secondary-container'
                    : 'bg-light-surface-container-low text-light-on-surface border border-light-outline-variant hover:bg-light-surface-container'
                }`}
              >
                <span
                  className="material-symbols-outlined text-title-md"
                  style={{ fontVariationSettings: `'FILL' ${isSaved ? 1 : 0}` }}
                  aria-hidden="true"
                >
                  favorite
                </span>
                <span>{isSaved ? 'In Wishlist' : 'Add Wishlist'}</span>
              </button>

              {activeLoan ? (
                <button
                  type="button"
                  onClick={() => {
                    renewLoan(activeLoan.id);
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    autorenew
                  </span>
                  <span>Renew Loan</span>
                </button>
              ) : isAvailable ? (
                <button
                  type="button"
                  onClick={() => borrowBook(book.id)}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-md hover:bg-light-primary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                    menu_book
                  </span>
                  <span>Borrow Copy</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => {
                    closeBookDetail();
                    navigate('history');
                  }}
                  className="inline-flex items-center gap-gutter-xs px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-md hover:bg-light-surface-container cursor-pointer"
                >
                  <span>View Loan Ledger</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
