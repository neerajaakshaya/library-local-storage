import { useEffect, useState } from 'react';
import { useLibrary } from '../context/LibraryContext';
import { CAMPUS_BRANCHES } from '../data/libraryData';
import { BookLanguage, SortOption } from '../types/library';

export function Settings() {
  const {
    setMobileNavOpen,
    preferences,
    savePreferences,
    searchHistory,
    clearSearchHistory,
    resetSessionFilters,
    wishlist,
    clearWishlist,
    restoreDefaults,
    sessionFilters,
    updateSessionFilters,
    navigate,
  } = useLibrary();

  const [language, setLanguage] = useState<'All' | BookLanguage>(preferences.preferredLanguage);
  const [sort, setSort] = useState<SortOption>(preferences.defaultSort);
  const [campusBranch, setCampusBranch] = useState<string>(preferences.campusBranch);

  useEffect(() => {
    setLanguage(preferences.preferredLanguage);
    setSort(preferences.defaultSort);
    setCampusBranch(preferences.campusBranch);
  }, [preferences]);

  const handleSave = () => {
    savePreferences({
      preferredLanguage: language,
      defaultSort: sort,
      campusBranch,
    });
  };

  const handleApplyHistorySearch = (term: string) => {
    updateSessionFilters({
      ...sessionFilters,
      query: term,
    });
    navigate('explore');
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
                Settings
              </h1>
              <p className="font-body text-body-sm text-light-on-surface-variant truncate">
                Saved preferences, search history &amp; browser storage controls
              </p>
            </div>
          </div>

          <button
            type="button"
            id="save-prefs-btn"
            onClick={handleSave}
            className="shrink-0 inline-flex items-center justify-center gap-gutter-xs sm:gap-gutter-sm px-gutter-sm sm:px-gutter-md py-gutter-sm rounded bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
          >
            <span className="material-symbols-outlined text-title-md" aria-hidden="true">
              save
            </span>
            <span>Save Preferences</span>
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-4xl w-full mx-auto px-gutter-md sm:px-gutter-lg pt-gutter-lg pb-24 flex flex-col gap-gutter-lg">
        {/* Discovery Preferences */}
        <section
          aria-label="Saved Discovery Preferences"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col gap-gutter-xs">
            <h2 className="font-title text-title-lg text-light-on-surface">
              Discovery &amp; Campus Preferences
            </h2>
            <p className="font-body text-body-sm text-light-on-surface-variant">
              Persisted in localStorage across browser refreshes.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-gutter-md">
            <label className="flex flex-col gap-gutter-xs">
              <span className="font-label text-label-md text-light-on-surface">
                Preferred Reading Language
              </span>
              <select
                id="pref-language"
                value={language}
                onChange={(e) => setLanguage(e.target.value as 'All' | BookLanguage)}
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
              <span className="font-label text-label-md text-light-on-surface">
                Default Catalogue Sort
              </span>
              <select
                id="pref-sort"
                value={sort}
                onChange={(e) => setSort(e.target.value as SortOption)}
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                <option value="newest">Newest Additions</option>
                <option value="popularity">Most Popular</option>
                <option value="alphabetical">Alphabetical (A–Z)</option>
              </select>
            </label>

            <label className="flex flex-col gap-gutter-xs sm:col-span-2">
              <span className="font-label text-label-md text-light-on-surface">
                Home Campus Library
              </span>
              <select
                id="pref-campus"
                value={campusBranch}
                onChange={(e) => setCampusBranch(e.target.value)}
                className="rounded bg-light-surface-container-lowest border border-light-outline-variant px-gutter-md py-gutter-sm font-body text-body-md text-light-on-surface focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
              >
                {CAMPUS_BRANCHES.map((branch) => (
                  <option key={branch} value={branch}>
                    {branch}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </section>

        {/* Search History & Filters */}
        <section
          aria-label="Search History and Filters"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Search History &amp; Session Filters
              </h2>
              <p className="font-body text-body-sm text-light-on-surface-variant">
                Recent searches saved locally; active filters stored per session.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                id="clear-history-btn"
                onClick={clearSearchHistory}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Clear Search History</span>
              </button>
              <button
                type="button"
                id="reset-session-btn"
                onClick={resetSessionFilters}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Reset Filters</span>
              </button>
            </div>
          </div>

          <div id="search-history-pills" className="flex flex-wrap items-center gap-gutter-sm">
            {searchHistory.length === 0 ? (
              <span className="font-body text-body-sm text-light-on-surface-variant">
                No recent searches recorded.
              </span>
            ) : (
              searchHistory.map((term) => (
                <button
                  key={term}
                  type="button"
                  onClick={() => handleApplyHistorySearch(term)}
                  title={`Search catalogue for "${term}"`}
                  className="inline-flex items-center gap-1.5 px-gutter-sm py-gutter-xs rounded-full bg-light-surface-container-low border border-light-outline-variant font-label text-label-sm text-light-on-surface hover:bg-light-secondary-container hover:text-light-on-secondary-container transition-colors duration-state-change cursor-pointer"
                >
                  <span>{term}</span>
                </button>
              ))
            )}
          </div>
        </section>

        {/* Manage Bookmarked Books & Reset All */}
        <section
          aria-label="Manage Bookmarked Books"
          className="bg-light-surface-container-lowest border border-light-outline-variant rounded-lg p-gutter-lg flex flex-col gap-gutter-md"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-gutter-sm">
            <div className="flex flex-col gap-gutter-xs">
              <h2 className="font-title text-title-lg text-light-on-surface">
                Manage Bookmarked Books
              </h2>
              <p
                id="settings-wishlist-summary"
                className="font-body text-body-sm text-light-on-surface-variant tabular-nums"
              >
                {wishlist.length} {wishlist.length === 1 ? 'book' : 'books'} currently bookmarked
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-gutter-sm">
              <button
                type="button"
                id="clear-wishlist-btn"
                onClick={clearWishlist}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-error-container text-light-on-error-container border border-light-outline-variant font-label text-label-lg hover:bg-light-error hover:text-light-on-error transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Clear Bookmarks</span>
              </button>
              <button
                type="button"
                id="reset-all-btn"
                onClick={restoreDefaults}
                className="inline-flex items-center justify-center gap-gutter-sm px-gutter-md py-gutter-sm rounded bg-light-surface-container-low text-light-on-surface border border-light-outline-variant font-label text-label-lg hover:bg-light-surface-container transition-colors duration-state-change whitespace-nowrap cursor-pointer"
              >
                <span>Restore Defaults</span>
              </button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
}
