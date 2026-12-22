import React, { useCallback, useEffect, useState } from 'react';
import { useApp } from '../context/AppContext';
import { MessageCircle, Send, ArrowLeft, BookOpen, RefreshCw } from 'lucide-react';

export default function MessagesPage() {
  const { isLoggedIn, setAuthModalMode, showToast, currentUser } = useApp();
  const [conversations, setConversations] = useState([]);
  const [selected, setSelected] = useState(null);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(true);
  const [sending, setSending] = useState(false);

  const loadConversations = useCallback(async () => {
    try {
      const response = await fetch('/api/messages');
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to load inbox');
      setConversations(data.conversations || []);
    } catch (error) { showToast(error.message, 'error'); }
    finally { setLoading(false); }
  }, [showToast]);

  const loadMessages = useCallback(async (conversationId) => {
    try {
      const response = await fetch('/api/messages?conversationId=' + encodeURIComponent(conversationId));
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to load conversation');
      setMessages(data.messages || []);
    } catch (error) { showToast(error.message, 'error'); }
  }, [showToast]);

  useEffect(() => {
    if (!isLoggedIn) { setLoading(false); return; }
    loadConversations();
  }, [isLoggedIn, loadConversations]);

  useEffect(() => {
    if (!selected) return;
    loadMessages(selected.id);
  }, [selected, loadMessages]);

  const sendMessage = async (event) => {
    event.preventDefault();
    if (!draft.trim() || !selected || sending) return;
    setSending(true);
    try {
      const response = await fetch('/api/messages', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ conversationId: selected.id, message: draft.trim() })
      });
      const data = await response.json();
      if (!response.ok) throw new Error(data.error || 'Unable to send message');
      setMessages((previous) => [...previous, { ...data.message, sender_name: currentUser.name }]);
      setDraft('');
      loadConversations();
    } catch (error) { showToast(error.message, 'error'); }
    finally { setSending(false); }
  };

  if (!isLoggedIn) return (
    <div className="max-w-xl mx-auto bg-white rounded-3xl p-10 text-center border border-slate-100 shadow-sm">
      <MessageCircle className="w-12 h-12 text-blue-500 mx-auto mb-4" />
      <h1 className="text-2xl font-black text-slate-900">Your messages</h1>
      <p className="text-sm text-slate-500 mt-2 mb-6">Log in to see conversations with buyers and sellers.</p>
      <button onClick={() => setAuthModalMode('login')} className="px-6 py-3 bg-blue-600 text-white rounded-xl font-bold">Log in</button>
    </div>
  );

  return (
    <div className="max-w-6xl mx-auto pb-16 animate-fade-in">
      <div className="mb-6">
        <h1 className="text-3xl font-black text-slate-900">Messages</h1>
        <p className="text-sm text-slate-500 mt-1">Talk directly with students buying or selling books.</p>
      </div>
      <div className="bg-white border border-slate-100 rounded-3xl shadow-sm overflow-hidden min-h-[560px] grid md:grid-cols-[320px_1fr]">
        <aside className={`border-r border-slate-100 ${selected ? 'hidden md:block' : 'block'}`}>
          <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
            <h2 className="font-extrabold text-slate-800">Inbox</h2>
            <button onClick={loadConversations} className="p-2 rounded-lg hover:bg-slate-100" aria-label="Refresh inbox"><RefreshCw className="w-4 h-4" /></button>
          </div>
          {loading ? <p className="p-6 text-sm text-slate-400">Loading conversations…</p> :
            conversations.length === 0 ? <div className="p-7 text-center"><MessageCircle className="w-9 h-9 text-slate-300 mx-auto mb-3" /><p className="text-sm font-bold text-slate-600">No messages yet</p><p className="text-xs text-slate-400 mt-1">When you contact a seller or a buyer messages you, the conversation appears here.</p></div> :
            <div className="divide-y divide-slate-100">
              {conversations.map((conversation) => (
                <button key={conversation.id} onClick={() => setSelected(conversation)} className={`w-full text-left p-4 hover:bg-blue-50/60 transition-colors ${selected?.id === conversation.id ? 'bg-blue-50' : ''}`}>
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center shrink-0"><BookOpen className="w-5 h-5" /></div>
                    <div className="min-w-0 flex-1">
                      <p className="text-sm font-bold text-slate-800 truncate">{conversation.other_name}</p>
                      <p className="text-xs text-blue-600 font-semibold truncate">{conversation.book_title}</p>
                      <p className="text-xs text-slate-500 truncate mt-1">{conversation.last_message || 'Conversation started'}</p>
                    </div>
                  </div>
                </button>
              ))}
            </div>}
        </aside>
        <section className={`${selected ? 'block' : 'hidden md:flex'} flex-col min-w-0`}>
          {selected ? <>
            <div className="px-4 sm:px-6 py-4 border-b border-slate-100 flex items-center gap-3">
              <button onClick={() => setSelected(null)} className="md:hidden p-2 rounded-lg hover:bg-slate-100" aria-label="Back to inbox"><ArrowLeft className="w-5 h-5" /></button>
              <div className="min-w-0"><p className="font-extrabold text-slate-900">{selected.other_name}</p><p className="text-xs text-slate-500 truncate">Regarding: {selected.book_title}</p></div>
            </div>
            <div className="flex-1 p-4 sm:p-6 space-y-3 overflow-y-auto max-h-[430px]">
              {messages.map((message) => {
                const mine = message.sender_id === currentUser.id;
                return <div key={message.id} className={`flex ${mine ? 'justify-end' : 'justify-start'}`}><div className={`max-w-[85%] rounded-2xl px-4 py-3 ${mine ? 'bg-blue-600 text-white rounded-br-md' : 'bg-slate-100 text-slate-800 rounded-bl-md'}`}><p className="text-[11px] font-bold opacity-75 mb-1">{mine ? 'You' : message.sender_name}</p><p className="text-sm whitespace-pre-wrap break-words">{message.body}</p><p className="text-[10px] opacity-60 mt-2">{new Date(message.created_at).toLocaleString()}</p></div></div>;
              })}
              {messages.length === 0 && <p className="text-sm text-slate-400 text-center py-10">No messages in this conversation yet.</p>}
            </div>
            <form onSubmit={sendMessage} className="p-4 border-t border-slate-100 flex gap-2">
              <input value={draft} onChange={(event) => setDraft(event.target.value)} maxLength={2000} placeholder="Write a message…" className="flex-1 min-w-0 px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl text-sm outline-none focus:ring-2 focus:ring-blue-500/20" />
              <button disabled={!draft.trim() || sending} className="px-4 py-3 bg-blue-600 hover:bg-blue-700 disabled:opacity-50 text-white rounded-xl font-bold flex items-center gap-2"><Send className="w-4 h-4" /><span className="hidden sm:inline">Send</span></button>
            </form>
          </> : <div className="hidden md:flex flex-1 items-center justify-center text-center p-8"><div><MessageCircle className="w-14 h-14 text-slate-200 mx-auto mb-4" /><p className="font-bold text-slate-600">Select a conversation</p><p className="text-sm text-slate-400 mt-1">Your messages will appear here.</p></div></div>}
        </section>
      </div>
    </div>
  );
}
