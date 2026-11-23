import React, { createContext, useContext, useState, useEffect } from 'react';
import { INITIAL_BOOKS, INITIAL_USER } from '../data/mockData';

const AppContext = createContext();

export function AppProvider({ children }) {
  // Navigation state
  const [activeTab, setActiveTab] = useState('home'); // 'home', 'search', 'sell', 'my-listings', 'wishlist', 'profile'

  // Books state (Persisted in localStorage)
  const [books, setBooks] = useState(() => {
    const saved = localStorage.getItem('bb_books');
    return saved ? JSON.parse(saved) : INITIAL_BOOKS;
  });

  // Wishlist state (array of book IDs)
  const [wishlist, setWishlist] = useState(() => {
    const saved = localStorage.getItem('bb_wishlist');
    return saved ? JSON.parse(saved) : ['b2', 'b9'];
  });

  // User auth state
  const [currentUser, setCurrentUser] = useState(() => {
    const saved = localStorage.getItem('bb_user');
    return saved ? JSON.parse(saved) : INITIAL_USER;
  });
  const [isLoggedIn, setIsLoggedIn] = useState(true);

  // Search & Filter state
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedCondition, setSelectedCondition] = useState('All');
  const [selectedArea, setSelectedArea] = useState('All');
  const [maxPrice, setMaxPrice] = useState(2500);

  // Modal / Detail overlays
  const [selectedBookForDetails, setSelectedBookForDetails] = useState(null);
  const [contactingBook, setContactingBook] = useState(null);
  const [editingBook, setEditingBook] = useState(null);
  const [authModalMode, setAuthModalMode] = useState(null); // 'login', 'register' or null

  // Notification Toast
  const [toast, setToast] = useState(null);

  useEffect(() => {
    localStorage.setItem('bb_books', JSON.stringify(books));
  }, [books]);

  useEffect(() => {
    localStorage.setItem('bb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem('bb_user', JSON.stringify(currentUser));
  }, [currentUser]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const navigateTo = (tab, params = {}) => {
    setActiveTab(tab);
    if (params.category) setSelectedCategory(params.category);
    if (params.query !== undefined) setSearchQuery(params.query);
    if (params.book) setSelectedBookForDetails(params.book);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const toggleWishlist = (bookId) => {
    setWishlist((prev) => {
      const exists = prev.includes(bookId);
      if (exists) {
        showToast('Removed from wishlist', 'info');
        return prev.filter((id) => id !== bookId);
      } else {
        showToast('Saved to wishlist!', 'success');
        return [...prev, bookId];
      }
    });
  };

  const addBook = (newBook) => {
    const createdBook = {
      ...newBook,
      id: 'b_' + Date.now(),
      sellerName: currentUser.name,
      sellerPhone: currentUser.phone,
      sellerEmail: currentUser.email,
      sellerCollege: currentUser.college,
      isUserListing: true,
      status: 'Active',
      datePosted: 'Just now'
    };
    setBooks((prev) => [createdBook, ...prev]);
    showToast('Book posted successfully!', 'success');
    navigateTo('my-listings');
  };

  const updateBook = (bookId, updatedFields) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, ...updatedFields } : b))
    );
    showToast('Listing updated!', 'success');
  };

  const markAsSold = (bookId) => {
    setBooks((prev) =>
      prev.map((b) => (b.id === bookId ? { ...b, status: 'Sold' } : b))
    );
    showToast('Marked book as sold!', 'info');
  };

  const deleteBook = (bookId) => {
    setBooks((prev) => prev.filter((b) => b.id !== bookId));
    setWishlist((prev) => prev.filter((id) => id !== bookId));
    showToast('Listing deleted', 'info');
  };

  const updateProfile = (updatedProfile) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedProfile }));
    showToast('Profile details updated!', 'success');
  };

  const loginUser = (email) => {
    setIsLoggedIn(true);
    setAuthModalMode(null);
    showToast(`Welcome back, ${currentUser.name}!`, 'success');
  };

  const registerUser = (userData) => {
    const newUser = {
      name: userData.name,
      email: userData.email,
      phone: userData.phone,
      college: userData.college,
      area: userData.area,
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80',
      joinedDate: 'Just joined'
    };
    setCurrentUser(newUser);
    setIsLoggedIn(true);
    setAuthModalMode(null);
    showToast('Account created successfully!', 'success');
  };

  const logoutUser = () => {
    setIsLoggedIn(false);
    showToast('Logged out of BookBridge', 'info');
  };

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedCondition('All');
    setSelectedArea('All');
    setMaxPrice(2500);
  };

  return (
    <AppContext.Provider
      value={{
        activeTab,
        setActiveTab,
        navigateTo,
        books,
        wishlist,
        toggleWishlist,
        addBook,
        updateBook,
        markAsSold,
        deleteBook,
        currentUser,
        updateProfile,
        isLoggedIn,
        loginUser,
        registerUser,
        logoutUser,
        searchQuery,
        setSearchQuery,
        selectedCategory,
        setSelectedCategory,
        selectedCondition,
        setSelectedCondition,
        selectedArea,
        setSelectedArea,
        maxPrice,
        setMaxPrice,
        resetFilters,
        selectedBookForDetails,
        setSelectedBookForDetails,
        contactingBook,
        setContactingBook,
        editingBook,
        setEditingBook,
        authModalMode,
        setAuthModalMode,
        toast,
        showToast
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  return useContext(AppContext);
}
