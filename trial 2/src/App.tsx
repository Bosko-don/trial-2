import React from 'react';
import { LibraryProvider, useLibrary } from './context/LibraryContext';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { CommandPalette } from './components/CommandPalette';
import { QuickIssueModal } from './components/QuickIssueModal';
import { QuickReturnModal } from './components/QuickReturnModal';
import { PWAGlobalBanner } from './components/pwa/PWAInstallManager';

// Legacy librarian account screens removed (Firebase auth only)

import { DashboardView } from './components/views/DashboardView';
import { AttendanceView } from './components/views/AttendanceView';
import { BooksView } from './components/views/BooksView';
import { CategoriesView } from './components/views/CategoriesView';
import { StudentsView } from './components/views/StudentsView';
import { StaffView } from './components/views/StaffView';
import { BorrowingView } from './components/views/BorrowingView';
import { ReturnsView } from './components/views/ReturnsView';
import { ReservationsView } from './components/views/ReservationsView';
import { FinesView } from './components/views/FinesView';
import { InventoryView } from './components/views/InventoryView';
import { ReportsView } from './components/views/ReportsView';
import { NotificationsView } from './components/views/NotificationsView';
import { SettingsView } from './components/views/SettingsView';
import { AuditLogsView } from './components/views/AuditLogsView';
import { BackupRecoveryView } from './components/views/BackupRecoveryView';

const MainLayout: React.FC = () => {
  const { activeView } = useLibrary();

  const renderCurrentView = () => {
    switch (activeView) {
      case 'dashboard':
        return <DashboardView />;
      case 'attendance':
        return <AttendanceView />;
      case 'books':
        return <BooksView />;
      case 'categories':
        return <CategoriesView />;
      case 'students':
        return <StudentsView />;
      case 'staff':
        return <StaffView />;
      case 'borrowing':
        return <BorrowingView />;
      case 'returns':
        return <ReturnsView />;
      case 'reservations':
        return <ReservationsView />;
      case 'fines':
        return <FinesView />;
      case 'inventory':
        return <InventoryView />;
      case 'reports':
        return <ReportsView />;
      case 'backup-recovery':
        return <BackupRecoveryView />;
      case 'audit':
        return <AuditLogsView />;
      case 'notifications':
        return <NotificationsView />;
      case 'settings':
        return <SettingsView />;
      default:
        return <DashboardView />;
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] text-slate-800 flex flex-col font-sans antialiased selection:bg-[#0B4F8C] selection:text-white">
      {/* PWA Update / Install Global Top Banner */}
      <PWAGlobalBanner />

      {/* Fixed Top Navbar */}
      <Navbar />

      <div className="flex flex-1 pt-16">
        {/* Collapsible Desktop & Mobile Sidebar */}
        <Sidebar />

        {/* Main Content View Container */}
        <main className="flex-1 p-4 lg:p-8 max-w-[1600px] mx-auto w-full transition-all duration-300">
          {renderCurrentView()}
        </main>
      </div>

      {/* Global Modals & Drawers */}
      <CommandPalette />
      <QuickIssueModal />
      <QuickReturnModal />
    </div>
  );
};

// The legacy librarian account-based gating has been removed.
// The app now always renders the main layout; authentication may be provided
// separately via Firebase (Google Sign-In) but the legacy create/login flows
// have been deprecated and removed from the UI.
const MainAppContent: React.FC = () => {
  return <MainLayout />;
};

export function App() {
  return (
    <LibraryProvider>
      <MainAppContent />
    </LibraryProvider>
  );
}

export default App;
