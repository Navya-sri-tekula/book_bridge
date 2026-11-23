import React from 'react';
import { useApp } from '../../context/AppContext';
import { BookOpen, Heart, Mail, Phone, MapPin, ShieldCheck, HelpCircle } from 'lucide-react';

export default function Footer() {
  const { navigateTo } = useApp();

  return (
    <footer className="bg-slate-900 text-slate-400 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-slate-800">
          
          {/* Brand Info */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-9 h-9 rounded-xl bg-blue-600 text-white flex items-center justify-center font-bold">
                <BookOpen className="w-5 h-5" />
              </div>
              <span className="text-2xl font-black tracking-tight text-white">
                Book<span className="text-blue-500">Bridge</span>
              </span>
            </div>
            <p className="text-sm text-slate-400 leading-relaxed max-w-sm">
              Connecting students, book lovers, and readers locally to exchange second-hand books affordably. Direct contact, zero platform fees, and eco-friendly reading!
            </p>
            <div className="flex items-center gap-3 pt-2">
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold text-emerald-400 flex items-center gap-1.5 border border-slate-700">
                <ShieldCheck className="w-3.5 h-3.5" /> Direct Local Contact
              </span>
              <span className="px-3 py-1 bg-slate-800 rounded-full text-xs font-semibold text-blue-400 flex items-center gap-1.5 border border-slate-700">
                <HelpCircle className="w-3.5 h-3.5" /> 100% Free Peer-to-Peer
              </span>
            </div>
          </div>

          {/* Quick Navigation */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Quick Links</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigateTo('home')} className="hover:text-blue-400 transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('search')} className="hover:text-blue-400 transition-colors">
                  Explore All Books
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('sell')} className="hover:text-blue-400 transition-colors">
                  Sell Your Books
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('wishlist')} className="hover:text-blue-400 transition-colors">
                  Saved Wishlist
                </button>
              </li>
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Top Categories</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <button onClick={() => navigateTo('search', { category: 'Engineering' })} className="hover:text-blue-400 transition-colors">
                  Engineering Textbooks
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('search', { category: 'Medical' })} className="hover:text-blue-400 transition-colors">
                  Medical & Anatomy
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('search', { category: 'School' })} className="hover:text-blue-400 transition-colors">
                  NCERT & School Guides
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('search', { category: 'Competitive Exams' })} className="hover:text-blue-400 transition-colors">
                  JEE, NEET & UPSC Exams
                </button>
              </li>
              <li>
                <button onClick={() => navigateTo('search', { category: 'Novels' })} className="hover:text-blue-400 transition-colors">
                  Fiction & Self-Help Novels
                </button>
              </li>
            </ul>
          </div>

          {/* Contact & Support */}
          <div>
            <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Contact & Safety</h4>
            <ul className="space-y-3 text-sm">
              <li className="flex items-center gap-2.5">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>support@bookbridge.local</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>+91 (800) BOOK-BRIDGE</span>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                <span>University Campus Hubs</span>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <p>© 2026 BookBridge. Built for students & readers everywhere.</p>
          
          <div className="flex items-center gap-6 text-slate-400">
            <a href="#about" onClick={(e) => { e.preventDefault(); alert("BookBridge connects local book buyers & sellers directly without intermediary fees."); }} className="hover:text-white transition-colors">About Us</a>
            <a href="#privacy" onClick={(e) => { e.preventDefault(); alert("Privacy Policy: BookBridge only shares contact info voluntarily provided by book sellers."); }} className="hover:text-white transition-colors">Privacy Policy</a>
            <a href="#terms" onClick={(e) => { e.preventDefault(); alert("Terms of Service: BookBridge does not process payments or guarantee delivery. Always meet in safe public campus areas."); }} className="hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>

      </div>
    </footer>
  );
}
