import React, { useEffect, useRef, useState } from 'react';

type Message = { id: string; from: 'user' | 'bot'; text: string };

// Dummy AI responses for simulation
const dummyResponses = [
  "That's interesting! Tell me more.",
  "I understand. How can I help you with that?",
  "Great question! Let me think about that...",
  "I'm here to assist you. What else would you like to know?",
  "Thanks for sharing! Is there anything specific you need help with?",
  "I see. Would you like me to explain more about our services?",
  "Absolutely! I can help you with that.",
  "That's a common question. Let me provide some information.",
  "I'd be happy to help! Could you provide more details?",
  "Excellent! Let's explore this together.",
];

const Chatbot = () => {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: 'bot-welcome', from: 'bot', text: "Hi! I'm your AI assistant. How can I help you today?" },
  ]);
  const [input, setInput] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const listRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll to latest message
  useEffect(() => {
    const el = listRef.current;
    if (!el) return;
    setTimeout(() => {
      el.scrollTop = el.scrollHeight;
    }, 100);
  }, [messages, open]);

  const getRandomResponse = () => {
    return dummyResponses[Math.floor(Math.random() * dummyResponses.length)];
  };

  const send = () => {
    const text = input.trim();
    if (!text) return;

    const userMsg: Message = { id: `user-${Date.now()}`, from: 'user', text };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setIsTyping(true);

    // Simulate AI "thinking" and responding after a delay
    setTimeout(() => {
      setIsTyping(false);
      const botResponse: Message = {
        id: `bot-${Date.now()}`,
        from: 'bot',
        text: getRandomResponse(),
      };
      setMessages((m) => [...m, botResponse]);
    }, 1000 + Math.random() * 1000);
  };

  const onKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      send();
    }
  };

  return (
    <div style={{ position: 'fixed', bottom: 24, right: 24 }} className='z-40'>
      {/* Chat window */}
      <div
        className={`transform-gpu transition-all duration-300 ease-in-out origin-bottom-right ${
          open
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-4 scale-95 pointer-events-none'
        }`}
        aria-hidden={!open}
        style={{ marginBottom: '12px' }}
      >
        <div 
          className="w-80 sm:w-96 bg-white rounded-3xl overflow-hidden border-2 border-green-100"
          style={{ boxShadow: '0 25px 50px -12px rgba(16, 185, 129, 0.25), 0 0 0 1px rgba(16, 185, 129, 0.05)' }}
        >
          {/* Header */}
          <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-br from-green-600 via-green-500 to-emerald-500 text-white relative overflow-hidden">
            <div className="absolute inset-0 bg-gradient-to-r from-white/0 via-white/10 to-white/0 animate-pulse"></div>
            <div className="flex items-center gap-3 relative z-10">
              <div className="w-11 h-11 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center font-bold text-xl shadow-lg">
                🤖
              </div>
              <div>
                <div className="font-bold text-base">AI Assistant</div>
                <div className="text-xs opacity-95 flex items-center gap-1.5">
                  <span className="w-2 h-2 bg-green-200 rounded-full animate-pulse shadow-sm"></span>
                  Always Online
                </div>
              </div>
            </div>
            <button
              aria-label="Close chat"
              onClick={() => setOpen(false)}
              className="p-2 rounded-xl hover:bg-white/20 transition-all duration-200 backdrop-blur-sm relative z-10"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 20 20"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path
                  d="M15 5L5 15M5 5L15 15"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                />
              </svg>
            </button>
          </div>

          {/* Messages */}
          <div
            ref={listRef}
            className="px-4 py-4 h-80 overflow-y-auto space-y-3.5 bg-gradient-to-b from-green-50/50 to-white"
          >
            {messages.map((m) => (
              <div
                key={m.id}
                className={`flex ${m.from === 'bot' ? 'justify-start' : 'justify-end'} animate-in fade-in slide-in-from-bottom-2 duration-300`}
              >
                <div
                  className={`px-4 py-3 rounded-2xl max-w-[80%] ${
                    m.from === 'bot'
                      ? 'bg-white text-gray-800 shadow-md border border-green-100'
                      : 'bg-gradient-to-r from-green-600 to-emerald-500 text-white shadow-lg'
                  }`}
                  style={m.from === 'user' ? { boxShadow: '0 4px 6px -1px rgba(16, 185, 129, 0.3)' } : {}}
                >
                  <p className="text-sm leading-relaxed">{m.text}</p>
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="px-4 py-3 rounded-2xl bg-white text-gray-800 shadow-md border border-green-100">
                  <div className="flex gap-1.5">
                    <span className="w-2.5 h-2.5 bg-green-500 rounded-full animate-bounce"></span>
                    <span
                      className="w-2.5 h-2.5 bg-green-500 rounded-full animate-bounce"
                      style={{ animationDelay: '0.15s' }}
                    ></span>
                    <span
                      className="w-2.5 h-2.5 bg-green-500 rounded-full animate-bounce"
                      style={{ animationDelay: '0.3s' }}
                    ></span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Input */}
          <div className="px-4 py-4 bg-white border-t-2 border-green-50">
            <div className="flex items-center gap-2">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={onKeyDown}
                placeholder="Type your message..."
                disabled={isTyping}
                className="flex-1 px-4 py-3 border-2 border-green-200 rounded-xl text-sm outline-none focus:border-green-500 focus:ring-4 focus:ring-green-100 transition-all disabled:bg-gray-50 disabled:cursor-not-allowed"
              />
              <button
                onClick={send}
                disabled={!input.trim() || isTyping}
                className="px-5 py-3 bg-gradient-to-r from-green-600 to-emerald-500 text-white rounded-xl font-semibold hover:from-green-700 hover:to-emerald-600 transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-lg hover:shadow-xl hover:scale-105 active:scale-95"
              >
                <svg
                  width="20"
                  height="20"
                  viewBox="0 0 20 20"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M2 10L18 2L10 18L8 11L2 10Z"
                    fill="currentColor"
                  />
                </svg>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Floating toggle button */}
      <button
        aria-label="Toggle chat"
        onClick={() => setOpen((s) => !s)}
        className="fixed bottom-6 right-6 w-16 h-16 rounded-full flex items-center justify-center text-white shadow-2xl hover:scale-110 active:scale-95 transition-transform duration-200"
        style={{
          background: 'linear-gradient(135deg, #10b981, #059669)',
          border: 'none',
          boxShadow: '0 10px 40px rgba(16, 185, 129, 0.4), 0 0 20px rgba(16, 185, 129, 0.2)',
        }}
      >
        {open ? (
          <svg
            width="26"
            height="26"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M19 9L12 16L5 9"
              stroke="white"
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        ) : (
          <svg
            width="28"
            height="28"
            viewBox="0 0 24 24"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z"
              fill="white"
            />
          </svg>
        )}
      </button>
    </div>
  );
};

export default Chatbot;