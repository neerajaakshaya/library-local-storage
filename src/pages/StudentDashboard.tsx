import { BookCoverImage } from '../components/BookCoverImage';
import { AvatarImage } from '../components/AvatarImage';
import { useLibrary } from '../context/LibraryContext';
import { BOOKS, STUDENT_PROFILE } from '../data/libraryData';

export function StudentDashboard() {
  const {
    navigate,
    setMobileNavOpen,
    wishlist,
    recentlyViewed,
    preferences,
    activeLoans,
    totalFine,
    openBookDetail,
  } = useLibrary();

  const overdueCount = activeLoans.filter((l) => l.status === 'Overdue').length;
  const remainingSlots = Math.max(0, STUDENT_PROFILE.maxBorrowSlots - activeLoans.length);
  const displayedBorrowed = activeLoans.slice(0, 3);
  const recentBooks = recentlyViewed
    .slice(0, 4)
    .map((id) => BOOKS.find((b) => b.id === id))
    .filter((b): b is NonNullable<typeof b> => Boolean(b));

  const getLoanBadge = (status: string) => {
    if (status === 'Overdue') {
      return {
        label: 'Overdue',
        cls: 'bg-light-error-container text-light-on-error-container',
        dateCls: 'text-light-error',
      };
    }
    if (status === 'Due Soon') {
      return {
        label: 'Due Soon',
        cls: 'bg-warning-container text-on-warning-container',
        dateCls: 'text-light-on-surface-variant',
      };
    }
    return {
      label: 'On Time',
      cls: 'bg-success-container text-on-success-container',
      dateCls: 'text-light-on-surface-variant',
    };
  };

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
                Student Dashboard
              </h1>
              <p
                id="header-campus-label"
                className="font-body text-body-sm text-light-on-surface-variant truncate"
              >
                {preferences.campusBranch}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-gutter-sm shrink-0">
            <span
              role="status"
              className="hidden sm:inline-flex items-center gap-gutter-xs px-gutter-sm py-gutter-xs rounded-full bg-success-container text-on-success-container whitespace-nowrap"
            >
              <span className="material-symbols-outlined text-label-md" aria-hidden="true">
                verified
              </span>
              <span className="font-label text-label-sm">Semester Active</span>
            </span>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="shrink-0 inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container whitespace-nowrap cursor-pointer"
            >
              <span className="material-symbols-outlined text-title-md" aria-hidden="true">
                search
              </span>
              <span>Explore Catalogue</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-6xl w-full mx-auto px-gutter-md sm:px-gutter-lg py-gutter-lg flex flex-col gap-gutter-xl">
        {/* Welcome & Student Profile Banner */}
        <section
          aria-label="Welcome and Student Profile"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col md:flex-row md:items-center justify-between gap-gutter-lg"
        >
          <div className="flex items-center gap-gutter-md">
            <AvatarImage
              src={STUDENT_PROFILE.avatar}
              alt={`${STUDENT_PROFILE.name} portrait`}
              className="w-16 h-16 rounded-full border border-light-outline-variant shrink-0"
            />
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-headline text-headline-lg text-light-on-surface text-balance">
                Namaste, {STUDENT_PROFILE.name}
              </h2>
              <p className="font-body text-body-md text-light-on-surface-variant text-pretty max-w-prose">
                {STUDENT_PROFILE.program} • {STUDENT_PROFILE.institution}
              </p>
              <div className="flex flex-wrap items-center gap-gutter-sm pt-gutter-xs">
                <span className="font-mono text-mono-sm px-gutter-sm py-gutter-xs rounded bg-light-surface-container-low text-light-on-surface tabular-nums">
                  ID: {STUDENT_PROFILE.id}
                </span>
                <span
                  id="pref-lang-pill"
                  className="font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full bg-light-secondary-container text-light-on-secondary-container"
                >
                  Preferred:{' '}
                  {preferences.preferredLanguage === 'All'
                    ? 'All Languages'
                    : preferences.preferredLanguage}
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-gutter-sm shrink-0">
            <button
              type="button"
              onClick={() => navigate('history')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg transition-colors duration-state-change hover:bg-light-surface-container whitespace-nowrap cursor-pointer"
            >
              <span>View Loan Ledger</span>
            </button>
          </div>
        </section>

        {/* Reading Statistics */}
        <section aria-label="Reading Statistics" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">Reading Statistics</h2>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums">
              Updated 17-12-2026
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-gutter-md items-stretch">
            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant">
                  Books Read
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  menu_book
                </span>
              </header>
              <div>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {STUDENT_PROFILE.booksReadSemester}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {STUDENT_PROFILE.languagesReadSemester} languages this semester
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant">
                  Currently Borrowed
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  library_books
                </span>
              </header>
              <div>
                <p className="font-headline text-headline-lg text-light-on-surface tabular-nums">
                  {activeLoans.length} / {STUDENT_PROFILE.maxBorrowSlots}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {remainingSlots} {remainingSlots === 1 ? 'slot' : 'slots'} remaining
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant">
                  Saved in Wishlist
                </h3>
                <span
                  className="material-symbols-outlined text-title-lg text-light-primary"
                  aria-hidden="true"
                >
                  bookmark
                </span>
              </header>
              <div>
                <p
                  id="stat-wishlist-count"
                  className="font-headline text-headline-lg text-light-on-surface tabular-nums"
                >
                  {wishlist.length}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  Synced in browser storage
                </p>
              </div>
            </article>

            <article className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col justify-between gap-gutter-sm">
              <header className="flex items-center justify-between gap-gutter-sm">
                <h3 className="font-label text-label-md text-light-on-surface-variant">
                  Pending Fines
                </h3>
                <span
                  className={`material-symbols-outlined text-title-lg ${
                    totalFine > 0 ? 'text-light-error' : 'text-light-primary'
                  }`}
                  aria-hidden="true"
                >
                  receipt_long
                </span>
              </header>
              <div>
                <p
                  className={`font-headline text-headline-lg tabular-nums ${
                    totalFine > 0 ? 'text-light-error' : 'text-light-on-surface'
                  }`}
                >
                  ₹{totalFine}
                </p>
                <p className="font-body text-body-sm text-light-on-surface-variant">
                  {overdueCount > 0
                    ? `${overdueCount} overdue ${overdueCount === 1 ? 'volume' : 'volumes'}`
                    : 'No overdue volumes'}
                </p>
              </div>
            </article>
          </div>
        </section>

        {/* Currently Borrowed & Upcoming Return Dates */}
        <div className="grid grid-cols-1 xl:grid-cols-3 gap-gutter-lg items-start">
          <section
            aria-label="Currently Borrowed Books"
            className="xl:col-span-2 flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-md">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Currently Borrowed Books
              </h2>
              <button
                type="button"
                onClick={() => navigate('history')}
                className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
              >
                See all loans
              </button>
            </div>

            {displayedBorrowed.length === 0 ? (
              <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-xl text-center flex flex-col items-center gap-gutter-md">
                <span
                  className="material-symbols-outlined text-display-lg text-light-on-surface-variant"
                  aria-hidden="true"
                >
                  library_books
                </span>
                <div className="flex flex-col gap-gutter-xs">
                  <h3 className="font-title text-title-lg text-light-on-surface">
                    No active borrowings
                  </h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">
                    Browse the multilingual catalogue to borrow available volumes.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => navigate('explore')}
                  className="inline-flex items-center justify-center px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container cursor-pointer"
                >
                  Explore Catalogue
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-gutter-md items-stretch">
                {displayedBorrowed.map((loan) => {
                  const book = BOOKS.find((b) => b.id === loan.bookId);
                  const badge = getLoanBadge(loan.status);
                  return (
                    <article
                      key={loan.id}
                      onClick={() => book && openBookDetail(book.id)}
                      className="h-full bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex flex-col justify-between gap-gutter-md cursor-pointer transition-colors duration-state-change hover:bg-light-surface-container-low"
                    >
                      <div className="flex flex-col gap-gutter-sm">
                        <div className="aspect-[3/4] w-full rounded-md overflow-hidden bg-light-surface-container-low">
                          <BookCoverImage
                            src={book?.cover ?? ''}
                            title={loan.title}
                            author={loan.author}
                            language={loan.language}
                          />
                        </div>
                        <div className="flex flex-col gap-gutter-xs">
                          <h3 className="font-title text-title-md text-light-on-surface text-balance">
                            {loan.title}
                          </h3>
                          <p className="font-body text-body-sm text-light-on-surface-variant">
                            {loan.author}
                          </p>
                        </div>
                      </div>
                      <footer className="pt-gutter-sm border-t border-light-outline-variant flex items-center justify-between gap-gutter-xs">
                        <span className={`font-mono text-mono-sm tabular-nums ${badge.dateCls}`}>
                          {loan.dueDate}
                        </span>
                        <span
                          className={`font-label text-label-sm px-gutter-sm py-gutter-xs rounded-full whitespace-nowrap ${badge.cls}`}
                        >
                          {badge.label}
                        </span>
                      </footer>
                    </article>
                  );
                })}
              </div>
            )}
          </section>

          {/* Upcoming Return Dates */}
          <section
            aria-label="Upcoming Return Dates"
            className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
          >
            <div className="flex items-center justify-between gap-gutter-sm">
              <h2 className="font-title text-title-lg text-light-on-surface">Upcoming Returns</h2>
              <span
                className="material-symbols-outlined text-title-lg text-light-primary"
                aria-hidden="true"
              >
                event_upcoming
              </span>
            </div>

            {activeLoans.length === 0 ? (
              <p className="font-body text-body-md text-light-on-surface-variant py-gutter-sm">
                All borrowed books have been returned.
              </p>
            ) : (
              <ul className="divide-y divide-light-outline-variant">
                {activeLoans.slice(0, 4).map((loan) => {
                  const isOverdue = loan.status === 'Overdue';
                  return (
                    <li
                      key={loan.id}
                      className="py-gutter-sm flex items-center justify-between gap-gutter-sm"
                    >
                      <div className="flex flex-col min-w-0">
                        <span className="font-label text-label-lg text-light-on-surface truncate">
                          {loan.title}
                        </span>
                        <span
                          className={`font-body text-body-sm ${
                            isOverdue ? 'text-light-error' : 'text-light-on-surface-variant'
                          }`}
                        >
                          {loan.dueNote ?? `Due ${loan.dueDate} • ${loan.language}`}
                        </span>
                      </div>
                      <span
                        className={`font-mono text-mono-sm tabular-nums shrink-0 ${
                          isOverdue ? 'text-light-error' : 'text-light-on-surface'
                        }`}
                      >
                        {loan.dueDate}
                      </span>
                    </li>
                  );
                })}
              </ul>
            )}

            <button
              type="button"
              onClick={() => navigate('history')}
              className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg transition-colors duration-state-change hover:bg-light-primary-container w-full cursor-pointer"
            >
              <span>Manage Renewals</span>
            </button>
          </section>
        </div>

        {/* Recently Viewed Books */}
        <section aria-label="Recently Viewed Books" className="flex flex-col gap-gutter-md">
          <div className="flex items-center justify-between gap-gutter-md">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Recently Viewed Books
            </h2>
            <button
              type="button"
              onClick={() => navigate('explore')}
              className="font-label text-label-md text-light-primary hover:underline cursor-pointer"
            >
              Browse full catalogue
            </button>
          </div>

          <div
            id="recently-viewed-grid"
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-gutter-md items-stretch"
          >
            {recentBooks.map((book) => (
              <button
                key={book.id}
                type="button"
                onClick={() => openBookDetail(book.id)}
                className="h-full text-left bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-md flex items-center gap-gutter-md transition-colors duration-state-change hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary cursor-pointer"
              >
                <div className="w-12 h-16 rounded-sm overflow-hidden shrink-0 bg-light-surface-container-low">
                  <BookCoverImage
                    src={book.cover}
                    title={book.title}
                    author={book.author}
                    language={book.language}
                  />
                </div>
                <div className="flex flex-col gap-gutter-xs min-w-0">
                  <h3 className="font-title text-title-md text-light-on-surface truncate">
                    {book.title}
                  </h3>
                  <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                    {book.author}
                  </p>
                  <span className="font-label text-label-sm text-light-primary">
                    {book.language}
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>
      </main>
    </div>
  );
}
