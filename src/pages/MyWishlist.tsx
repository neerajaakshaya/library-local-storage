import { useMemo, useState } from 'react';
import { BookCoverImage } from '../components/BookCoverImage';
import { useLibrary } from '../context/LibraryContext';
import { BOOKS } from '../data/libraryData';

export function MyWishlist() {
  const {
    navigate,
    setMobileNavOpen,
    wishlist,
    removeFromWishlist,
    getAvailableCopies,
    openBookDetail,
  } = useLibrary();

  const [query, setQuery] = useState('');

  const savedBooks = useMemo(() => {
    const q = query.trim().toLowerCase();
    return wishlist
      .map((id) => BOOKS.find((b) => b.id === id))
      .filter((b): b is NonNullable<typeof b> => Boolean(b))
      .filter(
        (b) =>
          !q ||
          b.title.toLowerCase().includes(q) ||
          b.author.toLowerCase().includes(q) ||
          b.language.toLowerCase().includes(q)
      );
  }, [wishlist, query]);

  return (
    <div className="min-h-screen flex flex-col bg-light-background">
      {/* Top Bar */}
      <header className="sticky top-0 z-20 bg-light-background border-b border-light-outline-variant px-gutter-md sm:px-gutter-lg py-gutter-md">
        <div className="max-w-6xl mx-auto flex items-center justify-between gap-gutter-md">
          <div className="flex items-center gap-gutter-sm min-w-0">
            <button
              type="button"
              className="lg:hidden p-gutter-xs rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface cursor-pointer"
              aria-label="Open navigation"
              onClick={() => setMobileNavOpen(true)}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                menu
              </span>
            </button>
            <div className="flex flex-col min-w-0">
              <h1 className="font-headline text-headline-md text-light-on-surface truncate">
                My Wishlist
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Bookmarked titles &amp; real-time shelf availability
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('explore')}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              add
            </span>
            <span>Add Books</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg pt-gutter-lg pb-24 flex flex-col gap-gutter-lg">
        {/* Search Saved Books */}
        <section
          aria-label="Search Saved Books"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col sm:flex-row sm:items-end justify-between gap-gutter-md"
        >
          <label className="flex flex-col gap-gutter-xs w-full sm:max-w-md">
            <span className="font-label text-label-md text-light-on-surface">
              Search Saved Books
            </span>
            <div className="relative flex items-center">
              <span
                className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
                aria-hidden="true"
              >
                search
              </span>
              <input
                id="wishlist-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Filter by title, author, or language..."
                className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              />
            </div>
          </label>
          <p
            id="wishlist-summary"
            className="font-body text-body-md text-light-on-surface-variant tabular-nums"
          >
            {savedBooks.length} saved {savedBooks.length === 1 ? 'book' : 'books'}
          </p>
        </section>

        {/* Saved Books Grid */}
        <section aria-label="Bookmarked Books List">
          {savedBooks.length === 0 ? (
            <div
              id="wishlist-empty"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-display-lg text-light-on-surface-variant"
                aria-hidden="true"
              >
                bookmark_border
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  {wishlist.length === 0 ? 'Your wishlist is empty' : 'No matching saved books'}
                </h2>
                <p
                  id="wishlist-empty-desc"
                  className="font-body text-body-md text-light-on-surface-variant"
                >
                  {wishlist.length === 0
                    ? 'Bookmark books from Explore Books to track availability and borrow later.'
                    : 'Clear your search filter to see all bookmarked titles.'}
                </p>
              </div>
              {wishlist.length === 0 ? (
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  <span>Explore Catalogue</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  <span>Clear Search</span>
                </button>
              )}
            </div>
          ) : (
            <div
              id="wishlist-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
            >
              {savedBooks.map((book) => {
                const copies = getAvailableCopies(book);
                const available = copies > 0;
                const statusClass = available
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-warning-container text-on-warning-container';
                const statusText = available ? `Available (${copies})` : 'Checked Out';

                return (
                  <article
                    key={book.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <button
                        type="button"
                        onClick={() => openBookDetail(book.id)}
                        aria-label={`View details for ${book.title}`}
                        className="aspect-[3/4] w-full overflow-hidden rounded-md bg-light-surface-container-low block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                      >
                        <BookCoverImage
                          src={book.cover}
                          title={book.title}
                          author={book.author}
                          language={book.language}
                        />
                      </button>
                      <header className="flex flex-col gap-gutter-xs">
                        <span className="font-label text-label-sm text-light-primary">
                          {book.language}
                        </span>
                        <button
                          type="button"
                          onClick={() => openBookDetail(book.id)}
                          className="text-left font-title text-title-md text-light-on-surface text-balance hover:text-light-primary transition-colors cursor-pointer"
                        >
                          {book.title}
                        </button>
                        <p className="font-body text-body-sm text-light-on-surface-variant">
                          {book.author}
                        </p>
                      </header>
                    </div>

                    <footer className="flex items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
                      <span
                        className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full whitespace-nowrap ${statusClass}`}
                      >
                        {statusText}
                      </span>
                      <button
                        type="button"
                        onClick={() => removeFromWishlist(book.id)}
                        className="inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded bg-light-error-container text-light-on-error-container font-label text-label-md hover:bg-light-error hover:text-light-on-error transition-colors duration-state-change whitespace-nowrap cursor-pointer"
                      >
                        <span>Remove</span>
                      </button>
                    </footer>
                  </article>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
