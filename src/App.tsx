/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { BookDetailModal } from './components/BookDetailModal';
import { Footer } from './components/Footer';
import { Sidebar } from './components/Sidebar';
import { Toast } from './components/Toast';
import { LibraryProvider, useLibrary } from './context/LibraryContext';
import { BorrowingHistory } from './pages/BorrowingHistory';
import { ExploreBooks } from './pages/ExploreBooks';
import { MyWishlist } from './pages/MyWishlist';
import { Settings } from './pages/Settings';
import { StudentDashboard } from './pages/StudentDashboard';

function AppShell() {
  const { currentPage } = useLibrary();

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <StudentDashboard />;
      case 'explore':
        return <ExploreBooks />;
      case 'wishlist':
        return <MyWishlist />;
      case 'history':
        return <BorrowingHistory />;
      case 'settings':
        return <Settings />;
    }
  };

  return (
    <div className="min-h-screen grid grid-cols-1 lg:grid-cols-[260px_1fr] bg-light-background text-light-on-surface">
      <Sidebar />
      <div className="min-h-screen flex flex-col bg-light-background min-w-0">
        <div className="flex-1">{renderPage()}</div>
        <Footer />
      </div>
      <BookDetailModal />
      <Toast />
    </div>
  );
}

export default function App() {
  return (
    <LibraryProvider>
      <AppShell />
    </LibraryProvider>
  );
}
