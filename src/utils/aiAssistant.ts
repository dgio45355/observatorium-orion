import { GoogleGenAI } from '@google/genai';
import { ENCYCLOPEDIA_ARTICLES } from '../data/encyclopediaDatabase';
import { WeatherState } from '../data/observatoryData';

export interface ChatMessage {
  id: string;
  sender: 'user' | 'assistant';
  text: string;
  timestamp: string;
  isAiGenerated: boolean;
}

const OFFLINE_KNOWLEDGE: Record<string, string> = {
  'bresser': 'Bresser Spica 130/650 EQ3 je zrkadlový teleskop (Newton) s priemerom 130 mm, ohniskom 650 mm a svetelnosťou f/5. V kombinácii s okulármi 20 mm, 10 mm, 4 mm a 3× Barlow šošovkou poskytuje všestranné možnosti pre Arnutovce.',
  'barlow': '3× Barlow šošovka strojnásobuje ohniskovú vzdialenosť sústavy na 1 950 mm. S 10 mm okulárom dáva zväčšenie 195×, ktoré je ideálne pre stabilný seeing pri pozorovaní planét a mesiacov.',
  'pocasie': 'Počasie v Arnutovciach je monitorované cez Open-Meteo API. Sledujeme oblačnosť, teplotu, vlhkosť, rosný bod a rýchlosť vetra pre ochranu optiky pred rosou.',
  'm42': 'Veľká hmlovina v Orióne (M42) je nádherná emisná hmlovina vzdialená ~1 344 svetelných rokov. V 130 mm zrkadle v Arnutovciach krásne ukazuje hviezdy Trapézu a jemné závoje plynu.',
  'mesiac': 'Mesiac je náš najbližší vesmírny sused. Najlepšie sa pozoruje pozdĺž terminátora (hranice svetla a tmy), kde krátery Tycho a Copernicus vrhajú ostré tiene.',
};

export async function askOrionAssistant(
  prompt: string,
  weather: WeatherState
): Promise<{ text: string; isAi: boolean }> {
  const apiKey = typeof window !== 'undefined' ? (window as unknown as { __GEMINI_API_KEY__?: string }).__GEMINI_API_KEY__ : undefined;

  if (apiKey) {
    try {
      const ai = new GoogleGenAI({ apiKey });
      const contextPrompt = `Si odborný astronomický asistent pre Observatórium Orion v Arnutovciach (Spiš, Slovensko). Používaš ďalekohľad Bresser Spica 130/650 EQ3. Aktuálne počasie v Arnutovciach: oblačnosť ${weather.clouds}, teplota ${weather.temperature}, vlhkosť ${weather.humidity}. Odpovedaj vecne po slovensky.\n\nOtázka používateľa: ${prompt}`;

      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: contextPrompt,
      });

      if (response && response.text) {
        return { text: response.text, isAi: true };
      }
    } catch {
      // fallback to offline knowledge
    }
  }

  // Fallback offline rule-based knowledge engine
  const lower = prompt.toLowerCase();
  for (const [key, answer] of Object.entries(OFFLINE_KNOWLEDGE)) {
    if (lower.includes(key)) {
      return { text: `${answer} (Odpoveď z lokálnej znalostnej bázy observatória)`, isAi: false };
    }
  }

  // Default fallback matching encyclopedia if keyword matches title
  const match = ENCYCLOPEDIA_ARTICLES.find((a) => lower.includes(a.name.sk.toLowerCase()) || lower.includes(a.id));
  if (match) {
    return {
      text: `Objekt: ${match.name.sk} (${match.scientificDesignation}). Kategória: ${match.category}. ${match.summary.sk} (Znalosť z encyklopédie 1 006 objektov)`,
      isAi: false,
    };
  }

  return {
    text: `Observatórium Orion v Arnutovciach momentálne funguje v lokálnom režime s prístupom k encyklopédii 1 006 objektov a počasiu Open-Meteo. Pre túto otázku odporúčame preštudovať sekciu Encyklopédia alebo Pozorovanie.`,
    isAi: false,
  };
}
