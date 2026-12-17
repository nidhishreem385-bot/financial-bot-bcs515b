import React, { useEffect, useRef, useState } from 'react';
import { Mic, Send, Trash2 } from 'lucide-react';
import {
  formatInr,
  getCatLabel,
  getOfflineSmartReply,
  I18N,
  SUGGESTED_QUESTIONS,
} from '../data/constants';
import { AppState, ChatMessage, ComputedStats, ModuleId } from '../types';

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  onstart: (() => void) | null;
  onresult: ((event: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void) | null;
  onend: (() => void) | null;
  onerror: (() => void) | null;
  start: () => void;
  stop: () => void;
}

interface ChatbotModuleProps {
  state: AppState;
  stats: ComputedStats;
  pendingPrompt: { id: number; text: string } | null;
  onClearPendingPrompt: () => void;
  onAppendMessages: (msgs: ChatMessage[]) => void;
  onClearChat: () => void;
  onSwitchModule: (mod: ModuleId) => void;
  onToast: (msg: string) => void;
}

function renderFormattedText(text: string) {
  const lines = text.split('\n');
  return lines.map((line, lineIdx) => {
    const parts = line.split(/(\*\*.*?\*\*)/g);
    return (
      <React.Fragment key={lineIdx}>
        {parts.map((part, pIdx) =>
          part.startsWith('**') && part.endsWith('**') ? (
            <strong key={pIdx}>{part.slice(2, -2)}</strong>
          ) : (
            <React.Fragment key={pIdx}>{part}</React.Fragment>
          )
        )}
        {lineIdx < lines.length - 1 && <br />}
      </React.Fragment>
    );
  });
}

