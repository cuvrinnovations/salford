'use client';

import React, { useState, useRef, useEffect } from 'react';
import Image from 'next/image';
import {
  MessageSquare,
  X,
  Send,
  Loader2,
  Sparkles,
  ChevronDown,
  Building2,
  ShieldCheck,
  Bot
} from 'lucide-react';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const STARTER_PROMPTS = [
  { label: '⚡ NH-66 Supergrid', query: 'Tell me about the NH-66 Highway City Supergrid project' },
  { label: '🏗️ 30–60 Day Homes', query: 'How do Salford Smart Modular Homes work?' },
  { label: '👥 Board Leadership', query: 'Who are the Chairman and Board of Directors?' },
  { label: 'മലയാളത്തിൽ', query: 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിനെക്കുറിച്ച് മലയാളത്തിൽ വിശദീകരിക്കാമോ?' },
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content:
        'Greetings. I am the official AI Assistant for **Salford Multi-State Housing and Construction Cooperative Society Limited** (Ministry of Cooperation, Govt. of India • Reg: MSCS/CR/1691/2026).\n\nHow may I assist your inquiry regarding our NH-66 Highway Cities, Smart Modular Homes, or Cooperative Leadership today? (മലയാളത്തിലും ചോദിക്കാവുന്നതാണ്)',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Auto-scroll to bottom inside the chat container
  const scrollToBottom = () => {
    if (messagesContainerRef.current) {
      messagesContainerRef.current.scrollTo({
        top: messagesContainerRef.current.scrollHeight,
        behavior: 'smooth',
      });
    } else {
      messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  };

  useEffect(() => {
    if (isOpen) {
      // Small timeout to ensure DOM layout has rendered
      const timer = setTimeout(() => {
        scrollToBottom();
      }, 50);
      return () => clearTimeout(timer);
    }
  }, [messages, isOpen]);

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputValue).trim();
    if (!query || isTyping) return;

    const userMsg: Message = {
      id: `msg-${Date.now()}`,
      role: 'user',
      content: query,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue('');
    setIsTyping(true);

    try {
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: [...messages, userMsg].map((m) => ({
            role: m.role,
            content: m.content,
          })),
        }),
      });

      const data = await res.json();
      const replyContent =
        data.reply ||
        'Thank you for your inquiry. For specific statutory filings, please reach out directly to the Salford Secretariat at corporate@salford.org.';

      const botMsg: Message = {
        id: `bot-${Date.now()}`,
        role: 'assistant',
        content: replyContent,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      };

      setMessages((prev) => [...prev, botMsg]);
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: `bot-err-${Date.now()}`,
          role: 'assistant',
          content: 'I apologize, but our transmission server encountered a temporary network delay. You may also contact our secretariat directly at corporate@salford.org.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  return (
    <>
      {/* Floating Launcher Button (High Visibility with 44px Mascot Avatar) */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 pl-2 pr-5 py-2 bg-[#0c0c0c]/95 backdrop-blur-md border-2 border-[#ff264a] text-white shadow-[0_4px_25px_rgba(255,38,74,0.4)] hover:shadow-[0_8px_35px_rgba(255,38,74,0.65)] hover:border-white transition-all duration-300 rounded-full cursor-pointer hover:scale-105"
            aria-label="Open Salford AI Assistant"
          >
            {/* High-Visibility Mascot Avatar */}
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#ff264a] group-hover:border-white shadow-md shadow-[#ff264a]/30 shrink-0 bg-[#161616]">
              <Image
                src="/assets/salford_icon_badge.jpg"
                alt="Salford AI Assistant"
                width={44}
                height={44}
                priority
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {/* Online Green Indicator Dot */}
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-400 border-2 border-black" />
            </div>

            {/* Label Text */}
            <div className="flex flex-col text-left">
              <span className="font-montserrat text-xs uppercase tracking-widest font-extrabold text-white">
                Salford AI
              </span>
              <span className="text-[9px] font-mono text-[#ff264a] tracking-wider font-semibold">
                Online • സഹായത്തിന്
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Floating Chat Drawer */}
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[410px] h-[580px] max-h-[85vh] bg-[#0c0c0c] border border-white/20 shadow-2xl shadow-black flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300"
        >
          {/* Top Decorative Border Accent */}
          <div className="h-[2px] w-full bg-gradient-to-r from-transparent via-[#ff264a] to-transparent" />

          {/* Chat Window Header (Prominent 48px Mascot Squircle) */}
          <div className="p-4 bg-black/95 border-b border-white/10 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-2xl border-2 border-[#ff264a] p-0.5 bg-[#141414] shadow-lg shadow-[#ff264a]/30 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/assets/salford_icon_badge.jpg"
                  alt="Salford AI Assistant"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-montserrat text-sm font-black uppercase tracking-tight text-white">
                    Salford AI Assistant
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono text-[#ff264a] uppercase tracking-wider font-semibold">
                  Govt. of India • MSCS/CR/1691/2026
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-neutral-400 hover:text-white hover:bg-white/10 transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages Area (Isolated smooth scrolling with Lenis bypass) */}
          <div
            ref={messagesContainerRef}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 p-4 overflow-y-auto space-y-4 font-raleway text-xs text-neutral-200 chat-scroll overscroll-contain select-text"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start items-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#ff264a]/70 bg-[#161616] shrink-0 mt-0.5 shadow-md shadow-[#ff264a]/20">
                    <Image
                      src="/assets/salford_icon_badge.jpg"
                      alt="Salford AI"
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] p-3.5 leading-relaxed rounded ${
                      msg.role === 'user'
                        ? 'bg-[#ff264a] text-white font-medium'
                        : 'bg-[#161616] border border-white/10 text-neutral-200 shadow-md whitespace-pre-wrap'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-neutral-500 font-mono mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#ff264a]/70 bg-[#161616] shrink-0 shadow-md shadow-[#ff264a]/20">
                  <Image
                    src="/assets/salford_icon_badge.jpg"
                    alt="Salford AI"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-1.5 p-3 bg-[#161616] border border-white/10 w-20 rounded">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff264a] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Chips */}
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="px-4 py-2 bg-black/60 border-t border-white/5 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0"
          >
            {STARTER_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt.query)}
                disabled={isTyping}
                className="shrink-0 px-2.5 py-1 bg-white/5 hover:bg-[#ff264a]/20 border border-white/10 hover:border-[#ff264a] text-[10px] font-montserrat uppercase tracking-wider text-neutral-300 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Message Input Box */}
          <div className="p-3 bg-black border-t border-white/10 shrink-0">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                handleSendMessage();
              }}
              className="flex items-center gap-2"
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about NH-66, Modular Homes, Board..."
                className="flex-1 bg-[#161616] border border-white/15 px-3 py-2 text-xs text-white placeholder-neutral-500 focus:outline-none focus:border-[#ff264a] transition-colors"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2 bg-[#ff264a] hover:bg-[#d61b3c] text-white transition-colors cursor-pointer disabled:opacity-40 disabled:hover:bg-[#ff264a]"
                aria-label="Send Message"
              >
                <Send size={15} />
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
}
