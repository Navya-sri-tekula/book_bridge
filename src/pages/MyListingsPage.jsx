import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import EditBookModal from '../components/books/EditBookModal';
import EmptyState from '../components/common/EmptyState';
import Badge from '../components/common/Badge';
import { Edit3, Trash2, CheckCircle, PlusCircle, BookCheck, Eye } from 'lucide-react';

export default function MyListingsPage() {
  const { books, markAsSold, deleteBook, navigateTo, setSelectedBookForDetails } = useApp();
  const [editingBookState, setEditingBookState] = useState(null);

  // Filter books listed by user
  const userListings = books.filter((b) => b.isUserListing);

  return (
    <div className="space-y-8 pb-16 animate-fade-in max-w-6xl mx-auto">
      
      {/* Page Header */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight flex items-center gap-2">
            <BookCheck className="w-8 h-8 text-blue-600" />
            My Listed Books
          </h1>
          <p className="text-sm text-slate-500 font-medium mt-1">
            Manage your books, update details, or mark them as sold when handed over
          </p>
        </div>

        <button
          onClick={() => navigateTo('sell')}
          className="px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold rounded-xl transition-all shadow-md shadow-blue-500/20 flex items-center justify-center gap-2 shrink-0"
        >
          <PlusCircle className="w-4 h-4" />
          Post New Book
        </button>
      </div>

      {/* Listings List / Grid */}
      {userListings.length === 0 ? (
        <EmptyState
          title="No Books Listed Yet"
          description="You haven't posted any second-hand books for sale yet."
          actionText="List Your First Book"
          onAction={() => navigateTo('sell')}
        />
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {userListings.map((book) => {
            const isSold = book.status === 'Sold';

            return (
              <div
                key={book.id}
                className="bg-white rounded-2xl p-4 border border-slate-100 shadow-sm hover:shadow-md transition-all flex flex-col sm:flex-row gap-4 items-start sm:items-center"
              >
                {/* Book Thumbnail */}
                <div className="relative w-full sm:w-28 h-36 rounded-xl bg-slate-100 overflow-hidden shrink-0">
                  <img
                    src={book.images[0]}
                    alt={book.title}
                    className={`w-full h-full object-cover ${isSold ? 'grayscale opacity-75' : ''}`}
                  />
                  <div className="absolute top-2 left-2">
                    <Badge text={book.condition} />
                  </div>
                </div>

                {/* Content */}
                <div className="flex-1 space-y-2 w-full">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h4 
                        onClick={() => setSelectedBookForDetails(book)}
                        className="text-base font-bold text-slate-900 hover:text-blue-600 cursor-pointer line-clamp-1"
                      >
                        {book.title}
                      </h4>
                      <p className="text-xs text-slate-500 font-medium">by {book.author}</p>
                    </div>

                    {/* Status Badge */}
                    {isSold ? (
                      <span className="px-2.5 py-1 bg-slate-100 text-slate-600 text-xs font-bold rounded-full border border-slate-200">
                        Sold
                      </span>
                    ) : (
                      <span className="px-2.5 py-1 bg-emerald-50 text-emerald-700 text-xs font-bold rounded-full border border-emerald-200">
                        Active
                      </span>
                    )}
                  </div>

                  <div className="flex items-center justify-between">
                    <span className="text-lg font-black text-blue-600">₹{book.price}</span>
                    <span className="text-[11px] font-semibold text-slate-400">{book.area}</span>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-3 border-t border-slate-100 flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => setSelectedBookForDetails(book)}
                        className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                        title="View Details"
                      >
                        <Eye className="w-3.5 h-3.5" />
                      </button>

                      {!isSold && (
                        <button
                          onClick={() => setEditingBookState(book)}
                          className="p-2 text-slate-600 hover:text-blue-600 hover:bg-blue-50 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                          title="Edit Listing"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                          Edit
                        </button>
                      )}

                      <button
                        onClick={() => {
                          if (window.confirm(`Are you sure you want to delete "${book.title}"?`)) {
                            deleteBook(book.id);
                          }
                        }}
                        className="p-2 text-slate-600 hover:text-rose-600 hover:bg-rose-50 rounded-lg text-xs font-bold transition-colors flex items-center gap-1"
                        title="Delete Listing"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    {/* Mark as Sold or Sold Badge */}
                    {isSold ? (
                      <span className="px-3 py-1 bg-slate-200 text-slate-600 text-xs font-bold rounded-xl cursor-default">
                        Sold
                      </span>
                    ) : (
                      <button
                        onClick={() => markAsSold(book.id)}
                        className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-bold rounded-xl border border-emerald-200 transition-colors flex items-center gap-1"
                      >
                        <CheckCircle className="w-3.5 h-3.5" />
                        Mark as Sold
                      </button>
                    )}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
      )}

      {/* Edit Modal */}
      {editingBookState && (
        <EditBookModal
          book={editingBookState}
          onClose={() => setEditingBookState(null)}
        />
      )}

    </div>
  );
}
