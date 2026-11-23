import React, { useState } from 'react';
import { useApp } from '../context/AppContext';
import EditProfileModal from '../components/profile/EditProfileModal';
import { User, Mail, Phone, GraduationCap, MapPin, Calendar, Edit3, LogOut, BookCheck, Heart, Sparkles, ShieldCheck } from 'lucide-react';

export default function ProfilePage() {
  const { currentUser, books, wishlist, logoutUser, navigateTo } = useApp();
  const [editProfileOpen, setEditProfileOpen] = useState(false);

  const myActiveListings = books.filter((b) => b.isUserListing && b.status === 'Active');
  const mySoldListings = books.filter((b) => b.isUserListing && b.status === 'Sold');

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16 animate-fade-in">
      
      {/* Profile Header Card */}
      <div className="bg-white rounded-3xl p-6 sm:p-10 border border-slate-100 shadow-sm space-y-8">
        
        <div className="flex flex-col sm:flex-row items-center sm:items-start gap-6 pb-8 border-b border-slate-100 text-center sm:text-left">
          
          {/* Avatar */}
          <div className="relative">
            <img
              src={currentUser.avatar}
              alt={currentUser.name}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover border-4 border-white shadow-xl ring-4 ring-blue-500/10"
            />
            <span className="absolute bottom-1 right-1 p-1.5 bg-emerald-500 text-white rounded-full border-2 border-white shadow-sm" title="Active Account">
              <ShieldCheck className="w-4 h-4" />
            </span>
          </div>

          {/* Details */}
          <div className="flex-1 space-y-2">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h1 className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight">
                  {currentUser.name}
                </h1>
                <p className="text-xs sm:text-sm font-semibold text-blue-600">
                  Verified Student Seller & Reader
                </p>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-center gap-2">
                <button
                  onClick={() => setEditProfileOpen(true)}
                  className="px-4 py-2 bg-blue-50 hover:bg-blue-100 text-blue-600 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 border border-blue-200"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                  Edit Profile
                </button>

                <button
                  onClick={logoutUser}
                  className="px-4 py-2 bg-slate-100 hover:bg-rose-50 text-slate-700 hover:text-rose-600 text-xs font-bold rounded-xl transition-colors flex items-center gap-1.5 border border-slate-200"
                >
                  <LogOut className="w-3.5 h-3.5" />
                  Logout
                </button>
              </div>
            </div>

            <div className="pt-3 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-600 font-medium">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{currentUser.email}</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{currentUser.phone}</span>
              </div>
              <div className="flex items-center gap-2">
                <GraduationCap className="w-4 h-4 text-blue-500 shrink-0" />
                <span>{currentUser.college}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
                <span>Area: <strong className="text-slate-800">{currentUser.area}</strong></span>
              </div>
            </div>
          </div>

        </div>

        {/* Account Activity Stats */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          
          <div 
            onClick={() => navigateTo('my-listings')}
            className="p-5 bg-blue-50/60 rounded-2xl border border-blue-100 cursor-pointer hover:bg-blue-50 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Active Listings</span>
              <BookCheck className="w-5 h-5 text-blue-600 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-3xl font-black text-slate-900">{myActiveListings.length}</p>
            <p className="text-[11px] text-blue-600 font-semibold mt-1">Manage listed books →</p>
          </div>

          <div 
            onClick={() => navigateTo('my-listings')}
            className="p-5 bg-emerald-50/60 rounded-2xl border border-emerald-100 cursor-pointer hover:bg-emerald-50 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Books Sold</span>
              <Sparkles className="w-5 h-5 text-emerald-600 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-3xl font-black text-slate-900">{mySoldListings.length}</p>
            <p className="text-[11px] text-emerald-600 font-semibold mt-1">View transaction history →</p>
          </div>

          <div 
            onClick={() => navigateTo('wishlist')}
            className="p-5 bg-rose-50/60 rounded-2xl border border-rose-100 cursor-pointer hover:bg-rose-50 transition-all group"
          >
            <div className="flex items-center justify-between mb-2">
              <span className="text-xs font-bold text-slate-500 uppercase tracking-wider">Wishlist</span>
              <Heart className="w-5 h-5 text-rose-500 fill-rose-500 group-hover:scale-110 transition-transform" />
            </div>
            <p className="text-3xl font-black text-slate-900">{wishlist.length}</p>
            <p className="text-[11px] text-rose-600 font-semibold mt-1">View saved books →</p>
          </div>

        </div>

      </div>

      {/* Edit Profile Modal */}
      <EditProfileModal
        isOpen={editProfileOpen}
        onClose={() => setEditProfileOpen(false)}
      />

    </div>
  );
}
