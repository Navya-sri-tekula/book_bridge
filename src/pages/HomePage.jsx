import React from 'react';
import { useApp } from '../context/AppContext';
import SearchBar from '../components/books/SearchBar';
import CategoryCard from '../components/books/CategoryCard';
import BookCard from '../components/books/BookCard';
import { CATEGORIES } from '../data/mockData';
import { Sparkles, ArrowRight, ShieldCheck, Zap, Users, BookOpen } from 'lucide-react';

export default function HomePage() {
  const { books, navigateTo, setSelectedBookForDetails } = useApp();

  // Get 6 recently added active books
  const recentBooks = books.filter((b) => b.status === 'Active').slice(0, 6);

  return (
    <div className="space-y-16 pb-16 animate-fade-in">
      
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-gradient-to-b from-blue-900 via-blue-800 to-slate-900 text-white rounded-3xl p-8 sm:p-12 md:p-16 shadow-2xl">
        {/* Background decorative glows */}
        <div className="absolute top-0 right-0 -mr-20 -mt-20 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute bottom-0 left-1/3 -mb-20 w-80 h-80 bg-indigo-500/20 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-4xl mx-auto text-center space-y-6">
          
          {/* Trust badge */}
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-blue-200 text-xs font-bold tracking-wide uppercase">
            <Sparkles className="w-3.5 h-3.5 text-amber-400" />
            100% Free Peer-To-Peer Local Marketplace
          </div>

          {/* Heading */}
          <h1 className="text-3xl sm:text-5xl md:text-6xl font-black tracking-tight text-white leading-tight">
            Find Affordable Second-Hand <br className="hidden sm:inline" />
            <span className="bg-gradient-to-r from-blue-300 via-sky-200 to-white bg-clip-text text-transparent">
              Books Near You
            </span>
          </h1>

          {/* Subheading */}
          <p className="text-base sm:text-xl text-blue-100/90 font-medium max-w-2xl mx-auto leading-relaxed">
            Buy and sell used books locally. Direct contact with sellers near your campus or neighborhood — zero commissions & zero delivery wait!
          </p>

          {/* Large Hero Search Bar */}
          <div className="pt-4">
            <SearchBar isHero={true} />
          </div>

          {/* Value props bullets */}
          <div className="pt-6 grid grid-cols-2 md:grid-cols-4 gap-4 text-xs font-semibold text-blue-200/90 border-t border-white/10 max-w-3xl mx-auto">
            <div className="flex items-center justify-center gap-2">
              <Zap className="w-4 h-4 text-amber-400" />
              <span>Instant Contact</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              <span>Safe Campus Handover</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Users className="w-4 h-4 text-sky-400" />
              <span>Direct Peer-to-Peer</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <BookOpen className="w-4 h-4 text-purple-400" />
              <span>20+ Categories</span>
            </div>
          </div>

        </div>
      </section>

      {/* Category Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
              Explore Top Categories
            </h2>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Find course books, medical reference manuals, board guides, and bestsellers
            </p>
          </div>
          <button
            onClick={() => navigateTo('search')}
            className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
          >
            <span>View All Categories</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((category) => (
            <CategoryCard key={category.id} category={category} />
          ))}
        </div>
      </section>

      {/* Recently Added Books Section */}
      <section className="space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
          <div>
            <div className="flex items-center gap-2">
              <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping" />
              <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 tracking-tight">
                Recently Added Books
              </h2>
            </div>
            <p className="text-sm text-slate-500 font-medium mt-1">
              Fresh listings posted by students and readers nearby
            </p>
          </div>
          <button
            onClick={() => navigateTo('search')}
            className="text-sm font-bold text-blue-600 hover:text-blue-700 flex items-center gap-1 group"
          >
            <span>Browse All {books.length} Listings</span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-5">
          {recentBooks.map((book) => (
            <BookCard key={book.id} book={book} />
          ))}
        </div>
      </section>

      {/* How It Works Banner */}
      <section className="bg-gradient-to-r from-blue-50 to-indigo-50/50 rounded-3xl p-8 border border-blue-100 space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h3 className="text-2xl font-bold text-slate-900">How BookBridge Works</h3>
          <p className="text-sm text-slate-600 mt-1">Simple 3-step local book exchange for everyone</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 bg-blue-100 text-blue-600 font-black rounded-xl mx-auto flex items-center justify-center text-lg">
              1
            </div>
            <h4 className="font-bold text-slate-800">Search Nearby</h4>
            <p className="text-xs text-slate-500">Filter by category, price, or college area to locate books near you.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 bg-emerald-100 text-emerald-600 font-black rounded-xl mx-auto flex items-center justify-center text-lg">
              2
            </div>
            <h4 className="font-bold text-slate-800">Contact Seller Directly</h4>
            <p className="text-xs text-slate-500">Call, email, or chat directly with the seller. No middleman fees.</p>
          </div>

          <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-sm text-center space-y-3">
            <div className="w-12 h-12 bg-purple-100 text-purple-600 font-black rounded-xl mx-auto flex items-center justify-center text-lg">
              3
            </div>
            <h4 className="font-bold text-slate-800">Meet & Exchange</h4>
            <p className="text-xs text-slate-500">Meet in a safe campus spot, inspect the book, and hand over cash or UPI.</p>
          </div>
        </div>
      </section>

    </div>
  );
}
