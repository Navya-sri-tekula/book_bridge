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
  const [isLoggedIn, setIsLoggedIn] = useState(false);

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
    let active = true;
    fetch('/api/books').then((response) => {
      if (!response.ok) throw new Error('Listings API unavailable');
      return response.json();
    }).then((data) => {
      if (!active) return;
      setBooks((data.books || []).map((book) => ({
        ...book,
        sellerName: book.seller_name || book.sellerName || 'Student seller',
        sellerEmail: book.seller_email || book.sellerEmail || '',
        sellerPhone: book.seller_phone || book.sellerPhone || '',
        sellerCollege: book.seller_college || book.sellerCollege || book.college || '',
        images: Array.isArray(book.images) && book.images.length ? book.images : (book.image_url ? [book.image_url] : []),
        datePosted: book.created_at || book.datePosted,
        status: book.status === 'sold' ? 'Sold' : 'Active',
        isUserListing: book.is_user_listing === true || book.isUserListing === true
      })));
    }).catch(() => {});
    fetch('/api/auth').then((response) => response.json()).then((data) => {
      if (!active) return;
      if (data.user) {
        setCurrentUser({ ...data.user, joinedDate: data.user.created_at || 'BookBridge member' });
        setIsLoggedIn(true);
        fetch('/api/wishlist').then((response) => response.ok ? response.json() : null)
          .then((saved) => { if (active && saved?.bookIds) setWishlist(saved.bookIds); }).catch(() => {});
      } else {
        setIsLoggedIn(false);
      }
    }).catch(() => {});
    return () => { active = false; };
  }, []);

  useEffect(() => {
    localStorage.setItem('bb_wishlist', JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    if (isLoggedIn && currentUser) localStorage.setItem('bb_user', JSON.stringify(currentUser));
    else localStorage.removeItem('bb_user');
  }, [currentUser, isLoggedIn]);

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

  const toggleWishlist = async (bookId) => {
    if (!isLoggedIn) {
      setAuthModalMode('login');
      showToast('Log in to save books to your wishlist', 'info');
      return;
    }
    const exists = wishlist.includes(bookId);
    try {
      const response = await fetch('/api/wishlist', {
        method: exists ? 'DELETE' : 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to update wishlist');
      setWishlist((prev) => exists ? prev.filter((id) => id !== bookId) : [...prev, bookId]);
      showToast(exists ? 'Removed from wishlist' : 'Saved to wishlist!', exists ? 'info' : 'success');
    } catch (error) { showToast(error.message, 'error'); }
  };

  const addBook = async (newBook) => {
    if (!isLoggedIn) {
      setAuthModalMode('login');
      showToast('Please log in before posting a book', 'info');
      return;
    }
    try {
      const response = await fetch('/api/books', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...newBook, college: currentUser.college })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to post this book');
      const book = data.book;
      const createdBook = {
        ...book, sellerName: currentUser.name, sellerEmail: currentUser.email,
        sellerPhone: currentUser.phone, sellerCollege: currentUser.college,
        images: Array.isArray(book.images) ? book.images : [],
        status: 'Active', isUserListing: true, datePosted: book.created_at
      };
      setBooks((prev) => [createdBook, ...prev]);
      showToast('Book posted successfully!', 'success');
      navigateTo('my-listings');
    } catch (error) {
      showToast(error.message || 'Unable to post this book', 'error');
    }
  };

  const updateBook = async (bookId, updatedFields) => {
    try {
      const response = await fetch('/api/books', {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: bookId, ...updatedFields })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to save listing changes');
      const updated = data.book;
      setBooks((prev) => prev.map((book) => book.id === bookId ? {
        ...book,
        ...updatedFields,
        price: Number(updatedFields.price),
        updated_at: updated.updated_at
      } : book));
      showToast('Listing updated successfully!', 'success');
      return true;
    } catch (error) {
      showToast(error.message || 'Unable to update listing', 'error');
      return false;
    }
  };

  const markAsSold = async (bookId) => {
    try {
      const response = await fetch('/api/books', {
        method: 'PATCH', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id: bookId, status: 'sold' })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to update listing');
      setBooks((prev) => prev.map((b) => (b.id === bookId ? { ...b, status: 'Sold' } : b)));
      showToast('Marked book as sold!', 'info');
    } catch (error) { showToast(error.message, 'error'); }
  };

  const deleteBook = async (bookId) => {
    try {
      const response = await fetch('/api/books?id=' + encodeURIComponent(bookId), { method: 'DELETE' });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to remove listing');
      setBooks((prev) => prev.filter((b) => b.id !== bookId));
      setWishlist((prev) => prev.filter((id) => id !== bookId));
      showToast('Listing removed', 'info');
    } catch (error) { showToast(error.message, 'error'); }
  };

  const updateProfile = (updatedProfile) => {
    setCurrentUser((prev) => ({ ...prev, ...updatedProfile }));
    showToast('Profile details updated!', 'success');
  };

  const loginUser = async (email, password) => {
    const response = await fetch('/api/auth', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'login', email, password })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to log in');
    setCurrentUser(data.user);
    setIsLoggedIn(true);
    setAuthModalMode(null);
    showToast(`Welcome back, ${data.user.name}!`, 'success');
  };

  const registerUser = async (userData) => {
    const response = await fetch('/api/auth', {
      method: 'POST', headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ action: 'register', ...userData })
    });
    const data = await response.json();
    if (!response.ok) throw new Error(data.error || 'Unable to create account');
    setCurrentUser(data.user);
    setIsLoggedIn(true);
    setAuthModalMode(null);
    showToast('Account created successfully!', 'success');
  };

  const logoutUser = async () => {
    await fetch('/api/auth', { method: 'DELETE' });
    setIsLoggedIn(false);
    setCurrentUser(INITIAL_USER);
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
