import React, { useState } from 'react';
import { Search, X, MapPin, SlidersHorizontal } from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { CATEGORIES } from '../../data/mockData';

export default function SearchBar({ isHero = false, onToggleFilter }) {
  const { searchQuery, setSearchQuery, selectedCategory, setSelectedCategory, navigateTo } = useApp();
  const [localQuery, setLocalQuery] = useState(searchQuery);

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setSearchQuery(localQuery);
    if (isHero) {
      navigateTo('search', { query: localQuery });
    }
  };

  const handleClear = () => {
    setLocalQuery('');
    setSearchQuery('');
  };

  return (
    <div className={`w-full ${isHero ? 'max-w-3xl mx-auto' : ''}`}>
      <form onSubmit={handleSearchSubmit} className="relative flex flex-col sm:flex-row items-center gap-2 p-2 bg-white rounded-2xl border border-slate-200/80 shadow-lg shadow-blue-900/5 focus-within:border-blue-500 focus-within:ring-4 focus-within:ring-blue-500/10 transition-all">
        
        {/* Search Input */}
        <div className="relative flex-1 w-full flex items-center pl-3">
          <Search className="w-5 h-5 text-blue-600 shrink-0 mr-3" />
          <input
            type="text"
            value={localQuery}
            onChange={(e) => setLocalQuery(e.target.value)}
            placeholder="Search by book title, author, or subject (e.g. Physics, RD Sharma)..."
            className="w-full py-2.5 bg-transparent text-slate-800 text-sm font-medium focus:outline-none placeholder:text-slate-400"
          />
          {localQuery && (
            <button
              type="button"
              onClick={handleClear}
              className="p-1.5 text-slate-400 hover:text-slate-600 rounded-full"
            >
              <X className="w-4 h-4" />
            </button>
          )}
        </div>

        {/* Category Dropdown inside Searchbar */}
        <div className="w-full sm:w-auto border-t sm:border-t-0 sm:border-l border-slate-100 pt-2 sm:pt-0 pl-2 sm:pl-3 pr-2 flex items-center justify-between sm:justify-start gap-2">
          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="bg-slate-50 text-slate-700 text-xs font-semibold px-3 py-2.5 rounded-xl border border-slate-200/60 focus:outline-none cursor-pointer hover:bg-slate-100 transition-colors"
          >
            <option value="All">All Categories</option>
            {CATEGORIES.map((c) => (
              <option key={c.id} value={c.name}>{c.name}</option>
            ))}
          </select>

          {onToggleFilter && (
            <button
              type="button"
              onClick={onToggleFilter}
              className="sm:hidden p-2.5 bg-slate-100 hover:bg-slate-200 rounded-xl text-slate-700 transition-colors flex items-center gap-1.5 text-xs font-semibold"
            >
              <SlidersHorizontal className="w-4 h-4" />
              Filters
            </button>
          )}

          <button
            type="submit"
            className="w-full sm:w-auto px-6 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-bold rounded-xl transition-all shadow-md shadow-blue-500/20 active:scale-98 shrink-0 flex items-center justify-center gap-2"
          >
            <Search className="w-4 h-4" />
            Search
          </button>
        </div>
      </form>
    </div>
  );
}
