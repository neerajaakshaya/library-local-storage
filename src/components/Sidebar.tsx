import { useLibrary } from '../context/LibraryContext';
import { STUDENT_PROFILE } from '../data/libraryData';
import { PageId } from '../types/library';
import { AvatarImage } from './AvatarImage';

interface NavItem {
  id: PageId;
  label: string;
  icon: string;
  showBadge?: boolean;
}

const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Student Dashboard', icon: 'dashboard' },
  { id: 'explore', label: 'Explore Books', icon: 'explore' },
  { id: 'wishlist', label: 'My Wishlist', icon: 'bookmark', showBadge: true },
  { id: 'history', label: 'Borrowing History', icon: 'history' },
  { id: 'settings', label: 'Settings', icon: 'tune' },
];

export function Sidebar() {
  const { currentPage, navigate, mobileNavOpen, setMobileNavOpen, wishlist } = useLibrary();

  return (
    <>
      {mobileNavOpen && (
        <div
          className="fixed inset-0 bg-light-inverse-surface/40 z-30 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside
        id="sidebar-nav"
        aria-label="Sidebar Navigation"
        className={`fixed inset-y-0 left-0 z-40 w-64 lg:static lg:w-auto min-h-screen bg-light-surface-container-low border-r border-light-outline-variant flex flex-col justify-between p-gutter-lg transition-transform duration-surface-enter ease-out ${
          mobileNavOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="flex flex-col gap-gutter-xl">
          <div className="flex items-center justify-between gap-gutter-sm">
            <button
              type="button"
              onClick={() => navigate('dashboard')}
              className="flex items-center gap-gutter-sm text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary rounded cursor-pointer"
            >
              <span className="w-10 h-10 rounded-md bg-light-primary text-light-on-primary flex items-center justify-center shrink-0">
                <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                  auto_stories
                </span>
              </span>
              <span className="flex flex-col">
                <span className="font-title text-title-md text-light-on-surface whitespace-nowrap">
                  ShelfSpace India
                </span>
                <span className="font-body text-body-sm text-light-on-surface-variant whitespace-nowrap">
                  Digital Library
                </span>
              </span>
            </button>

            <button
              type="button"
              className="lg:hidden p-gutter-xs rounded text-light-on-surface-variant hover:bg-light-surface-container cursor-pointer"
              aria-label="Close navigation"
              onClick={() => setMobileNavOpen(false)}
            >
              <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                close
              </span>
            </button>
          </div>

          <nav aria-label="Primary Navigation" className="flex flex-col gap-gutter-xs">
            {NAV_ITEMS.map((item) => {
              const isActive = currentPage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => navigate(item.id)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`w-full flex items-center justify-between gap-gutter-sm px-gutter-md py-gutter-sm rounded font-label text-label-lg transition-colors duration-state-change cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-primary ${
                    isActive
                      ? 'bg-light-primary text-light-on-primary'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container hover:text-light-on-surface'
                  }`}
                >
                  <span className="flex items-center gap-gutter-sm whitespace-nowrap shrink-0">
                    <span className="material-symbols-outlined text-title-lg" aria-hidden="true">
                      {item.icon}
                    </span>
                    <span>{item.label}</span>
                  </span>
                  {item.showBadge && (
                    <span
                      id="nav-wishlist-count"
                      className={`inline-flex items-center justify-center min-w-6 h-6 px-gutter-xs rounded-full font-label text-label-sm tabular-nums ${
                        isActive
                          ? 'bg-light-secondary-container text-light-on-secondary-container'
                          : 'bg-light-secondary-container text-light-on-secondary-container'
                      }`}
                    >
                      {wishlist.length}
                    </span>
                  )}
                </button>
              );
            })}
          </nav>
        </div>

        <div className="pt-gutter-lg border-t border-light-outline-variant flex items-center gap-gutter-sm">
          <AvatarImage
            src={STUDENT_PROFILE.avatar}
            alt={STUDENT_PROFILE.name}
            className="w-10 h-10 rounded-full border border-light-outline-variant shrink-0"
          />
          <div className="flex flex-col min-w-0">
            <span className="font-label text-label-lg text-light-on-surface truncate">
              {STUDENT_PROFILE.name}
            </span>
            <span className="font-mono text-mono-sm text-light-on-surface-variant tabular-nums truncate">
              {STUDENT_PROFILE.id}
            </span>
          </div>
        </div>
      </aside>
    </>
  );
}
