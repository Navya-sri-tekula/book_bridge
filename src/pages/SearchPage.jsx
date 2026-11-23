import React, { useState, useMemo } from 'react';
import { useApp } from '../context/AppContext';
import BookCard from '../components/books/BookCard';
import EmptyState from '../components/common/EmptyState';
import { CATEGORIES, CONDITIONS, AREAS } from '../data/mockData';
import { Search, Filter, SlidersHorizontal, ArrowUpDown, X, Check, RotateCcw } from 'lucide-react';

export default function SearchPage() {
  const {
    books,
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
    resetFilters
  } = useApp();

  const [sortBy, setSortBy] = useState('newest'); // 'newest', 'price-low', 'price-high'
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  // Filter books based on search query, category, condition, area, max price
  const filteredBooks = useMemo(() => {
    return books.filter((book) => {
      // Keyword match across title, author, subject
      const q = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !q ||
        book.title.toLowerCase().includes(q) ||
        book.author.toLowerCase().includes(q) ||
        (book.subject && book.subject.toLowerCase().includes(q));

      // Category filter
      const matchesCategory =
        selectedCategory === 'All' || book.category === selectedCategory;

      // Condition filter
      const matchesCondition =
        selectedCondition === 'All' || book.condition === selectedCondition;

      // Area filter
      const matchesArea =
        selectedArea === 'All' || book.area === selectedArea;

      // Price filter
      const matchesPrice = book.price <= maxPrice;

      return matchesQuery && matchesCategory && matchesCondition && matchesArea && matchesPrice;
    }).sort((a, b) => {
      if (sortBy === 'price-low') return a.price - b.price;
      if (sortBy === 'price-high') return b.price - a.price;
      return 0; // Default order
    });
  }, [books, searchQuery, selectedCategory, selectedCondition, selectedArea, maxPrice, sortBy]);

  // Pagination calculation
  const totalPages = Math.ceil(filteredBooks.length / itemsPerPage) || 1;
  const paginatedBooks = filteredBooks.slice(
    (currentPage - 1) * itemsPerPage,
    currentPage * itemsPerPage
  );

  return (
    <div className="space-y-6 pb-16 animate-fade-in">
      
      {/* Search Header Banner */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-100 shadow-sm space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
              Search & Explore Books
            </h1>
            <p className="text-sm text-slate-500 font-medium">
              Browse {filteredBooks.length} second-hand books matching your criteria
            </p>
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => setMobileFilterOpen(!mobileFilterOpen)}
              className="lg:hidden px-4 py-2.5 bg-blue-50 text-blue-600 font-bold text-xs rounded-xl flex items-center gap-2 border border-blue-200"
            >
              <Filter className="w-4 h-4" />
              Filters {selectedCategory !== 'All' || selectedCondition !== 'All' ? '• Active' : ''}
            </button>

            {/* Sort select */}
            <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold text-slate-700">
              <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" />
              <span>Sort by:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="bg-transparent focus:outline-none cursor-pointer font-bold text-blue-600"
              >
                <option value="newest">Recently Listed</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Text search input */}
        <div className="relative">
          <Search className="w-5 h-5 text-slate-400 absolute left-4 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            placeholder="Search by book name, author, or subject (e.g. B.S. Grewal, NCERT Physics)..."
            className="w-full pl-12 pr-10 py-3 bg-slate-50 border border-slate-200 rounded-2xl text-sm font-medium text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white transition-all"
          />
          {searchQuery && (
            <button
              onClick={() => setSearchQuery('')}
              className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-slate-600"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>
      </div>

      {/* Main Grid + Filter Sidebar Layout */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8 items-start">
        
        {/* Sidebar Filters (Desktop & Mobile Drawer) */}
        <aside className={`lg:block ${mobileFilterOpen ? 'block' : 'hidden'} bg-white p-6 rounded-2xl border border-slate-100 shadow-sm space-y-6`}>
          <div className="flex items-center justify-between pb-4 border-b border-slate-100">
            <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-blue-600" />
              Filter Books
            </h3>
            <button
              onClick={resetFilters}
              className="text-xs font-semibold text-slate-500 hover:text-blue-600 flex items-center gap-1"
            >
              <RotateCcw className="w-3 h-3" />
              Reset All
            </button>
          </div>

          {/* Category Filter */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Category
            </label>
            <div className="space-y-1">
              <button
                onClick={() => { setSelectedCategory('All'); setCurrentPage(1); }}
                className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                  selectedCategory === 'All' ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                <span>All Categories</span>
                {selectedCategory === 'All' && <Check className="w-3.5 h-3.5" />}
              </button>

              {CATEGORIES.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => { setSelectedCategory(cat.name); setCurrentPage(1); }}
                  className={`w-full text-left px-3 py-2 rounded-xl text-xs font-semibold transition-colors flex items-center justify-between ${
                    selectedCategory === cat.name ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  <span>{cat.name}</span>
                  {selectedCategory === cat.name && <Check className="w-3.5 h-3.5" />}
                </button>
              ))}
            </div>
          </div>

          {/* Price Range Filter */}
          <div className="space-y-3 pt-4 border-t border-slate-100">
            <div className="flex items-center justify-between text-xs">
              <label className="font-bold text-slate-800 uppercase tracking-wider">Max Price</label>
              <span className="font-black text-blue-600">₹{maxPrice}</span>
            </div>
            <input
              type="range"
              min="100"
              max="3000"
              step="50"
              value={maxPrice}
              onChange={(e) => { setMaxPrice(Number(e.target.value)); setCurrentPage(1); }}
              className="w-full accent-blue-600 cursor-pointer"
            />
            <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
              <span>₹100</span>
              <span>₹3,000</span>
            </div>
          </div>

          {/* Condition Filter */}
          <div className="space-y-2 pt-4 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Condition
            </label>
            <div className="space-y-1">
              <button
                onClick={() => { setSelectedCondition('All'); setCurrentPage(1); }}
                className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold ${
                  selectedCondition === 'All' ? 'bg-blue-50 text-blue-600' : 'text-slate-600 hover:bg-slate-50'
                }`}
              >
                Any Condition
              </button>
              {CONDITIONS.map((cond) => (
                <button
                  key={cond}
                  onClick={() => { setSelectedCondition(cond); setCurrentPage(1); }}
                  className={`w-full text-left px-3 py-1.5 rounded-xl text-xs font-semibold ${
                    selectedCondition === cond ? 'bg-blue-50 text-blue-600 font-bold' : 'text-slate-600 hover:bg-slate-50'
                  }`}
                >
                  {cond}
                </button>
              ))}
            </div>
          </div>

          {/* Area Filter */}
          <div className="space-y-2 pt-4 border-t border-slate-100">
            <label className="block text-xs font-bold text-slate-800 uppercase tracking-wider">
              Campus Area
            </label>
            <select
              value={selectedArea}
              onChange={(e) => { setSelectedArea(e.target.value); setCurrentPage(1); }}
              className="w-full p-2.5 bg-slate-50 border border-slate-200 rounded-xl text-xs font-semibold text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
            >
              <option value="All">All Areas</option>
              {AREAS.map((a) => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>

        </aside>

        {/* Book Grid Results */}
        <main className="lg:col-span-3 space-y-6">
          {filteredBooks.length === 0 ? (
            <EmptyState
              title="No Matching Books Found"
              description="Try adjusting your keyword, resetting filters, or raising the max price."
              actionText="Reset All Filters"
              onAction={resetFilters}
            />
          ) : (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
                {paginatedBooks.map((book) => (
                  <BookCard key={book.id} book={book} />
                ))}
              </div>

              {/* Pagination controls */}
              {totalPages > 1 && (
                <div className="flex items-center justify-center gap-2 pt-8">
                  <button
                    disabled={currentPage === 1}
                    onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 hover:bg-slate-50"
                  >
                    Previous
                  </button>

                  <div className="flex gap-1">
                    {Array.from({ length: totalPages }).map((_, i) => (
                      <button
                        key={i}
                        onClick={() => setCurrentPage(i + 1)}
                        className={`w-8 h-8 rounded-xl text-xs font-bold transition-colors ${
                          currentPage === i + 1
                            ? 'bg-blue-600 text-white'
                            : 'bg-white text-slate-700 hover:bg-slate-100 border border-slate-200'
                        }`}
                      >
                        {i + 1}
                      </button>
                    ))}
                  </div>

                  <button
                    disabled={currentPage === totalPages}
                    onClick={() => setCurrentPage((p) => Math.min(totalPages, p + 1))}
                    className="px-4 py-2 bg-white border border-slate-200 text-slate-700 text-xs font-bold rounded-xl disabled:opacity-40 hover:bg-slate-50"
                  >
                    Next
                  </button>
                </div>
              )}
            </>
          )}
        </main>

      </div>

    </div>
  );
}
