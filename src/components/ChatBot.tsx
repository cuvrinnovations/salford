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
import { useLanguage } from '@/context/LanguageContext';

interface Message {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: string;
}

const STARTER_PROMPTS_EN = [
  { label: '⚡ NH-66 Supergrid', query: 'Tell me about the NH-66 Highway City Supergrid project' },
  { label: '🏗️ 30–60 Day Homes', query: 'How do Salford Smart Modular Homes work?' },
  { label: '👥 Board Leadership', query: 'Who are the Chairman and Board of Directors?' },
  { label: 'മലയാളത്തിൽ', query: 'സാൽഫോർഡ് കോ-ഓപ്പറേറ്റീവിനെക്കുറിച്ച് മലയാളത്തിൽ വിശദീകരിക്കാമോ?' },
];

const STARTER_PROMPTS_ML = [
  { label: '⚡ എൻ.എച്ച്-66 സൂപ്പർഗ്രിഡ്', query: 'എൻ.എച്ച്-66 ഹൈവേ സിറ്റി സൂപ്പർഗ്രിഡിനെക്കുറിച്ച് വിശദീകരിക്കാമോ?' },
  { label: '🏗️ 30–60 ദിന വീടുകൾ', query: 'സാൽഫോർഡ് സ്മാർട്ട് മോഡുലാർ വീടുകൾ എങ്ങനെയാണ് നിർമ്മിക്കുന്നത്?' },
  { label: '👥 ഭരണസമിതി നേതൃത്വം', query: 'സാൽഫോർഡിന്റെ ചെയർമാനും ഡയറക്ടർ ബോർഡും ആരൊക്കെയാണ്?' },
  { label: 'In English', query: 'Can you explain about Salford Cooperative Society in English?' },
];

