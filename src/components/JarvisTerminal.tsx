import {Send, Terminal, X} from 'lucide-react';
import {useState} from 'react';
import type {FormEvent} from 'react';
import {resolveLocalArchiveAnswer} from '../utils/jarvisLogic';
import {LiquidDoomButton} from './LiquidDoomButton';

interface ChatMessage {
  id: string;
  role: 'user' | 'jarvis';
  text: string;
  tag?: string;
}

const QUICK_PROMPTS = [
  'Who is Doctor Doom?',
  'Which universes collide?',
  'When are showtimes?',
];

export function JarvisTerminal() {
  const [open, setOpen] = useState(false);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [uplinkNotice, setUplinkNotice] = useState<string | null>(null);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init-1',
      role: 'jarvis',
      tag: 'ARCHIVE ONLINE',
      text: 'JARVIS-9 classified prompt initialized. Query intelligence on Victor Von Doom, colliding multiverse vectors, or December 18, 2026 showtimes.',
    },
  ]);

  const sendQuery = async (rawText: string) => {
    const query = rawText.trim();
    if (!query || loading) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      role: 'user',
      text: query,
    };
    setMessages((prev) => [...prev, userMsg]);
    setInput('');
    setLoading(true);

    try {
      const statusRes = await fetch('/api/jarvis/status');
      const statusJson = statusRes.ok
        ? ((await statusRes.json()) as {geminiConfigured?: boolean})
        : {geminiConfigured: true};

      if (!statusJson.geminiConfigured) {
        setUplinkNotice('Satellite uplink not configured — answering from local Latverian Archive.');
        setMessages((prev) => [
          ...prev,
          {
            id: `j-${Date.now()}`,
            role: 'jarvis',
            tag: 'LOCAL ARCHIVE',
            text: resolveLocalArchiveAnswer(query),
          },
        ]);
        return;
      }

      const res = await fetch('/api/jarvis', {
        method: 'POST',
        headers: {'Content-Type': 'application/json'},
        body: JSON.stringify({message: query}),
      });
      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        code?: string;
      };

      if (res.ok && data.reply) {
        setUplinkNotice(null);
        setMessages((prev) => [
          ...prev,
          {
            id: `j-${Date.now()}`,
            role: 'jarvis',
            tag: 'GEMINI UPLINK',
            text: data.reply!,
          },
        ]);
      } else {
        const noticeText =
          data.code === 'QUOTA_EXCEEDED'
            ? 'Live Gemini uplink quota exceeded — answering from local Latverian Archive.'
            : 'Satellite uplink on standby — answering from local Latverian Archive.';
        setUplinkNotice(noticeText);
        setMessages((prev) => [
          ...prev,
          {
            id: `j-${Date.now()}`,
            role: 'jarvis',
            tag: 'LOCAL ARCHIVE',
            text: resolveLocalArchiveAnswer(query),
          },
        ]);
      }
    } catch {
      setUplinkNotice('Network uplink offline — answering from local Latverian Archive.');
      setMessages((prev) => [
        ...prev,
        {
          id: `j-${Date.now()}`,
          role: 'jarvis',
          tag: 'LOCAL ARCHIVE',
          text: resolveLocalArchiveAnswer(query),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendQuery(input);
  };

  return (
    <div className="fixed bottom-3 right-3 sm:bottom-4 sm:right-4 z-40">
      {!open ? (
        <LiquidDoomButton
          data-testid="jarvis-toggle"
          aria-label="Open JARVIS-9 intelligence terminal"
          onClick={() => setOpen(true)}
          className="px-2.5 py-1.5 sm:px-4 sm:py-2.5 font-mono-tech text-[10px] sm:text-xs tracking-[0.08em] sm:tracking-[0.12em] uppercase shadow-[0_14px_32px_rgba(0,0,0,0.65)]"
        >
          <Terminal className="h-3 w-3 sm:h-3.5 sm:w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
          <span>JARVIS-9</span>
        </LiquidDoomButton>
      ) : (
        <section
          aria-label="JARVIS-9 classified terminal"
          data-testid="jarvis-panel"
          className="flex w-[calc(100vw-2rem)] max-w-md flex-col rounded-[3px] border border-emerald-500/45 bg-[#070B0D]/96 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_22px_60px_rgba(0,0,0,0.8)] overflow-hidden"
        >
          {/* Terminal Header */}
          <div className="flex items-center justify-between border-b border-white/[0.08] bg-[#0B1214] px-4 py-3">
            <div className="flex items-center gap-2 font-mono-tech text-[11px] tracking-[0.14em] uppercase text-emerald-400">
              <Terminal className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>JARVIS-9 Archive</span>
            </div>
            <button
              type="button"
              aria-label="Close JARVIS-9 terminal"
              onClick={() => setOpen(false)}
              className="inline-flex h-7 w-7 items-center justify-center rounded-[2px] border border-white/[0.12] bg-[#070B0D] text-slate-300 hover:border-emerald-400/60 hover:text-white cursor-pointer"
            >
              <X className="h-3.5 w-3.5" strokeWidth={1.5} />
            </button>
          </div>

          {uplinkNotice && (
            <div className="border-b border-amber-500/30 bg-amber-950/40 px-4 py-2 font-mono-tech text-[10px] tracking-[0.06em] text-amber-200">
              {uplinkNotice}
            </div>
          )}

          {/* Message Feed */}
          <div className="max-h-72 overflow-y-auto px-4 py-3 space-y-3 text-xs">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-[2px] border p-3 ${
                  msg.role === 'user'
                    ? 'ml-6 border-white/[0.1] bg-[#10181B] text-slate-100'
                    : 'mr-4 border-emerald-500/30 bg-[#0A1315] text-slate-200'
                }`}
              >
                <div className="mb-1 flex items-center justify-between font-mono-tech text-[9px] tracking-[0.12em] uppercase text-emerald-400">
                  <span>{msg.role === 'user' ? 'OPERATOR' : 'JARVIS-9'}</span>
                  {msg.tag && <span className="text-slate-400">{msg.tag}</span>}
                </div>
                <p className="leading-relaxed">{msg.text}</p>
              </div>
            ))}
            {loading && (
              <div className="font-mono-tech text-[10px] tracking-[0.12em] uppercase text-emerald-400">
                Decrypting multiverse transmission...
              </div>
            )}
          </div>

          {/* Quick Prompts */}
          <div className="flex flex-wrap gap-1.5 border-t border-white/[0.08] px-4 py-2.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendQuery(q)}
                className="rounded-[2px] border border-emerald-500/25 bg-[#0C1517] px-2.5 py-1 font-mono-tech text-[10px] text-emerald-300 hover:border-emerald-400/60 hover:text-white cursor-pointer whitespace-nowrap"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-white/[0.08] bg-[#0A1012] p-3"
          >
            <label htmlFor="jarvis-query-input" className="sr-only">
              Enter classified query
            </label>
            <input
              id="jarvis-query-input"
              data-testid="jarvis-input"
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask about Doom, Earth-616, or showtimes..."
              className="flex-1 rounded-[2px] border border-white/[0.12] bg-[#06090B] px-3 py-2 font-mono-tech text-xs text-white placeholder:text-slate-500 focus:border-emerald-400 focus:outline-none"
            />
            <LiquidDoomButton
              type="submit"
              data-testid="jarvis-submit"
              aria-label="Send query to JARVIS-9"
              disabled={loading || !input.trim()}
              className="px-3.5 py-2 font-mono-tech text-[10px] tracking-[0.1em] uppercase"
            >
              <Send className="h-3.5 w-3.5 shrink-0" strokeWidth={1.5} aria-hidden="true" />
              <span>Send</span>
            </LiquidDoomButton>
          </form>
        </section>
      )}
    </div>
  );
}
