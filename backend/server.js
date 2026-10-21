import { useEffect, useRef, useState } from 'react';
import { useSelector } from 'react-redux';
import axios from 'axios';
import { Link } from 'react-router-dom';
import { MessageCircle, Send, ArrowLeft, ShieldCheck } from 'lucide-react';

export default function SupportChat() {
  const { userInfo } = useSelector((state) => state.auth);
  const [messages, setMessages] = useState([]);
  const [draft, setDraft] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetching, setFetching] = useState(false);
  const messagesEndRef = useRef(null);

  const loadMessages = async () => {
    if (!userInfo) return;

    try {
      setFetching(true);
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };
      const response = await axios.get('/api/chat/history', config);
      setMessages(response.data);
    } catch (error) {
      console.error('Error loading support chat:', error);
    } finally {
      setFetching(false);
    }
  };

  useEffect(() => {
    if (!userInfo) return;

    loadMessages();
    const intervalId = setInterval(loadMessages, 15000);
    return () => clearInterval(intervalId);
  }, [userInfo]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const handleSendMessage = async (event) => {
    event.preventDefault();

    if (!draft.trim() || !userInfo) return;

    try {
      setLoading(true);
      const config = {
        headers: { Authorization: `Bearer ${userInfo.token}` },
      };

      const response = await axios.post(
        '/api/chat/send',
        { text: draft },
        config
      );

      setMessages((prev) => [...prev, response.data]);
      setDraft('');
    } catch (error) {
      alert(error.response?.data?.message || 'Unable to send your message right now.');
    } finally {
      setLoading(false);
    }
  };

  if (!userInfo) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center">
        <div className="rounded-3xl border border-dark-200 bg-white p-10 shadow-sm dark:border-dark-800 dark:bg-dark-900">
          <MessageCircle className="mx-auto mb-4 h-14 w-14 text-brand-500" />
          <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white">Support Chat</h1>
          <p className="mt-3 text-sm text-dark-500 dark:text-dark-400">
            Sign in to start a live chat with our support team.
          </p>
          <div className="mt-6 flex justify-center gap-3">
            <Link to="/login" className="rounded-full bg-brand-500 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-600">
              Login
            </Link>
            <Link to="/register" className="rounded-full border border-dark-200 px-5 py-2.5 text-sm font-semibold text-dark-700 hover:border-brand-500 hover:text-brand-500 dark:border-dark-700 dark:text-dark-200">
              Create Account
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-5xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-6 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/contact" className="rounded-full border border-dark-200 p-2 text-dark-700 transition hover:border-brand-500 hover:text-brand-500 dark:border-dark-700 dark:text-dark-200">
            <ArrowLeft className="h-4 w-4" />
          </Link>
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-brand-500">Customer Support</p>
            <h1 className="text-3xl font-extrabold text-dark-900 dark:text-white">Live Chat</h1>
          </div>
        </div>
        <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-600 dark:bg-emerald-900/20 dark:text-emerald-400">
          <ShieldCheck className="h-3.5 w-3.5" />
          Online support
        </div>
      </div>

      <div className="overflow-hidden rounded-3xl border border-dark-200 bg-white shadow-sm dark:border-dark-800 dark:bg-dark-900">
        <div className="border-b border-dark-200 bg-dark-50 px-5 py-4 dark:border-dark-800 dark:bg-dark-950/40">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-bold text-dark-900 dark:text-white">FoodieExpress Support</p>
              <p className="text-xs text-dark-500 dark:text-dark-400">Typically replies in a few minutes.</p>
            </div>
            {fetching && <span className="text-xs text-brand-500">Refreshing…</span>}
          </div>
        </div>

        <div className="flex h-[500px] flex-col bg-gradient-to-b from-white to-brand-50/30 dark:from-dark-900 dark:to-dark-950">
          <div className="flex-1 space-y-4 overflow-y-auto p-5">
            {messages.length === 0 ? (
              <div className="flex h-full items-center justify-center text-center">
                <div>
                  <MessageCircle className="mx-auto mb-3 h-10 w-10 text-brand-500" />
                  <p className="text-sm text-dark-500 dark:text-dark-400">No messages yet. Send the first message and our team will help you.</p>
                </div>
              </div>
            ) : (
              messages.map((message) => {
                const isCurrentUser = message.sender?._id === userInfo._id || message.sender?.email === userInfo.email;

                return (
                  <div key={message._id || `${message.createdAt}-${message.text}`} className={`flex ${isCurrentUser ? 'justify-end' : 'justify-start'}`}>
                    <div className={`max-w-[80%] rounded-2xl px-4 py-3 shadow-sm ${isCurrentUser ? 'bg-brand-500 text-white' : 'bg-white text-dark-800 dark:bg-dark-800 dark:text-white'} `}>
                      <p className="mb-1 text-[10px] font-semibold uppercase tracking-[0.15em] opacity-80">
                        {isCurrentUser ? 'You' : message.senderRole === 'admin' ? 'Support' : message.sender?.name || 'Customer'}
                      </p>
                      <p className="text-sm leading-relaxed break-words">{message.text}</p>
                    </div>
                  </div>
                );
              })
            )}
            <div ref={messagesEndRef} />
          </div>

          <form onSubmit={handleSendMessage} className="border-t border-dark-200 bg-white p-4 dark:border-dark-800 dark:bg-dark-900">
            <div className="flex gap-3">
              <input
                type="text"
                value={draft}
                onChange={(event) => setDraft(event.target.value)}
                placeholder="Type your message..."
                className="flex-1 rounded-full border border-dark-200 bg-white px-4 py-3 text-sm text-dark-900 placeholder:text-dark-400 focus:border-brand-500 focus:outline-none dark:border-dark-700 dark:bg-dark-950 dark:text-white"
              />
              <button
                type="submit"
                disabled={loading || !draft.trim()}
                className="inline-flex items-center gap-2 rounded-full bg-brand-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-brand-600 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <Send className="h-4 w-4" />
                {loading ? 'Sending...' : 'Send'}
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
