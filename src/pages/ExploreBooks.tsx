import { useEffect, useMemo } from 'react';
import { BookCoverImage } from '../components/BookCoverImage';
import { useLibrary } from '../context/LibraryContext';
import { BOOKS, CATEGORIES } from '../data/libraryData';
import { AvailabilityFilter, BookLanguage, SortOption } from '../types/library';

export function ExploreBooks() {
  const {
    navigate,
    setMobileNavOpen,
    wishlist,
    toggleWishlist,
    sessionFilters,
    updateSessionFilters,
    resetSessionFilters,
    addSearchHistory,
    getAvailableCopies,
    openBookDetail,
  } = useLibrary();

  useEffect(() => {
    const trimmed = sessionFilters.query.trim();
    if (trimmed.length < 3) return;
    const timer = window.setTimeout(() => {
      addSearchHistory(trimmed);
    }, 650);
    return () => window.clearTimeout(timer);
  }, [sessionFilters.query, addSearchHistory]);

  const filteredBooks = useMemo(() => {
    const q = sessionFilters.query.trim().toLowerCase();

    const matches = BOOKS.filter((book) => {
      const availableCount = getAvailableCopies(book);
      const isAvailable = availableCount > 0;
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        book.isbn.toLowerCase().includes(q) ||
        book.publisher.toLowerCase().includes(q);
      const matchesLang =
        sessionFilters.language === 'All' || book.language === sessionFilters.language;
      const matchesCat =
        sessionFilters.category === 'All' || book.category === sessionFilters.category;
      const matchesAvail =
        sessionFilters.availability === 'All' ||
        (sessionFilters.availability === 'Available' ? isAvailable : !isAvailable);
      return matchesQuery && matchesLang && matchesCat && matchesAvail;
    });

    const sorted = [...matches];
    if (sessionFilters.sort === 'newest') {
      sorted.sort((a, b) => b.year - a.year);
    } else if (sessionFilters.sort === 'popularity') {
      sorted.sort((a, b) => b.popularity - a.popularity);
    } else if (sessionFilters.sort === 'alphabetical') {
      sorted.sort((a, b) => a.title.localeCompare(b.title));
    }

    return sorted;
  }, [sessionFilters, getAvailableCopies]);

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
                Explore Books
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Multilingual Indian &amp; Academic Catalogue
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => navigate('wishlist')}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
          >
            <span
              className="material-symbols-outlined text-title-md text-light-primary"
              aria-hidden="true"
            >
              bookmark
            </span>
            <span>View Wishlist</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg pt-gutter-lg pb-24 flex flex-col gap-gutter-lg">
        {/* Search, Filters & Sort Panel */}
        <section
          aria-label="Search and Filters"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-gutter-md items-end">
            <label className="flex flex-col gap-gutter-xs w-full">
              <span className="font-label text-label-md text-light-on-surface">
                Search by Title, Author, ISBN, or Publisher
              </span>
              <div className="relative flex items-center">
                <span
                  className="material-symbols-outlined text-title-md text-light-on-surface-variant absolute left-3 pointer-events-none"
                  aria-hidden="true"
                >
                  search
                </span>
                <input
                  id="search-input"
                  type="search"
                  value={sessionFilters.query}
                  onChange={(e) =>
                    updateSessionFilters({ ...sessionFilters, query: e.target.value })
                  }
                  placeholder="e.g. Premchand, 978-8126700585, Rajkamal..."
                  className="w-full rounded bg-light-surface-container-lowest border border-light-outline-variant pl-10 pr-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
                />
              </div>
            </label>

            <button
              type="button"
              id="reset-filters-btn"
              onClick={resetSessionFilters}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                restart_alt
              </span>
              <span>Reset Filters</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Language
              </span>
              <select
                id="filter-language"
                value={sessionFilters.language}
                onChange={(e) =>
                  updateSessionFilters({
                    ...sessionFilters,
                    language: e.target.value as 'All' | BookLanguage,
                  })
                }
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="All">All Languages</option>
                <option value="English">English</option>
                <option value="Hindi">Hindi</option>
                <option value="Telugu">Telugu</option>
                <option value="Tamil">Tamil</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Category
              </span>
              <select
                id="filter-category"
                value={sessionFilters.category}
                onChange={(e) =>
                  updateSessionFilters({ ...sessionFilters, category: e.target.value })
                }
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat}
                  </option>
                ))}
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Availability
              </span>
              <select
                id="filter-availability"
                value={sessionFilters.availability}
                onChange={(e) =>
                  updateSessionFilters({
                    ...sessionFilters,
                    availability: e.target.value as AvailabilityFilter,
                  })
                }
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="All">All Statuses</option>
                <option value="Available">Available Only</option>
                <option value="Checked Out">Checked Out</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface-variant">
                Sort By
              </span>
              <select
                id="sort-select"
                value={sessionFilters.sort}
                onChange={(e) =>
                  updateSessionFilters({
                    ...sessionFilters,
                    sort: e.target.value as SortOption,
                  })
                }
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="newest">Newest Additions</option>
                <option value="popularity">Most Popular</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </label>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-gutter-sm pt-gutter-sm border-t border-light-outline-variant">
            <p
              id="results-summary"
              className="font-body text-body-sm text-light-on-surface-variant tabular-nums"
            >
              Showing {filteredBooks.length} of {BOOKS.length} books
            </p>
            <span className="font-body text-body-sm text-light-primary">
              Filters &amp; bookmarks persist automatically
            </span>
          </div>
        </section>

        {/* Books Grid */}
        <section aria-label="Book Catalogue Results">
          {filteredBooks.length === 0 ? (
            <div
              id="empty-state"
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md"
            >
              <span
                className="material-symbols-outlined text-display-lg text-light-on-surface-variant"
                aria-hidden="true"
              >
                menu_book
              </span>
              <div className="flex flex-col gap-gutter-xs">
                <h2 className="font-title text-title-lg text-light-on-surface">
                  No matching books found
                </h2>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Try clearing a language filter or searching by a shorter author or ISBN.
                </p>
              </div>
              <button
                type="button"
                onClick={resetSessionFilters}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
              >
                <span>Show All Books</span>
              </button>
            </div>
          ) : (
            <div
              id="books-grid"
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-lg items-stretch"
            >
              {filteredBooks.map((book) => {
                const saved = wishlist.includes(book.id);
                const copies = getAvailableCopies(book);
                const available = copies > 0;
                const statusClass = available
                  ? 'bg-success-container text-on-success-container'
                  : 'bg-warning-container text-on-warning-container';
                const statusText = available ? `Available (${copies})` : 'Checked Out';

                return (
                  <article
                    key={book.id}
                    className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md transition-transform duration-state-change hover:-translate-y-0.5"
                  >
                    <div className="flex flex-col gap-gutter-sm">
                      <div className="relative aspect-[3/4] w-full overflow-hidden rounded-md bg-light-surface-container-low">
                        <button
                          type="button"
                          onClick={() => openBookDetail(book.id)}
                          aria-label={`View details for ${book.title}`}
                          className="w-full h-full block cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary"
                        >
                          <BookCoverImage
                            src={book.cover}
                            title={book.title}
                            author={book.author}
                            language={book.language}
                          />
                        </button>
                        <button
                          type="button"
                          aria-label={saved ? 'Remove from wishlist' : 'Bookmark book'}
                          onClick={() => toggleWishlist(book.id)}
                          className="absolute top-2 right-2 inline-flex items-center justify-center w-9 h-9 rounded-full bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-state-change cursor-pointer"
                        >
                          <span
                            className="material-symbols-outlined text-title-lg"
                            style={{ fontVariationSettings: `'FILL' ${saved ? 1 : 0}` }}
                            aria-hidden="true"
                          >
                            favorite
                          </span>
                        </button>
                      </div>

                      <header className="flex flex-col gap-gutter-xs">
                        <div className="flex items-center justify-between gap-gutter-xs">
                          <span className="font-label text-label-sm text-light-primary">
                            {book.language}
                          </span>
                          <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                            {book.year}
                          </span>
                        </div>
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
                        <p className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
                          ISBN {book.isbn}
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
                        onClick={() => toggleWishlist(book.id)}
                        className={`inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded font-label text-label-md transition-colors duration-state-change whitespace-nowrap cursor-pointer ${
                          saved
                            ? 'bg-light-secondary-container text-light-on-secondary-container'
                            : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        }`}
                      >
                        <span>{saved ? 'In Wishlist' : 'Add Wishlist'}</span>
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
