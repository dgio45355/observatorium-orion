import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { WeatherState } from '../../data/observatoryData';
import { askOrionAssistant, ChatMessage } from '../../utils/aiAssistant';
import { OPTIC_EASE } from '../MotionPrimitives';

interface FloatingOrionChatProps {
  weather: WeatherState;
}

export function FloatingOrionChat({ weather }: FloatingOrionChatProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [inputVal, setInputVal] = useState('');
  const [loading, setLoading] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'float-welcome',
      sender: 'assistant',
      text: 'Ahoj! Som Orion AI asistent. Spýtajte sa na objekty dnešnej noci, ďalekohľad Bresser Spica 130/650 alebo encyklopédiu 1 006 objektov.',
      timestamp: new Date().toLocaleTimeString('sk-SK', {
        hour: '2-digit',
        minute: '2-digit',
      }),
      isAiGenerated: false,
    },
  ]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setIsOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const prompt = inputVal.trim();
    if (!prompt || loading) return;

    setInputVal('');
    const nowTime = new Date().toLocaleTimeString('sk-SK', {
      hour: '2-digit',
      minute: '2-digit',
    });

    setMessages((prev) => [
      ...prev,
      {
        id: `u-${Date.now()}`,
        sender: 'user',
        text: prompt,
        timestamp: nowTime,
        isAiGenerated: false,
      },
    ]);
    setLoading(true);

    try {
      const res = await askOrionAssistant(prompt, weather);
      setMessages((prev) => [
        ...prev,
        {
          id: `a-${Date.now()}`,
          sender: 'assistant',
          text: res.text,
          timestamp: new Date().toLocaleTimeString('sk-SK', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          isAiGenerated: res.isAi,
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          sender: 'assistant',
          text: 'Nepodarilo sa získať odpoveď. Skúste to prosím znova.',
          timestamp: new Date().toLocaleTimeString('sk-SK', {
            hour: '2-digit',
            minute: '2-digit',
          }),
          isAiGenerated: false,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed bottom-5 right-5 z-40 flex flex-col items-end gap-3 print:hidden">
      <AnimatePresence>
        {isOpen && (
          <motion.section
            role="dialog"
            aria-label="Orion AI rýchly chat"
            initial={{ opacity: 0, y: 16, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.96 }}
            transition={{ duration: 0.18, ease: OPTIC_EASE }}
            className="w-[calc(100vw-2.5rem)] sm:w-[370px] h-[460px] bg-surface-container-low/98 backdrop-blur-xl rounded-2xl border border-primary/35 shadow-2xl flex flex-col overflow-hidden"
          >
            <div className="px-4 py-3 bg-surface-container border-b border-outline-variant/25 flex items-center justify-between gap-2">
              <div className="flex items-center gap-2 min-w-0">
                <span className="material-symbols-outlined text-primary text-xl">
                  auto_awesome
                </span>
                <div className="flex flex-col leading-tight min-w-0">
                  <span className="font-title-sm text-sm text-on-surface truncate">
                    Orion AI Asistent
                  </span>
                  <span className="text-[11px] text-on-surface-variant truncate">
                    Arnutovce · {weather.clouds} oblačnosti
                  </span>
                </div>
              </div>
              <button
                type="button"
                aria-label="Zavrieť chat"
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-lg hover:bg-surface-container-high text-on-surface-variant hover:text-on-surface flex items-center justify-center cursor-pointer"
              >
                <span className="material-symbols-outlined text-lg">close</span>
              </button>
            </div>

            <div className="flex-1 p-3.5 overflow-y-auto flex flex-col gap-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={`flex flex-col max-w-[88%] ${
                    m.sender === 'user' ? 'self-end items-end' : 'self-start items-start'
                  }`}
                >
                  <div
                    className={`px-3.5 py-2.5 rounded-xl text-xs sm:text-sm leading-relaxed ${
                      m.sender === 'user'
                        ? 'bg-primary text-on-primary rounded-br-xs'
                        : 'bg-surface-container-lowest text-on-surface border border-outline-variant/20 rounded-bl-xs'
                    }`}
                  >
                    {m.text}
                  </div>
                  <span className="text-[10px] font-mono text-on-surface-variant mt-1 px-1">
                    {m.timestamp}
                  </span>
                </div>
              ))}
              {loading && (
                <div className="self-start text-xs font-mono text-electric animate-pulse px-2">
                  Spracúvam otázku…
                </div>
              )}
            </div>

            <form
              onSubmit={handleSubmit}
              className="p-3 bg-surface-container border-t border-outline-variant/25 flex items-center gap-2"
            >
              <input
                type="text"
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder="Opýtajte sa na oblohu…"
                aria-label="Správa pre Orion AI"
                className="flex-1 bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-3 py-2 text-xs sm:text-sm text-on-surface focus:outline-none focus:border-primary"
              />
              <button
                type="submit"
                disabled={loading || !inputVal.trim()}
                aria-label="Odoslať správu"
                className="w-9 h-9 rounded-lg bg-primary text-on-primary hover:bg-primary-container disabled:opacity-50 flex items-center justify-center cursor-pointer shrink-0"
              >
                <span className="material-symbols-outlined text-lg">send</span>
              </button>
            </form>
          </motion.section>
        )}
      </AnimatePresence>

      <motion.button
        type="button"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen((prev) => !prev)}
        aria-label={isOpen ? 'Zavrieť Orion AI chat' : 'Otvoriť Orion AI chat'}
        aria-expanded={isOpen}
        className="w-14 h-14 rounded-full bg-primary text-on-primary hover:bg-primary-container shadow-[0_8px_28px_rgba(255,209,101,0.28)] border border-primary/40 flex items-center justify-center cursor-pointer"
      >
        <span className="material-symbols-outlined text-[26px]">
          {isOpen ? 'close' : 'chat'}
        </span>
      </motion.button>
    </div>
  );
}
