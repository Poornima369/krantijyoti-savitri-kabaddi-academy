import React, { useEffect, useRef, useState } from 'react';
import { ArrowUpRight, MessageSquare, RotateCcw, Send, Sparkles, X } from 'lucide-react';
import { useAcademy } from '../context/AcademyContext';
import { GENUINE_CREST_IMAGE } from '../data/seedData';

interface SuggestedRoute {
  path: string;
  labelEn: string;
  labelMr: string;
}

interface ChatItem {
  id: string;
  role: 'user' | 'assistant';
  text: string;
  suggestedRoutes?: SuggestedRoute[];
  isError?: boolean;
}

const STARTER_PROMPTS = {
  en: [
    'How can girls join selection trials?',
    'What are daily training timings?',
    'Is coaching free of cost?',
    'How to donate via UPI / Bank?',
    'Who is the Director?',
  ],
  mr: [
    'निवड चाचणीत मुली कशा सहभागी होऊ शकतात?',
    'दैनंदिन सराव वेळा कोणत्या आहेत?',
    'अकॅडमीचे प्रशिक्षण मोफत आहे का?',
    'UPI द्वारे देणगी कशी द्यावी?',
    'संचालिका वृषाली झगडे यांच्याबद्दल सांगा',
  ],
};

export function NeedHelpAssistant() {
  const { lang, routePath, apiFetch, navigate } = useAcademy();
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatItem[]>([]);
  const scrollEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const normalized = routePath.replace(/\/+$/, '') || '/';
  const isDashboard =
    normalized === '/academy-dashboard' ||
    normalized === '/editor-portal' ||
    normalized === '/editor-dashboard';

  useEffect(() => {
    if (open) {
      scrollEndRef.current?.scrollIntoView({ behavior: 'smooth' });
      window.setTimeout(() => inputRef.current?.focus(), 80);
    }
  }, [open, messages.length, loading]);

  if (isDashboard) {
    return null;
  }

  const sendQuestion = async (questionText: string) => {
    const trimmed = questionText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatItem = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: trimmed,
    };

    const historyForApi = messages
      .filter((m) => !m.isError)
      .slice(-8)
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const res = await apiFetch('/api/assistant', {
        method: 'POST',
        body: JSON.stringify({
          message: trimmed,
          history: historyForApi,
          lang,
        }),
      });
      const json = (await res.json()) as {
        reply?: string;
        suggestedRoutes?: SuggestedRoute[];
        error?: string;
      };
      if (!res.ok || !json.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `e-${Date.now()}`,
            role: 'assistant',
            text:
              json.error ||
              (lang === 'mr'
                ? 'सध्या उत्तर मिळण्यात अडचण आली. कृपया पुन्हा प्रयत्न करा.'
                : 'Unable to fetch an answer right now. Please try again.'),
            isError: true,
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          role: 'assistant',
          text: json.reply!,
          suggestedRoutes: Array.isArray(json.suggestedRoutes) ? json.suggestedRoutes : [],
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `e-${Date.now()}`,
          role: 'assistant',
          text:
            lang === 'mr'
              ? 'नेटवर्क त्रुटी आली. कृपया पुन्हा प्रयत्न करा किंवा +91 84214 58383 वर संपर्क साधा.'
              : 'Connection error while contacting assistant. Please try again or call +91 84214 58383.',
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    void sendQuestion(input);
  };

  const handleRouteClick = (path: string) => {
    navigate(path);
    setOpen(false);
  };

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50">
      {open && (
        <div
          role="dialog"
          aria-label={lang === 'mr' ? 'अकॅडमी मदत सहाय्यक' : 'Academy Need Help Assistant'}
          className="mb-3 w-[calc(100vw-2rem)] sm:w-[400px] max-h-[75vh] flex flex-col rounded-xl bg-[#FAF5EC] border border-[#C69B51]/70 shadow-2xl overflow-hidden"
        >
          {/* Header */}
          <div className="px-4 py-3.5 bg-[#172B26] text-[#F4EBDD] border-b border-[#C69B51]/35 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <img
                src={GENUINE_CREST_IMAGE}
                alt="Academy Crest"
                className="w-9 h-9 rounded-full object-cover border border-[#C69B51]/70 shrink-0"
              />
              <div className="min-w-0">
                <p className="font-display text-lg font-semibold leading-tight text-[#F4EBDD] truncate">
                  {lang === 'mr' ? 'मदत हवी आहे? · सहाय्यक' : 'Need Help? · Academy Guide'}
                </p>
                <p className="text-[11px] text-[#C69B51] truncate">
                  English & मराठी · Lata Charitable Trust
                </p>
              </div>
            </div>
            <div className="flex items-center gap-1 shrink-0">
              {messages.length > 0 && (
                <button
                  type="button"
                  onClick={() => setMessages([])}
                  aria-label={lang === 'mr' ? 'संवाद पुन्हा सुरू करा' : 'Clear conversation'}
                  title={lang === 'mr' ? 'पुन्हा सुरू करा' : 'Reset'}
                  className="p-1.5 rounded-md text-[#F4EBDD]/75 hover:text-[#C69B51] hover:bg-white/10 cursor-pointer"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
              )}
              <button
                type="button"
                onClick={() => setOpen(false)}
                aria-label={lang === 'mr' ? 'सहाय्यक बंद करा' : 'Close assistant'}
                className="p-1.5 rounded-md text-[#F4EBDD]/75 hover:text-[#C69B51] hover:bg-white/10 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Messages Area */}
          <div className="flex-1 overflow-y-auto p-4 space-y-4 text-sm">
            {/* Welcome Card */}
            <div className="p-3.5 rounded-lg bg-[#F4EBDD] border border-[#172B26]/12 space-y-2">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#A8492D] flex items-center gap-1.5">
                <Sparkles className="w-3.5 h-3.5 text-[#C69B51]" />
                <span>
                  {lang === 'mr'
                    ? 'नमस्कार! मी तुमची कशी मदत करू?'
                    : 'Namaste! Ask me anything in English or Marathi'}
                </span>
              </p>
              <p className="text-xs text-[#242824]/85 leading-relaxed">
                {lang === 'mr'
                  ? 'प्रवेश, मोफत कबड्डी प्रशिक्षण, दैनंदिन वेळापत्रक, शालेय शिक्षण, संचालिका सौ. वृषाली झगडे, किंवा देणगीबद्दल विचारू शकता.'
                  : 'Ask about free girls kabaddi trials, daily ground timings, schooling support, Director Mrs. Vrushali Zhagade, contact numbers, or donations.'}
              </p>
            </div>

            {messages.length === 0 && (
              <div className="space-y-1.5">
                <p className="text-[11px] font-semibold uppercase tracking-wider text-[#879A8C]">
                  {lang === 'mr' ? 'झटपट प्रश्न निवडा:' : 'Suggested Questions:'}
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTER_PROMPTS[lang].map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => void sendQuestion(q)}
                      className="text-left text-xs px-3 py-1.5 rounded-md bg-white border border-[#172B26]/15 text-[#172B26] hover:border-[#C69B51] hover:bg-[#F4EBDD]/60 transition-colors cursor-pointer"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {messages.map((item) => (
              <div
                key={item.id}
                className={`flex flex-col gap-1.5 ${
                  item.role === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[88%] rounded-lg px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed whitespace-pre-wrap ${
                    item.role === 'user'
                      ? 'bg-[#172B26] text-[#F4EBDD]'
                      : item.isError
                        ? 'bg-[#A8492D]/10 border border-[#A8492D]/35 text-[#A8492D]'
                        : 'bg-white border border-[#172B26]/12 text-[#242824]'
                  }`}
                >
                  {item.text}
                </div>
                {item.role === 'assistant' &&
                  item.suggestedRoutes &&
                  item.suggestedRoutes.length > 0 && (
                    <div className="flex flex-wrap gap-1.5">
                      {item.suggestedRoutes.map((r) => (
                        <button
                          key={`${item.id}-${r.path}`}
                          type="button"
                          onClick={() => handleRouteClick(r.path)}
                          className="inline-flex items-center gap-1 px-2.5 py-1 rounded bg-[#C69B51]/20 border border-[#C69B51]/50 text-[11px] font-semibold text-[#172B26] hover:bg-[#C69B51]/35 cursor-pointer"
                        >
                          <span>{lang === 'mr' ? r.labelMr : r.labelEn}</span>
                          <ArrowUpRight className="w-3 h-3" />
                        </button>
                      ))}
                    </div>
                  )}
              </div>
            ))}

            {loading && (
              <div className="flex items-start">
                <div className="px-3.5 py-2 rounded-lg bg-white border border-[#172B26]/12 text-xs text-[#879A8C]">
                  {lang === 'mr' ? 'माहिती तपासत आहे...' : 'Checking academy details...'}
                </div>
              </div>
            )}
            <div ref={scrollEndRef} />
          </div>

          {/* Input Box */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-white border-t border-[#172B26]/12 flex items-center gap-2"
          >
            <input
              ref={inputRef}
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder={
                lang === 'mr'
                  ? 'मराठी किंवा इंग्रजीमध्ये प्रश्न विचारा...'
                  : 'Ask in English or Marathi...'
              }
              className="flex-1 px-3 py-2 rounded-md border border-[#172B26]/20 bg-[#FAF5EC] text-xs sm:text-sm text-[#242824] focus:outline-none focus:border-[#A8492D]"
            />
            <button
              type="submit"
              disabled={loading || !input.trim()}
              aria-label={lang === 'mr' ? 'प्रश्न पाठवा' : 'Send question'}
              className="p-2.5 rounded-md bg-[#172B26] text-[#F4EBDD] hover:bg-[#243d36] disabled:opacity-50 cursor-pointer shrink-0"
            >
              <Send className="w-4 h-4 text-[#C69B51]" />
            </button>
          </form>
        </div>
      )}

      {/* Floating Toggle Button */}
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="ml-auto inline-flex items-center gap-2.5 px-4 py-3 rounded-xl bg-[#172B26] text-[#F4EBDD] border border-[#C69B51]/75 shadow-lg hover:bg-[#223d36] transition-colors cursor-pointer"
      >
        <MessageSquare className="w-4 h-4 text-[#C69B51] shrink-0" />
        <span className="text-xs sm:text-sm font-semibold tracking-wide">
          {open
            ? lang === 'mr'
              ? 'मदत बंद करा'
              : 'Close Help'
            : lang === 'mr'
              ? 'मदत हवी आहे?'
              : 'Need Help?'}
        </span>
      </button>
    </div>
  );
}
