import { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { BOT_KNOWLEDGE, GREETING, FALLBACK_ANSWER, findAnswer } from '../../utils/botKnowledge';

export default function ChatBot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [typing, setTyping] = useState(false);
  const [showWelcome, setShowWelcome] = useState(false);
  const scrollRef = useRef(null);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open && messages.length === 0) {
      setMessages([{ id: 'greeting', from: 'bot', text: GREETING }]);
    }
  }, [open, messages.length]);

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [messages, typing]);

  useEffect(() => {
    if (open && inputRef.current) setTimeout(() => inputRef.current?.focus(), 100);
  }, [open]);

  useEffect(() => {
    const dismissed = localStorage.getItem('cms_chat_welcome_dismissed');
    const autoOpened = localStorage.getItem('cms_chat_auto_opened');
    if (dismissed || autoOpened) return;

    const t1 = setTimeout(() => setShowWelcome(true), 3000);
    const t2 = setTimeout(() => {
      if (!localStorage.getItem('cms_chat_welcome_dismissed')) {
        setOpen(true);
        localStorage.setItem('cms_chat_auto_opened', 'true');
        setShowWelcome(false);
      }
    }, 45000);

    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  const dismissWelcome = () => {
    setShowWelcome(false);
    localStorage.setItem('cms_chat_welcome_dismissed', 'true');
  };

  const pushMessage = (from, text, link, linkLabel) => {
    setMessages((prev) => [...prev, { id: `${from}-${Date.now()}-${Math.random()}`, from, text, link, linkLabel }]);
  };

  const handleUserMessage = (text) => {
    if (!text.trim()) return;
    pushMessage('user', text);
    setInput('');
    setTyping(true);
    setTimeout(() => {
      const match = findAnswer(text);
      if (match) pushMessage('bot', match.answer, match.link, match.linkLabel);
      else pushMessage('bot', FALLBACK_ANSWER, '/contact', 'Open contact page →');
      setTyping(false);
    }, 600 + Math.random() * 400);
  };

  const handleSubmit = (e) => { e.preventDefault(); handleUserMessage(input); };

  const handleSuggested = (question) => {
    const entry = BOT_KNOWLEDGE.find((k) => k.question === question);
    if (!entry) return;
    pushMessage('user', question);
    setTyping(true);
    setTimeout(() => { pushMessage('bot', entry.answer, entry.link, entry.linkLabel); setTyping(false); }, 500);
  };

  const resetConversation = () => {
    setMessages([{ id: 'greeting', from: 'bot', text: GREETING }]);
    setInput('');
  };

  if (!open) {
    return (
      <div className="fixed bottom-6 right-6 z-40 flex flex-col items-end gap-2">
        {showWelcome && (
          <div className="relative bg-[#0D1117] border border-[#00F0C8]/40 rounded-xl shadow-2xl p-4 max-w-[260px] text-sm text-[#E6EDF3] animate-fade-in">
            <button onClick={dismissWelcome} className="absolute top-2 right-2 text-[#8B98A5] hover:text-[#FF6B6B] text-xs" aria-label="Dismiss">✕</button>
            <p className="pr-4 leading-relaxed">
              👋 <strong className="text-[#00F0C8]">Need help?</strong><br />
              Ask me anything about our services, pricing, or booking.
            </p>
            <div className="absolute -bottom-1.5 right-6 w-3 h-3 bg-[#0D1117] border-r border-b border-[#00F0C8]/40 rotate-45" />
          </div>
        )}
        <button
          onClick={() => { setOpen(true); dismissWelcome(); }}
          className="relative flex items-center gap-2 px-5 py-3 rounded-full bg-[#00F0C8] text-[#050810] shadow-[0_0_30px_rgba(0,240,200,0.5)] hover:shadow-[0_0_40px_rgba(0,240,200,0.8)] hover:scale-105 transition-all"
          aria-label="Open help assistant"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
            <path d="M8 10h8M8 14h5M21 12c0 4.97-4.03 9-9 9-1.6 0-3.1-.4-4.4-1.2L3 21l1.2-4.6C3.4 15.1 3 13.6 3 12c0-4.97 4.03-9 9-9s9 4.03 9 9z" />
          </svg>
          <span className="font-bold text-sm uppercase tracking-wider hidden sm:inline">Need Help?</span>
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-6 right-6 z-40 w-[92vw] max-w-sm h-[80vh] max-h-[600px] flex flex-col bg-[#0D1117] border border-[#00F0C8]/40 rounded-2xl shadow-2xl overflow-hidden" role="dialog" aria-label="Chat assistant">
      <div className="flex items-center justify-between px-4 py-3 bg-[#050810] border-b border-[#00F0C8]/30">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-full bg-[#00F0C8]/20 flex items-center justify-center">
            <span className="text-[#00F0C8] text-sm font-bold">CMS</span>
          </div>
          <div>
            <p className="text-sm font-bold text-[#E6EDF3]">CMS Techub Assistant</p>
            <p className="text-xs text-[#4DD086] flex items-center gap-1">
              <span className="w-1.5 h-1.5 rounded-full bg-[#4DD086]"></span>
              Online · replies instantly
            </p>
          </div>
        </div>
        <div className="flex items-center gap-1">
          <button onClick={resetConversation} className="text-xs text-[#8B98A5] hover:text-[#00F0C8] px-2 py-1" title="Start over">Reset</button>
          <button onClick={() => setOpen(false)} className="text-[#8B98A5] hover:text-[#FF6B6B] px-2 py-1 text-lg" aria-label="Close">✕</button>
        </div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-4 space-y-3">
        {messages.map((m) => (
          <div key={m.id} className={`flex ${m.from === 'user' ? 'justify-end' : 'justify-start'}`}>
            <div className={`max-w-[85%] px-4 py-2 rounded-2xl text-sm leading-relaxed ${
              m.from === 'user'
                ? 'bg-[#00F0C8] text-[#050810] rounded-br-sm'
                : 'bg-[#161B22] text-[#E6EDF3] border border-[#00F0C8]/20 rounded-bl-sm'
            }`}>
              <p>{m.text}</p>
              {m.link && m.linkLabel && (
                <Link to={m.link} onClick={() => setOpen(false)} className="inline-block mt-2 text-xs font-bold uppercase tracking-wider text-[#00F0C8] hover:underline">{m.linkLabel}</Link>
              )}
            </div>
          </div>
        ))}
        {typing && (
          <div className="flex justify-start">
            <div className="bg-[#161B22] border border-[#00F0C8]/20 px-4 py-3 rounded-2xl rounded-bl-sm">
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-[#00F0C8] animate-bounce" style={{ animationDelay: '0ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#00F0C8] animate-bounce" style={{ animationDelay: '150ms' }}></span>
                <span className="w-2 h-2 rounded-full bg-[#00F0C8] animate-bounce" style={{ animationDelay: '300ms' }}></span>
              </div>
            </div>
          </div>
        )}
      </div>

      {messages.length <= 1 && (
        <div className="px-4 pb-3">
          <p className="text-xs text-[#8B98A5] mb-2 uppercase tracking-wider">Quick questions:</p>
          <div className="flex flex-wrap gap-2">
            {BOT_KNOWLEDGE.slice(0, 4).map((k) => (
              <button key={k.id} onClick={() => handleSuggested(k.question)} className="text-xs px-3 py-1.5 bg-[#161B22] border border-[#00F0C8]/30 text-[#00F0C8] rounded-full hover:bg-[#00F0C8]/10 transition">{k.question}</button>
            ))}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="p-3 border-t border-[#00F0C8]/30 bg-[#050810]">
        <div className="flex gap-2">
          <input ref={inputRef} type="text" value={input} onChange={(e) => setInput(e.target.value)} placeholder="Type your question..." className="flex-1 px-3 py-2 bg-[#161B22] border border-[#00F0C8]/30 rounded-lg text-[#E6EDF3] text-sm focus:border-[#00F0C8] outline-none" aria-label="Message input" />
          <button type="submit" disabled={!input.trim() || typing} className="px-4 py-2 bg-[#00F0C8] text-[#050810] rounded-lg font-bold disabled:opacity-50 hover:bg-[#00A88C] transition" aria-label="Send message">Send</button>
        </div>
      </form>
    </div>
  );
}