export const ChatbotModule: React.FC<ChatbotModuleProps> = ({
  state,
  stats,
  pendingPrompt,
  onClearPendingPrompt,
  onAppendMessages,
  onClearChat,
  onSwitchModule,
  onToast,
}) => {
  const dict = I18N[state.lang];
  const [inputText, setInputText] = useState('');
  const [isBusy, setIsBusy] = useState(false);
  const [engineBadge, setEngineBadge] = useState('SMART ENGINE');
  const [isListening, setIsListening] = useState(false);
  const [voiceBannerText, setVoiceBannerText] = useState('Listening (en-IN)... speak now');
  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const feedRef = useRef<HTMLDivElement | null>(null);
  const lastPromptIdRef = useRef<number | null>(null);

  useEffect(() => {
    if (feedRef.current) {
      feedRef.current.scrollTop = feedRef.current.scrollHeight;
    }
  }, [state.chat]);

  useEffect(() => {
    if (pendingPrompt && pendingPrompt.id !== lastPromptIdRef.current) {
      lastPromptIdRef.current = pendingPrompt.id;
      const text = pendingPrompt.text;
      onClearPendingPrompt();
      void sendChat(text);
    }
  });

  const sendChat = async (text: string) => {
    const trimmed = text.trim();
    if (!trimmed) return;

    const userMsg: ChatMessage = {
      role: 'user',
      text: trimmed,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    onAppendMessages([userMsg]);
    setIsBusy(true);

    const link: { label: string; mod: ModuleId } = /budget|50\/30|ಬಜೆಟ್/i.test(trimmed)
      ? { label: 'Open Budget →', mod: 'budget' }
      : /sav|sip|fd|goal|ಉಳಿತಾಯ/i.test(trimmed)
      ? { label: 'Savings & Goals →', mod: 'savings' }
      : { label: 'Track Expense →', mod: 'expenses' };

    const contextSummary = `Income ${formatInr(state.income)}, Budget ${formatInr(
      state.plannedBudget
    )}, Spent ${formatInr(stats.spent)}, Remaining ${formatInr(
      stats.remaining
    )}, Savings Rate ${stats.savingsRate}%, Top Category ${getCatLabel(
      stats.topCat[0],
      state.lang
    )} (${formatInr(stats.topCat[1])}).`;

    let replyText = '';
    let replyMode = 'OFFLINE SMART ENGINE';

    try {
      const controller = new AbortController();
      const timeout = setTimeout(() => controller.abort(), 8000);
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        signal: controller.signal,
        body: JSON.stringify({
          query: trimmed,
          lang: state.lang,
          contextSummary,
        }),
      });
      clearTimeout(timeout);
      if (!res.ok) {
        throw new Error('Server AI unavailable');
      }
      const data = await res.json();
      if (data?.reply) {
        replyText = data.reply;
        replyMode = data.mode || 'LIVE GEMINI AI';
      } else {
        throw new Error('Empty AI reply');
      }
    } catch {
      replyText = getOfflineSmartReply(trimmed, state, stats);
      replyMode = 'OFFLINE SMART ENGINE';
    }

    setIsBusy(false);
    setEngineBadge(replyMode);

    const botMsg: ChatMessage = {
      role: 'bot',
      text: replyText,
      mode: replyMode,
      link,
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    };
    onAppendMessages([botMsg]);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    const text = inputText;
    setInputText('');
    void sendChat(text);
  };

  const copyMsg = async (msg: ChatMessage) => {
    const clean = (msg.text || '').replace(/\*\*/g, '');
    try {
      await navigator.clipboard.writeText(clean);
      onToast('Copied to clipboard');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = clean;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      onToast('Copied to clipboard');
    }
  };

  const speakMsg = (msg: ChatMessage) => {
    if (!('speechSynthesis' in window)) {
      onToast('SpeechSynthesis not supported');
      return;
    }
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance((msg.text || '').replace(/\*\*/g, ''));
    u.lang = state.lang === 'kn' ? 'kn-IN' : 'en-IN';
    window.speechSynthesis.speak(u);
  };

  const simplifyMsg = (msg: ChatMessage) => {
    const prefix =
      state.lang === 'kn'
        ? 'ಸರಳವಾಗಿ ವಿವರಿಸಿ: '
        : 'Simplify this in 2 short bullets: ';
    void sendChat(prefix + (msg.text || '').slice(0, 60));
  };

  const stopVoice = () => {
    if (recognitionRef.current && isListening) {
      recognitionRef.current.stop();
    }
    setIsListening(false);
  };

  const toggleVoice = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SR = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SR) {
      onToast('Voice Input requires Chrome or Edge.');
      return;
    }
    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      return;
    }

    const rec = new SR();
    rec.lang = state.lang === 'kn' ? 'kn-IN' : 'en-IN';
    rec.interimResults = true;
    rec.onstart = () => {
      setIsListening(true);
      setVoiceBannerText(`Listening (${rec.lang})...`);
    };
    rec.onresult = (e) => {
      const tr = Array.from(e.results)
        .map((r) => r[0].transcript)
        .join('');
      setInputText(tr);
      setVoiceBannerText(tr || `Listening (${rec.lang})...`);
    };
    rec.onend = () => {
      setIsListening(false);
    };
    rec.onerror = () => {
      setIsListening(false);
      onToast('Mic unavailable or permission denied');
    };
    recognitionRef.current = rec;
    rec.start();
  };

  const quickTopics =
    state.lang === 'kn'
      ? [
          ['ಬಜೆಟ್ ವಿಮರ್ಶೆ', 'ನನ್ನ ಬಜೆಟ್ ಸಾರಾಂಶ ನೀಡಿ'],
          ['SIP vs FD', 'SIP ಮತ್ತು FD ಹೋಲಿಕೆ'],
          ['ತುರ್ತು ನಿಧಿ', 'ತುರ್ತು ನಿಧಿ ಗುರಿ ಎಷ್ಟು?'],
        ]
      : [
          ['Budget Health Review', 'Summarize my budget health'],
          ['SIP vs Fixed Deposit', 'SIP vs FD comparison'],
          ['Emergency Fund Target', 'Emergency fund target'],
        ];

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh02}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-4 gap-5">
        {/* Left Main Chat Window */}
        <div className="sf-card xl:col-span-3 flex flex-col h-[calc(100vh-195px)] min-h-[540px] overflow-hidden">
          {/* Chat Header */}
          <div className="p-4 border-b-[1.5px] border-[var(--border-main)] flex items-center justify-between gap-3 bg-[var(--input-bg)]">
            <div className="flex items-center gap-3">
              <div
                className={`w-10 h-10 rounded-full bg-[#B2FCE3] border-2 border-black flex items-center justify-center shrink-0 ${
                  isBusy || isListening ? 'ai-badge-pulse' : ''
                }`}
              >
                <svg width="22" height="22" viewBox="0 0 64 64" fill="none">
                  <path d="M16 32C16 23.1634 23.1634 16 32 16V32H16Z" fill="#000000" />
                  <path d="M48 32C48 40.8366 40.8366 48 32 48V32H48Z" fill="#000000" />
                </svg>
              </div>
              <div>
                <div className="flex items-center gap-2 flex-wrap">
                  <span className="font-display font-bold text-[14px]">{dict.chatTitle}</span>
                  <span className="font-mono-num text-[10px] font-bold px-2 py-0.5 rounded-full bg-black text-[#B2FCE3] border border-black">
                    {engineBadge}
                  </span>
                </div>
                <div className="text-[11px] font-mono-num" style={{ color: 'var(--card-muted)' }}>
                  {dict.chatSub}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClearChat}
              className="sf-btn-outline px-3 py-1.5 text-[11.5px] flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              <span>{dict.btnClear}</span>
            </button>
          </div>

          {/* Live Voice Recording Banner */}
          {isListening && (
            <div className="px-4 py-2 bg-[#B2FCE3] text-black border-b-[1.5px] border-black font-mono-num text-[12px] font-bold flex items-center justify-between">
              <span className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#D92D4E] animate-pulse" />
                <span>{voiceBannerText}</span>
              </span>
              <button type="button" onClick={stopVoice} className="underline text-[11px] cursor-pointer">
                Stop
              </button>
            </div>
          )}

          {/* Messages Feed */}
          <div ref={feedRef} className="flex-1 overflow-y-auto p-4 sm:p-5 space-y-4">
            {state.chat.map((m, idx) =>
              m.role === 'user' ? (
                <div key={idx} className="flex justify-end">
                  <div className="max-w-[82%] bg-black text-white px-4 py-2.5 rounded-lg rounded-br-none text-[13.5px] border border-black">
                    <div>{m.text}</div>
                    <div className="text-[10px] font-mono-num text-[#9CA8A5] text-right mt-1">
                      {m.time || ''}
                    </div>
                  </div>
                </div>
              ) : (
                <div key={idx} className="flex items-start gap-2.5 max-w-[90%]">
                  <div className="w-7 h-7 rounded-full bg-[#B2FCE3] border border-black shrink-0 flex items-center justify-center font-bold text-black text-[10px] font-mono-num">
                    AI
                  </div>
                  <div>
                    <div className="bg-[#F2F5F4] text-black border-[1.5px] border-black px-4 py-3 rounded-lg rounded-tl-none text-[13.5px] leading-relaxed">
                      {renderFormattedText(m.text)}
                    </div>
                    <div className="flex flex-wrap gap-1.5 mt-2">
                      <button
                        type="button"
                        onClick={() => void copyMsg(m)}
                        className="sf-btn-outline px-2.5 py-1 text-[11px]"
                      >
                        Copy
                      </button>
                      <button
                        type="button"
                        onClick={() => speakMsg(m)}
                        className="sf-btn-outline px-2.5 py-1 text-[11px]"
                      >
                        Read Aloud
                      </button>
                      <button
                        type="button"
                        onClick={() => simplifyMsg(m)}
                        className="sf-btn-outline px-2.5 py-1 text-[11px]"
                      >
                        Simplify
                      </button>
                      {m.link && (
                        <button
                          type="button"
                          onClick={() => onSwitchModule(m.link!.mod)}
                          className="sf-btn-primary px-2.5 py-1 text-[11px]"
                        >
                          {m.link.label}
                        </button>
                      )}
                    </div>
                    <div className="text-[10px] font-mono-num mt-1" style={{ color: 'var(--card-muted)' }}>
                      {m.mode || 'AI'} · {m.time || ''}
                    </div>
                  </div>
                </div>
              )
            )}
          </div>

          {/* Suggested Question Chips */}
          <div className="px-4 py-2.5 border-t border-[var(--divider-line)] flex items-center gap-2 overflow-x-auto bg-[var(--input-bg)]">
            {SUGGESTED_QUESTIONS[state.lang].map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => void sendChat(q)}
                className="shrink-0 px-3 py-1.5 rounded-full bg-white text-black border border-black text-[12px] font-semibold hover:bg-[#B2FCE3] transition cursor-pointer"
              >
                {q}
              </button>
            ))}
          </div>

          {/* Input Composer */}
          <form
            onSubmit={handleSubmit}
            className="p-3.5 border-t-[1.5px] border-[var(--border-main)] flex items-center gap-2.5 bg-[var(--card-bg)]"
          >
            <button
              type="button"
              onClick={toggleVoice}
              className="sf-btn-outline p-2.5 shrink-0"
              title="Voice Input (en-IN / kn-IN)"
            >
              <Mic className="w-4 h-4" />
            </button>
            <input
              type="text"
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="sf-input flex-1"
              placeholder={
                state.lang === 'kn'
                  ? 'ಬಜೆಟ್, ಉಳಿತಾಯ, SIP ಬಗ್ಗೆ ಕೇಳಿ...'
                  : 'Ask about your budget, savings, SIP, or expenses...'
              }
              autoComplete="off"
            />
            <button
              type="submit"
              disabled={isBusy}
              className="sf-btn-black px-4 py-2.5 text-[13px] flex items-center gap-1.5 shrink-0"
            >
              <span>{dict.btnSend}</span>
              <Send className="w-3.5 h-3.5 text-[#B2FCE3]" />
            </button>
          </form>
        </div>

        {/* Right Telemetry Panel */}
        <div className="flex flex-col gap-4">
          <div className="sf-card-black sea-stripes-dark p-5">
            <div className="font-mono-num text-[10px] uppercase tracking-widest text-[#B2FCE3] font-bold mb-3">
              {dict.liveSnapTitle}
            </div>
            <div className="space-y-2.5 text-[13px]">
              {[
                [state.lang === 'kn' ? 'ಆದಾಯ' : 'Income', formatInr(state.income)],
                [state.lang === 'kn' ? 'ಬಜೆಟ್' : 'Budget', formatInr(state.plannedBudget)],
                [state.lang === 'kn' ? 'ಖರ್ಚು' : 'Spent', formatInr(stats.spent)],
                [state.lang === 'kn' ? 'ಉಳಿಕೆ' : 'Remaining', formatInr(stats.remaining)],
                [state.lang === 'kn' ? 'ಉಳಿತಾಯ ದರ' : 'Savings Rate', `${stats.savingsRate}%`],
              ].map(([k, v]) => (
                <div
                  key={k}
                  className="flex justify-between border-b border-[#2A3330] pb-1.5"
                >
                  <span className="text-[#9CA8A5]">{k}</span>
                  <strong className="font-mono-num text-[#B2FCE3]">{v}</strong>
                </div>
              ))}
            </div>
          </div>

          <div className="sf-card p-4">
            <div
              className="font-mono-num text-[10px] uppercase tracking-widest font-bold mb-3"
              style={{ color: 'var(--card-muted)' }}
            >
              {dict.quickPromptsTitle}
            </div>
            <div className="flex flex-col gap-2">
              {quickTopics.map(([lbl, q]) => (
                <button
                  key={lbl}
                  type="button"
                  onClick={() => void sendChat(q)}
                  className="sf-btn-outline px-3 py-2 text-[12px] text-left flex justify-between items-center"
                >
                  <span>{lbl}</span>
                  <span>→</span>
                </button>
              ))}
            </div>
          </div>

          <div className="sf-card-green p-4 text-[12px] leading-relaxed">
            <div className="font-mono-num text-[10px] uppercase font-bold mb-1">
              BILINGUAL + VOICE NOTE
            </div>
            <span>{dict.voiceNote}</span>
          </div>
        </div>
      </div>
    </section>
  );
};
