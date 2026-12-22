import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import Navbar from './components/common/Navbar';
import Footer from './components/common/Footer';
import Toast from './components/common/Toast';
import ContactModal from './components/books/ContactModal';
import AuthModal from './components/auth/AuthModal';

import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import BookDetailsPage from './pages/BookDetailsPage';
import SellBookPage from './pages/SellBookPage';
import MyListingsPage from './pages/MyListingsPage';
import WishlistPage from './pages/WishlistPage';
import ProfilePage from './pages/ProfilePage';
import MessagesPage from './pages/MessagesPage';

function MainContent() {
  const {
    activeTab,
    selectedBookForDetails,
    setSelectedBookForDetails,
    contactingBook,
    setContactingBook,
    toast,
    showToast
  } = useApp();

  // If a book details view is triggered directly
  if (selectedBookForDetails) {
    return (
      <BookDetailsPage
        book={selectedBookForDetails}
        onBack={() => setSelectedBookForDetails(null)}
      />
    );
  }

  // Active page renderer
  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <HomePage />;
      case 'search':
        return <SearchPage />;
      case 'sell':
        return <SellBookPage />;
      case 'my-listings':
        return <MyListingsPage />;
      case 'wishlist':
        return <WishlistPage />;
      case 'profile':
        return <ProfilePage />;
      case 'messages':
        return <MessagesPage />;
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-800 selection:bg-blue-500 selection:text-white">
      {/* Sticky Navbar */}
      <Navbar />

      {/* Main Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-6 sm:pt-8">
        {renderPage()}
      </main>

      {/* Footer */}
      <Footer />

      {/* Global Modals */}
      <ContactModal
        book={contactingBook}
        onClose={() => setContactingBook(null)}
      />
      <AuthModal />

      {/* Global Toast Feedback */}
      <Toast toast={toast} onClose={() => showToast(null)} />
    </div>
  );
}

export default function App() {
  return (
    <AppProvider>
      <MainContent />
    </AppProvider>
  );
}
