import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import BookCard from '../components/books/BookCard';
import Badge from '../components/common/Badge';
import { 
  Heart, 
  Share2, 
  PhoneCall, MessageCircle, 
  MapPin, 
  BookOpen, 
  User, 
  Building2, 
  Calendar, 
  Tag, 
  Check, 
  ArrowLeft,
  ShieldCheck,
  Sparkles
} from 'lucide-react';

export default function BookDetailsPage({ book, onBack }) {
  const { books, wishlist, toggleWishlist, setContactingBook, showToast, setSelectedBookForDetails } = useApp();
  
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const isWishlisted = wishlist.includes(book?.id);

  if (!book) return null;

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    showToast('Book link copied to clipboard!', 'success');
  };

  // Find similar books in same category (excluding current book)
  const similarBooks = books
    .filter((b) => b.category === book.category && b.id !== book.id && b.status === 'Active')
    .slice(0, 4);

  return (
    <div className="space-y-12 pb-16 animate-fade-in max-w-6xl mx-auto">
      
      {/* Back button */}
      <button
        onClick={onBack}
        className="inline-flex items-center gap-2 px-4 py-2 bg-white border border-slate-200 text-slate-700 hover:text-blue-600 rounded-xl text-xs font-bold transition-all shadow-2xs hover:shadow-xs"
      >
        <ArrowLeft className="w-4 h-4" />
        Back to Books
      </button>

      {/* Main Details Grid */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
        
        {/* Left Column: Image Gallery */}
        <div className="md:col-span-5 space-y-4">
          <div className="relative aspect-4/3 sm:aspect-square w-full rounded-2xl overflow-hidden bg-slate-100 border border-slate-100 shadow-sm group">
            <img
              src={book.images[activeImageIndex] || book.images[0]}
              alt={book.title}
              className="w-full h-full object-cover"
            />

            {/* Condition Tag */}
            <div className="absolute top-4 left-4">
              <Badge text={book.condition} />
            </div>

            {/* Price Tag */}
            <div className="absolute bottom-4 left-4 bg-slate-900/80 backdrop-blur-md text-white px-3 py-1.5 rounded-xl text-sm font-extrabold flex items-center gap-1.5">
              <span>₹{book.price}</span>
              {book.originalPrice && (
                <span className="text-xs text-slate-300 line-through">₹{book.originalPrice}</span>
              )}
            </div>
          </div>

          {/* Multiple Image Thumbnails */}
          {book.images.length > 1 && (
            <div className="flex gap-3 overflow-x-auto pb-2">
              {book.images.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setActiveImageIndex(idx)}
                  className={`relative w-20 h-20 rounded-xl overflow-hidden border-2 transition-all shrink-0 ${
                    activeImageIndex === idx ? 'border-blue-600 ring-2 ring-blue-500/20' : 'border-slate-200 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Book Metadata & Contact Box */}
        <div className="md:col-span-7 space-y-6">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-0.5 bg-blue-50 text-blue-700 text-xs font-bold rounded-full border border-blue-200">
                {book.category}
              </span>
              {book.subject && (
                <span className="px-3 py-0.5 bg-slate-100 text-slate-600 text-xs font-bold rounded-full">
                  {book.subject}
                </span>
              )}
            </div>

            <h1 className="text-2xl sm:text-4xl font-black text-slate-900 tracking-tight mb-2 leading-snug">
              {book.title}
            </h1>

            <p className="text-sm sm:text-base font-semibold text-slate-600">
              By <span className="text-blue-600 font-bold">{book.author}</span>
            </p>
          </div>

          {/* Key Specs Pills */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 p-4 bg-slate-50/80 rounded-2xl border border-slate-100 text-xs">
            <div>
              <span className="text-slate-400 font-medium block">Publication</span>
              <strong className="text-slate-800 font-bold">{book.publication || 'Standard Edition'}</strong>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">Edition</span>
              <strong className="text-slate-800 font-bold">{book.edition || 'Latest'}</strong>
            </div>
            <div>
              <span className="text-slate-400 font-medium block">Posted</span>
              <strong className="text-slate-800 font-bold">{book.datePosted || 'Recently'}</strong>
            </div>
          </div>

          {/* Description */}
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900 uppercase tracking-wider">Description</h3>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal bg-slate-50/50 p-4 rounded-2xl border border-slate-100">
              {book.description}
            </p>
          </div>

          {/* Seller Details Card */}
          <div className="p-5 bg-gradient-to-r from-blue-50/70 to-indigo-50/50 rounded-2xl border border-blue-100/80 space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-base shadow-md shadow-blue-500/20">
                  {book.sellerName ? book.sellerName.charAt(0) : 'S'}
                </div>
                <div>
                  <h4 className="text-base font-extrabold text-slate-900">{book.sellerName}</h4>
                  <p className="text-xs font-semibold text-blue-600">{book.sellerCollege || 'Campus Seller'}</p>
                </div>
              </div>

              <span className="px-3 py-1 bg-white text-emerald-600 border border-emerald-200 rounded-full text-xs font-bold flex items-center gap-1 shadow-2xs">
                <ShieldCheck className="w-3.5 h-3.5" />
                Verified
              </span>
            </div>

            <div className="flex items-center gap-2 text-xs font-semibold text-slate-700">
              <MapPin className="w-4 h-4 text-blue-600 shrink-0" />
              <span>Location: <strong className="text-slate-900">{book.area}</strong></span>
            </div>
          </div>

          {/* Primary Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center gap-3 pt-2">
            <button
              onClick={() => setContactingBook(book)}
              className="w-full sm:flex-1 py-3.5 px-6 bg-blue-600 hover:bg-blue-700 text-white font-extrabold text-sm rounded-2xl transition-all shadow-lg shadow-blue-500/25 active:scale-98 flex items-center justify-center gap-2"
            >
              <MessageCircle className="w-4 h-4" />
              Chat with Seller
            </button>

            <button
              onClick={() => toggleWishlist(book.id)}
              className={`w-full sm:w-auto p-3.5 rounded-2xl border font-bold text-xs flex items-center justify-center gap-2 transition-all ${
                isWishlisted
                  ? 'bg-rose-50 border-rose-200 text-rose-600'
                  : 'bg-white border-slate-200 text-slate-700 hover:border-rose-300 hover:text-rose-500'
              }`}
            >
              <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              {isWishlisted ? 'Saved' : 'Wishlist'}
            </button>

            <button
              onClick={handleShare}
              className="w-full sm:w-auto p-3.5 bg-white border border-slate-200 text-slate-700 hover:text-blue-600 rounded-2xl font-bold text-xs flex items-center justify-center gap-2 transition-all hover:border-blue-300"
            >
              <Share2 className="w-4 h-4" />
              Share
            </button>
          </div>

        </div>

      </div>

      {/* Similar Books Section */}
      {similarBooks.length > 0 && (
        <section className="space-y-6 pt-6">
          <div className="flex items-center justify-between">
            <h3 className="text-2xl font-extrabold text-slate-900 tracking-tight">
              Similar Books in {book.category}
            </h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5">
            {similarBooks.map((simBook) => (
              <BookCard key={simBook.id} book={simBook} />
            ))}
          </div>
        </section>
      )}

    </div>
  );
}
