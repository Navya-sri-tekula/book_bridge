import React, { useEffect, useState } from 'react';
import Modal from '../common/Modal';
import { useApp } from '../../context/AppContext';
import { Phone, Mail, MapPin, Building2, Send, MessageSquare, CheckCircle, ShieldAlert } from 'lucide-react';

export default function ContactModal({ book, onClose }) {
  const { showToast, isLoggedIn, setAuthModalMode, navigateTo } = useApp();
  const [message, setMessage] = useState(`Hi ${book?.sellerName || 'Seller'}, I am interested in buying your book "${book?.title}". Is it still available near ${book?.area}?`);
  const [sent, setSent] = useState(false);

  useEffect(() => {
    if (!book) return;
    setMessage(`Hi ${book.sellerName || 'Seller'}, I am interested in buying your book "${book.title}". Is it still available near ${book.area}?`);
    setSent(false);
  }, [book?.id]);

  if (!book) return null;

  const handleSendMessage = async (e) => {
    e.preventDefault();
    if (!isLoggedIn) {
      setAuthModalMode('login');
      showToast('Please log in to message the seller', 'info');
      return;
    }
    try {
      const response = await fetch('/api/messages', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ bookId: book.id, message })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to send message');
      setSent(true);
      showToast('Message sent to the seller!', 'success');
      setTimeout(() => {
        onClose();
        navigateTo('messages');
      }, 900);
    } catch (error) {
      showToast(error.message, 'error');
    }
  };

  return (
    <Modal isOpen={!!book} onClose={onClose} title="Contact Book Seller" maxWidth="max-w-md">
      <div className="space-y-6">
        
        {/* Book summary card */}
        <div className="flex gap-3.5 p-3.5 bg-slate-50 rounded-xl border border-slate-100 items-center">
          <img
            src={book.images[0]}
            alt={book.title}
            className="w-14 h-18 object-cover rounded-lg shadow-xs"
          />
          <div>
            <h4 className="text-sm font-bold text-slate-800 line-clamp-1">{book.title}</h4>
            <p className="text-xs text-slate-500 font-medium">by {book.author}</p>
            <div className="flex items-center gap-2 mt-1">
              <span className="text-sm font-extrabold text-blue-600">₹{book.price}</span>
              <span className="text-[11px] font-semibold text-slate-500 bg-white px-2 py-0.5 rounded-md border border-slate-200">
                {book.condition}
              </span>
            </div>
          </div>
        </div>

        {/* Seller Info Box */}
        <div className="p-4 bg-blue-50/70 border border-blue-100 rounded-2xl space-y-3">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-sm">
                {book.sellerName ? book.sellerName.charAt(0) : 'S'}
              </div>
              <div>
                <h4 className="text-sm font-bold text-slate-900">{book.sellerName}</h4>
                <p className="text-xs text-blue-600 font-semibold">Verified Student Seller</p>
              </div>
            </div>
            <span className="px-2.5 py-1 bg-white text-emerald-600 border border-emerald-200 rounded-full text-[11px] font-bold">
              Direct Contact
            </span>
          </div>

          <div className="pt-2 border-t border-blue-100/80 space-y-2 text-xs text-slate-600">
            <div className="flex items-center gap-2">
              <Building2 className="w-4 h-4 text-blue-500 shrink-0" />
              <span>{book.sellerCollege || 'Campus Local'}</span>
            </div>
            <div className="flex items-center gap-2">
              <MapPin className="w-4 h-4 text-blue-500 shrink-0" />
              <span>Area: <strong className="text-slate-800">{book.area}</strong></span>
            </div>
          </div>
        </div>

        {/* Quick Contact Buttons */}
        <div className="grid grid-cols-2 gap-2">
          <a
            href={`tel:${book.sellerPhone}`}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
          >
            <Phone className="w-4 h-4" />
            Call Seller
          </a>
          <a
            href={`mailto:${book.sellerEmail}?subject=BookBridge Inquiry: ${encodeURIComponent(book.title)}`}
            className="flex items-center justify-center gap-2 px-3 py-2.5 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs rounded-xl transition-colors shadow-xs"
          >
            <Mail className="w-4 h-4" />
            Email Seller
          </a>
        </div>

        {/* Persistent in-app message form */}
        <form onSubmit={handleSendMessage} className="space-y-3 pt-2 border-t border-slate-100">
          <label className="block text-xs font-bold text-slate-700 flex items-center gap-1.5">
            <MessageSquare className="w-4 h-4 text-blue-600" />
            Send In-App Direct Message
          </label>

          {sent ? (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl border border-emerald-200 text-center text-xs font-bold flex items-center justify-center gap-2">
              <CheckCircle className="w-5 h-5 text-emerald-600" />
              Message saved for {book.sellerName}!
            </div>
          ) : (
            <>
              <textarea
                rows="3"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                className="w-full p-3 bg-slate-50 border border-slate-200 rounded-xl text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-blue-500/20 focus:bg-white resize-none"
                required
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-slate-900 hover:bg-slate-800 text-white text-xs font-bold rounded-xl transition-colors flex items-center justify-center gap-2"
              >
                <Send className="w-3.5 h-3.5" />
                Send Message
              </button>
            </>
          )}
        </form>

        {/* Security Safety Note */}
        <div className="p-3 bg-slate-100 rounded-xl flex items-start gap-2.5 text-[11px] text-slate-500">
          <ShieldAlert className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
          <p>
            <strong>Safety Tip:</strong> Meet in well-lit public areas like campus libraries or cafeterias. BookBridge does not handle online payments.
          </p>
        </div>

      </div>
    </Modal>
  );
}
