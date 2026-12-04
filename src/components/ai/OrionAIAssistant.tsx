import { useState } from 'react';
import { askOrionAssistant, ChatMessage } from '../../utils/aiAssistant';
import { WeatherState } from '../../data/observatoryData';

interface OrionAIAssistantProps {
  weather: WeatherState;
  id?: string;
}

export function OrionAIAssistant({ weather, id = 'orion-ai-assistant' }: OrionAIAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'msg-1',
      sender: 'assistant',
      text: 'Dobrý deň! Som váš Orion AI astronomický asistent. Pýtajte sa ma na teleskop Bresser Spica 130/650, objekty na oblohe, počasie v Arnutovciach alebo astrofotografiu.',
      timestamp: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
      isAiGenerated: false,
    },
  ]);
  const [inputVal, setInputVal] = useState<string>('');
  const [loading, setLoading] = useState<boolean>(false);

  const handleSend = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputVal.trim() || loading) return;

    const userText = inputVal.trim();
    setInputVal('');

    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}-u`,
      sender: 'user',
      text: userText,
      timestamp: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
      isAiGenerated: false,
    };

    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await askOrionAssistant(userText, weather);
      const assistantMsg: ChatMessage = {
        id: `msg-${Date.now()}-a`,
        sender: 'assistant',
        text: res.text,
        timestamp: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
        isAiGenerated: res.isAi,
      };
      setMessages((prev) => [...prev, assistantMsg]);
    } catch {
      const errorMsg: ChatMessage = {
        id: `msg-${Date.now()}-err`,
        sender: 'assistant',
        text: 'Prepáčte, pri spracovaní odpovede nastala chyba. Skúste to prosím znova.',
        timestamp: new Date().toLocaleTimeString('sk-SK', { hour: '2-digit', minute: '2-digit' }),
        isAiGenerated: false,
      };
      setMessages((prev) => [...prev, errorMsg]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id={id} className="w-full py-12 bg-surface-container rounded-2xl p-6 lg:p-8 shadow-xl border border-outline-variant/20 flex flex-col gap-space-lg">
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-space-md">
        <div className="flex flex-col gap-space-xs max-w-2xl">
          <span className="font-label-sm text-label-sm text-primary uppercase">
            Orion AI astronomický asistent
          </span>
          <h2 className="font-headline-lg text-headline-lg text-on-surface">
            Váš inteligentný sprievodca oblohou
          </h2>
          <p className="font-body-md text-body-md text-on-surface-variant">
            Pýtajte sa v slovenčine na vesmírne objekty, techniku Bresser Spica 130/650 alebo aktuálne pozorovacie podmienky.
          </p>
        </div>
      </div>

      <div className="bg-surface-container-low rounded-xl border border-outline-variant/20 flex flex-col h-[480px] overflow-hidden shadow-lg">
        {/* Chat Scroll Area */}
        <div className="flex-1 p-5 overflow-y-auto flex flex-col gap-4">
          {messages.map((m) => (
            <div
              key={m.id}
              className={`flex flex-col max-w-[85%] ${m.sender === 'user' ? 'self-end items-end' : 'self-start items-start'}`}
            >
              <div
                className={`rounded-xl p-4 text-sm leading-relaxed ${
                  m.sender === 'user'
                    ? 'bg-primary text-on-primary rounded-br-xs'
                    : 'bg-surface-container-lowest text-on-surface border border-outline-variant/20 rounded-bl-xs'
                }`}
              >
                {m.text}
              </div>
              <span className="text-[10px] font-mono text-on-surface-variant mt-1 px-1">
                {m.timestamp} {m.isAiGenerated ? '· Gemini AI' : '· Lokálny expert'}
              </span>
            </div>
          ))}
          {loading && (
            <div className="self-start bg-surface-container-lowest text-on-surface-variant p-3 rounded-xl text-xs font-mono animate-pulse">
              Orion AI premýšľa nad odpoveďou...
            </div>
          )}
        </div>

        {/* Input Bar */}
        <form onSubmit={handleSend} className="p-4 bg-surface-container border-t border-outline-variant/20 flex items-center gap-3">
          <input
            type="text"
            value={inputVal}
            onChange={(e) => setInputVal(e.target.value)}
            placeholder="Napíšte otázku o astronómii, Mesiaci, teleskope..."
            className="flex-1 bg-surface-container-lowest border border-outline-variant/30 rounded-lg px-4 py-3 text-sm text-on-surface focus:outline-none focus:border-primary"
          />
          <button
            type="submit"
            disabled={loading}
            className="bg-primary text-on-primary hover:bg-primary-container font-title-sm text-title-sm px-6 py-3 rounded-lg transition-colors cursor-pointer disabled:opacity-50 shrink-0"
          >
            Odoslať
          </button>
        </form>
      </div>
    </section>
  );
}
