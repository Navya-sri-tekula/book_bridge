import React from 'react';
import { useApp } from '../../context/AppContext';
import { Heart, MapPin, Tag, PhoneCall, ChevronRight, Check } from 'lucide-react';
import Badge from '../common/Badge';

export default function BookCard({ book }) {
  const { wishlist, toggleWishlist, setSelectedBookForDetails, setContactingBook } = useApp();
  const isWishlisted = wishlist.includes(book.id);
  const isSold = book.status === 'Sold';

  return (
    <div className="group bg-white rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden book-card-hover relative">
      
      {/* Top Image Banner */}
      <div className="relative aspect-4/3 w-full bg-slate-100 overflow-hidden">
        <img
          src={book.images[0]}
          alt={book.title}
          className={`w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ${
            isSold ? 'grayscale opacity-75' : ''
          }`}
          loading="lazy"
        />

        {/* Overlay gradient */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/10 opacity-70 group-hover:opacity-60 transition-opacity" />

        {/* Condition Badge */}
        <div className="absolute top-3 left-3 z-10 flex gap-2">
          <Badge text={book.condition} />
          {isSold && <Badge text="Sold" variant="gray" />}
        </div>

        {/* Wishlist Button */}
        <button
          onClick={(e) => {
            e.stopPropagation();
            toggleWishlist(book.id);
          }}
          aria-label="Add to wishlist"
          className={`absolute top-3 right-3 z-10 p-2 rounded-full backdrop-blur-md transition-all ${
            isWishlisted
              ? 'bg-rose-500 text-white shadow-md shadow-rose-500/30'
              : 'bg-white/80 hover:bg-white text-slate-600 hover:text-rose-500'
          }`}
        >
          <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Area pill at bottom of image */}
        <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-white text-xs font-semibold">
          <span className="flex items-center gap-1 bg-black/40 backdrop-blur-xs px-2.5 py-1 rounded-lg">
            <MapPin className="w-3.5 h-3.5 text-blue-300" />
            {book.area}
          </span>
          <span className="bg-blue-600/90 text-white px-2 py-0.5 rounded-md text-[11px] font-bold">
            {book.category}
          </span>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div>
          <div className="flex items-start justify-between gap-2 mb-1">
            <h4 
              onClick={() => setSelectedBookForDetails(book)}
              className="text-base font-bold text-slate-800 line-clamp-1 group-hover:text-blue-600 transition-colors cursor-pointer"
              title={book.title}
            >
              {book.title}
            </h4>
          </div>

          <p className="text-xs font-medium text-slate-500 mb-3 line-clamp-1">
            by <span className="text-slate-700 font-semibold">{book.author}</span>
          </p>
        </div>

        {/* Pricing & Actions */}
        <div className="pt-3 border-t border-slate-100 flex items-center justify-between gap-2">
          <div>
            <div className="flex items-baseline gap-1.5">
              <span className="text-lg font-black text-blue-600">₹{book.price}</span>
              {book.originalPrice && (
                <span className="text-xs text-slate-400 line-through">₹{book.originalPrice}</span>
              )}
            </div>
          </div>

          <div className="flex items-center gap-1.5">
            <button
              onClick={() => setSelectedBookForDetails(book)}
              className="px-3 py-1.5 text-xs font-semibold text-blue-600 hover:text-blue-700 bg-blue-50 hover:bg-blue-100 rounded-xl transition-colors flex items-center gap-1"
            >
              View Details
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>

      </div>

    </div>
  );
}