export default function ChatBot() {
  const [isOpen, setIsOpen] = useState(false);
  const { language, t } = useLanguage();

  const initialGreeting = language === 'ml'
    ? 'നമസ്കാരം! ഞാൻ ആൽഫി (Alfie), ഭാരത സർക്കാരിന്റെ സഹകരണ മന്ത്രാലയത്തിന് കീഴിൽ (MSCS Act 2002, Reg: MSCS/CR/1691/2026) രജിസ്റ്റർ ചെയ്ത **സാൽഫോർഡ് മൾട്ടി-സ്റ്റേറ്റ് ഹൗസിംഗ് ആൻഡ് കൺസ്ട്രക്ഷൻ കോ-ഓപ്പറേറ്റീവ് സൊസൈറ്റി ലിമിറ്റഡിന്റെ** ഔദ്യോഗിക AI അസിസ്റ്റന്റിലേക്ക് സ്വാഗതം.\n\nഞങ്ങളുടെ എൻ.എച്ച്-66 ഹൈവേ സിറ്റികൾ, സ്മാർട്ട് മോഡുലാർ വീടുകൾ, ഭരണസമിതി നേതൃത്വം എന്നിവയെക്കുറിച്ച് താങ്കൾക്ക് ചോദിക്കാവുന്നതാണ്.'
    : 'Greetings! I am Alfie, the official AI Assistant for **Salford Multi-State Housing and Construction Cooperative Society Limited** (Ministry of Cooperation, Govt. of India • Reg: MSCS/CR/1691/2026).\n\nHow may I assist your inquiry regarding our NH-66 Highway Cities, Smart Modular Homes, or Cooperative Leadership today? (മലയാളത്തിലും ചോദിക്കാവുന്നതാണ്)';

  const [messages, setMessages] = useState<Message[]>([
    {
      id: 'init-1',
      role: 'assistant',
      content: initialGreeting,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const messagesContainerRef = useRef<HTMLDivElement>(null);

  // Update initial message if language changes and only initial message exists
  useEffect(() => {
    setMessages((prev) => {
      if (prev.length === 1 && prev[0].id === 'init-1') {
        return [
          {
            ...prev[0],
            content: initialGreeting,
          },
        ];
      }
      return prev;
    });
  }, [language, initialGreeting]);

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
        (language === 'ml'
          ? 'താങ്കളുടെ അന്വേഷണത്തിന് നന്ദി. കൂടുതൽ വിവരങ്ങൾക്ക് സാൽഫോർഡ് സെക്രട്ടേറിയറ്റുമായി corporate@salford.org എന്ന വിലാസത്തിൽ നേരിട്ട് ബന്ധപ്പെടാവുന്നതാണ്.'
          : 'Thank you for your inquiry. For specific statutory filings, please reach out directly to the Salford Secretariat at corporate@salford.org.');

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
          content: language === 'ml'
            ? 'ക്ഷമിക്കണം, സർവറിൽ താൽക്കാലിക നെറ്റ്‌വർക്ക് കാലതാമസം നേരിടുന്നു. സെക്രട്ടേറിയറ്റുമായി നേരിട്ട് corporate@salford.org ലേക്ക് ഇമെയിൽ ചെയ്യാവുന്നതാണ്.'
            : 'I apologize, but our transmission server encountered a temporary network delay. You may also contact our secretariat directly at corporate@salford.org.',
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const starterPrompts = language === 'ml' ? STARTER_PROMPTS_ML : STARTER_PROMPTS_EN;

  return (
    <>
      {/* Floating Launcher Button (White & Crimson High Visibility) */}
      <div className="fixed bottom-6 right-6 z-40">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="group relative flex items-center gap-3 pl-2 pr-5 py-2 bg-white text-neutral-900 border-2 border-[#ff5f1f] shadow-[0_8px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_12px_40px_rgba(255,95,31,0.45)] transition-all duration-300 rounded-full cursor-pointer hover:scale-105"
            aria-label="Open Salford AI Assistant (Alfie)"
          >
            {/* High-Visibility Mascot Avatar (Alfie) */}
            <div className="relative w-11 h-11 rounded-full overflow-hidden border-2 border-[#ff5f1f] shadow-md shadow-[#ff5f1f]/30 shrink-0 bg-neutral-100">
              <Image
                src="/assets/salford_alfie.jpg"
                alt="Alfie - Salford AI Assistant"
                width={44}
                height={44}
                priority
                className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
              />
              {/* Online Green Indicator Dot */}
              <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-white" />
            </div>

            {/* Label Text */}
            <div className="flex flex-col text-left">
              <span className="font-montserrat text-xs uppercase tracking-widest font-black text-neutral-900">
                {language === 'ml' ? 'ആൽഫി • സാൽഫോർഡ് AI' : 'Alfie • Salford AI'}
              </span>
              <span className="text-[9px] font-mono text-[#ff5f1f] tracking-wider font-bold">
                {language === 'ml' ? 'ഓൺലൈൻ • സഹായത്തിന്' : 'Online • Assistant'}
              </span>
            </div>
          </button>
        )}
      </div>

      {/* Floating Chat Drawer (Crisp White Architecture) */}
      {isOpen && (
        <div
          data-lenis-prevent
          className="fixed bottom-6 right-4 sm:right-6 z-50 w-[calc(100vw-32px)] sm:w-[420px] h-[590px] max-h-[85vh] bg-white border-2 border-neutral-200/90 shadow-2xl shadow-black/50 flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-300 rounded-2xl"
        >
          {/* Top Decorative Border Accent */}
          <div className="h-[3px] w-full bg-[#ff5f1f] shrink-0" />

          {/* Chat Window Header (Crisp White with Crimson Accent) */}
          <div className="p-4 bg-white border-b border-neutral-200 flex items-center justify-between shrink-0">
            <div className="flex items-center gap-3.5">
              <div className="relative w-12 h-12 rounded-2xl border-2 border-[#ff5f1f] p-0.5 bg-neutral-50 shadow-md shadow-[#ff5f1f]/20 flex items-center justify-center shrink-0 overflow-hidden">
                <Image
                  src="/assets/salford_alfie.jpg"
                  alt="Alfie - Salford AI Assistant"
                  width={48}
                  height={48}
                  priority
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="font-montserrat text-sm font-black uppercase tracking-tight text-neutral-900">
                    {language === 'ml' ? 'ആൽഫി • സാൽഫോർഡ് AI' : 'Alfie • Salford AI'}
                  </span>
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                </div>
                <div className="text-[10px] font-mono text-[#ff5f1f] uppercase tracking-wider font-bold">
                  {language === 'ml' ? 'ഭാരത സർക്കാർ • MSCS/CR/1691/2026' : 'Govt. of India • MSCS/CR/1691/2026'}
                </div>
              </div>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              className="p-1.5 text-neutral-400 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors cursor-pointer"
              aria-label="Close Chat"
            >
              <X size={18} />
            </button>
          </div>

          {/* Chat Messages Area (Light Background with Smooth Scrolling) */}
          <div
            ref={messagesContainerRef}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="flex-1 min-h-0 p-4 overflow-y-auto space-y-4 font-raleway text-xs text-neutral-800 chat-scroll-light overscroll-contain select-text bg-[#f8fafc]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start items-start'}`}
              >
                {msg.role === 'assistant' && (
                  <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#ff5f1f]/70 bg-white shrink-0 mt-0.5 shadow-xs">
                    <Image
                      src="/assets/salford_alfie.jpg"
                      alt="Alfie"
                      width={32}
                      height={32}
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
                <div className={`flex flex-col ${msg.role === 'user' ? 'items-end' : 'items-start'}`}>
                  <div
                    className={`max-w-[85%] p-3.5 leading-relaxed rounded-2xl ${
                      msg.role === 'user'
                        ? 'rounded-tr-xs bg-[#ff5f1f] text-white font-medium shadow-sm'
                        : 'rounded-tl-xs bg-white border border-neutral-200/90 text-neutral-800 shadow-xs whitespace-pre-wrap font-medium'
                    }`}
                  >
                    {msg.content}
                  </div>
                  <span className="text-[9px] text-neutral-400 font-mono mt-1 px-1">
                    {msg.timestamp}
                  </span>
                </div>
              </div>
            ))}

            {isTyping && (
              <div className="flex gap-2.5 items-center">
                <div className="w-8 h-8 rounded-full overflow-hidden border-2 border-[#ff5f1f]/70 bg-white shrink-0 shadow-xs">
                  <Image
                    src="/assets/salford_alfie.jpg"
                    alt="Alfie"
                    width={32}
                    height={32}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex items-center gap-1.5 p-3 bg-white border border-neutral-200 w-20 rounded-2xl shadow-xs">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f1f] animate-bounce" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f1f] animate-bounce [animation-delay:0.2s]" />
                  <span className="w-1.5 h-1.5 rounded-full bg-[#ff5f1f] animate-bounce [animation-delay:0.4s]" />
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Starter Chips (Clean White Aesthetic) */}
          <div
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="px-4 py-2.5 bg-neutral-100/90 border-t border-neutral-200 flex gap-1.5 overflow-x-auto no-scrollbar shrink-0"
          >
            {starterPrompts.map((prompt, idx) => (
              <button
                key={idx}
                onClick={() => handleSendMessage(prompt.query)}
                disabled={isTyping}
                className="shrink-0 px-3 py-1 bg-white hover:bg-[#ff5f1f]/10 border border-neutral-300 hover:border-[#ff5f1f] text-[10px] font-montserrat uppercase tracking-wider text-neutral-700 hover:text-[#ff5f1f] transition-colors rounded-full cursor-pointer disabled:opacity-50 font-bold shadow-xs"
              >
                {prompt.label}
              </button>
            ))}
          </div>

          {/* Message Input Box (Light & Crisp) */}
          <div className="p-3 bg-white border-t border-neutral-200 shrink-0">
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
                placeholder={language === 'ml' ? 'ഹൈവേ സിറ്റി, മോഡുലാർ വീടുകൾ, ഭരണസമിതി...' : 'Ask about NH-66, Modular Homes, Board...'}
                className="flex-1 bg-neutral-50 border border-neutral-300 px-3.5 py-2.5 text-xs text-neutral-900 placeholder-neutral-400 focus:outline-none focus:border-[#ff5f1f] focus:bg-white rounded-xl transition-colors font-medium"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() || isTyping}
                className="p-2.5 bg-[#ff5f1f] hover:bg-[#e04809] text-white rounded-xl transition-colors cursor-pointer disabled:opacity-40 shadow-sm"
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
