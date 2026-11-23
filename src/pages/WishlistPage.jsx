import React from 'react';
import { useApp } from '../context/AppContext';
import BookCard from '../components/books/BookCard';
import EmptyState from '../components/common/EmptyState';
import { Heart, Trash2, PhoneCall } from 'lucide-react';

export default function WishlistPage() {
  const { books, wishlist, toggleWishlist, navigateTo, setContactingBook, setSelectedBookForDetails } = useApp();

  // Find all books saved in wishlist
  const wishlistedBooks = books.filter((b) => wishlist.includes(b.id));

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <Heart className="w-8 h-8 text-rose-500 fill-rose-500" />
            Saved Wishlist
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            {wishlistedBooks.length} second-hand books saved for quick access
          </p>
        </div>

        {wishlistedBooks.length > 0 && (
          <button
            onClick={() => navigateTo('search')}
            className="text-xs font-extrabold text-blue-600 hover:text-blue-700 bg-blue-50 px-4 py-2.5 rounded-xl border border-blue-200"
          >
            Explore More Books
          </button>
        )}
      </div>

      {wishlistedBooks.length === 0 ? (
        <EmptyState
          title="Your Wishlist is Empty"
          description="Save second-hand books you're interested in buying to view or contact sellers later."
          actionText="Search Books Now"
          onAction={() => navigateTo('search')}
        />
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-5">
          {wishlistedBooks.map((book) => (
            <div key={book.id} className="relative group">
              <BookCard book={book} />
              
              {/* Quick Remove Overlay button */}
              <button
                onClick={() => toggleWishlist(book.id)}
                className="w-full mt-2 py-2 bg-slate-100 hover:bg-rose-50 text-slate-600 hover:text-rose-600 text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-1.5 border border-slate-200"
              >
                <Trash2 className="w-3.5 h-3.5" />
                Remove from Saved
              </button>
            </div>
          ))}
        </div>
      )}

    </div>
  );
}
