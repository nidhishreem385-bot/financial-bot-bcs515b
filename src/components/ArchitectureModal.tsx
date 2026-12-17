import React, { useState } from 'react';
import { X } from 'lucide-react';

interface ArchitectureModalProps {
  isOpen: boolean;
  onClose: () => void;
  onToast: (msg: string) => void;
}

const FASTAPI_SNIPPET = `import os, httpx
from fastapi import FastAPI
from pydantic import BaseModel

app = FastAPI()

class ChatReq(BaseModel):
    message: str
    lang: str = "en"

@app.post("/api/chat")
async def chat(req: ChatReq):
    api_key = os.environ["OPENAI_API_KEY"]  # Strictly server-side .env
    async with httpx.AsyncClient() as client:
        res = await client.post(
            "https://api.openai.com/v1/responses",
            headers={"Authorization": f"Bearer {api_key}"},
            json={
                "model": "gpt-6-luna",
                "instructions": f"Reply in {'Kannada' if req.lang=='kn' else 'English'}. Be a concise personal finance assistant.",
                "input": req.message
            },
            timeout=20.0
        )
    data = res.json()
    return {"reply": data.get("output_text", "")}`;

export const ArchitectureModal: React.FC<ArchitectureModalProps> = ({
  isOpen,
  onClose,
  onToast,
}) => {
  const [activeTab, setActiveTab] = useState(0);

  if (!isOpen) return null;

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(FASTAPI_SNIPPET);
      onToast('FastAPI snippet copied');
    } catch {
      const ta = document.createElement('textarea');
      ta.value = FASTAPI_SNIPPET;
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      ta.remove();
      onToast('FastAPI snippet copied');
    }
  };

  return (
    <div
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
      className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4"
    >
      <div className="sf-card w-full max-w-4xl max-h-[90vh] overflow-y-auto p-6 sm:p-7">
        <div className="flex items-start justify-between border-b-[1.5px] border-current pb-3 mb-5">
          <div>
            <div
              className="font-mono-num text-[11px] font-bold uppercase"
              style={{ color: 'var(--card-muted)' }}
            >
              Brand Guidelines | 07
            </div>
            <h2 className="font-display font-black text-xl sm:text-2xl mt-0.5">
              ARCHITECTURE &amp; API BLUEPRINT
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="sf-btn-outline p-2"
            aria-label="Close modal"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="flex flex-wrap gap-2 mb-5">
          {[
            '1. 3-Tier Architecture',
            '2. OpenAI Responses API',
            '3. Bilingual & Voice Pipeline',
          ].map((label, idx) => (
            <button
              key={label}
              type="button"
              onClick={() => setActiveTab(idx)}
              className={`${
                activeTab === idx ? 'sf-btn-black' : 'sf-btn-outline'
              } px-3.5 py-1.5 text-[12px]`}
            >
              {label}
            </button>
          ))}
        </div>

        {activeTab === 0 && (
          <div>
            <div className="sf-card p-4 bg-[#E3E8E7] border-black mb-4 overflow-x-auto">
              <svg viewBox="0 0 760 175" className="w-full min-w-[600px]" fontFamily="Space Grotesk, sans-serif">
                {/* Tier 1 */}
                <rect x="15" y="25" width="210" height="125" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
                <rect x="15" y="25" width="210" height="28" rx="4" fill="#B2FCE3" stroke="#000000" strokeWidth="2" />
                <text x="120" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#000000">
                  TIER 1: BROWSER UI
                </text>
                <text x="120" y="76" textAnchor="middle" fontSize="12" fontWeight="600" fill="#000000">
                  HTML / Tailwind / JS
                </text>
                <text x="120" y="98" textAnchor="middle" fontSize="11" fill="#3D4744">
                  Web Speech API (en-IN / kn-IN)
                </text>
                <text x="120" y="120" textAnchor="middle" fontSize="11" fill="#3D4744">
                  Chart.js + Local Persistence
                </text>

                {/* Arrow 1 */}
                <line x1="225" y1="88" x2="275" y2="88" stroke="#000000" strokeWidth="2.5" />
                <polygon points="275,88 265,82 265,94" fill="#000000" />

                {/* Tier 2 */}
                <rect x="275" y="25" width="210" height="125" rx="6" fill="#000000" stroke="#000000" strokeWidth="2" />
                <rect x="275" y="25" width="210" height="28" rx="4" fill="#B2FCE3" stroke="#000000" strokeWidth="2" />
                <text x="380" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#000000">
                  TIER 2: BACKEND PROXY
                </text>
                <text x="380" y="76" textAnchor="middle" fontSize="12" fontWeight="600" fill="#FFFFFF">
                  Python FastAPI / Node
                </text>
                <text x="380" y="98" textAnchor="middle" fontSize="11" fill="#B2FCE3">
                  Server-Side .env API Key
                </text>
                <text x="380" y="120" textAnchor="middle" fontSize="11" fill="#9CA8A5">
                  Prompt Guardrails &amp; Auth
                </text>

                {/* Arrow 2 */}
                <line x1="485" y1="88" x2="535" y2="88" stroke="#000000" strokeWidth="2.5" />
                <polygon points="535,88 525,82 525,94" fill="#000000" />

                {/* Tier 3 */}
                <rect x="535" y="25" width="210" height="125" rx="6" fill="#FFFFFF" stroke="#000000" strokeWidth="2" />
                <rect x="535" y="25" width="210" height="28" rx="4" fill="#B2FCE3" stroke="#000000" strokeWidth="2" />
                <text x="640" y="43" textAnchor="middle" fontSize="11" fontWeight="700" fill="#000000">
                  TIER 3: AI &amp; DATABASE
                </text>
                <text x="640" y="76" textAnchor="middle" fontSize="12" fontWeight="600" fill="#000000">
                  OpenAI Responses API
                </text>
                <text x="640" y="98" textAnchor="middle" fontSize="11" fill="#3D4744">
                  gpt-6-luna / gpt-6.1-terra
                </text>
                <text x="640" y="120" textAnchor="middle" fontSize="11" fill="#3D4744">
                  MySQL Relational Storage
                </text>
              </svg>
            </div>
            <p className="text-[13px]" style={{ color: 'var(--card-muted)' }}>
              Separating presentation, backend proxy, and AI inference guarantees that API keys remain strictly server-side while bilingual financial context stays synced across all six modules.
            </p>
          </div>
        )}

        {activeTab === 1 && (
          <div className="space-y-4">
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-[12px]">
              <div className="sf-card-green p-3">
                <div className="font-mono-num font-bold">gpt-6-luna</div>
                <div className="font-mono-num text-[11px] mt-1">$0.10 / $0.50 per 1M</div>
              </div>
              <div className="sf-card p-3">
                <div className="font-mono-num font-bold">gpt-6.1-terra</div>
                <div className="font-mono-num text-[11px] mt-1">$1 / $5 per 1M</div>
              </div>
              <div className="sf-card p-3">
                <div className="font-mono-num font-bold">gpt-6.2-sol</div>
                <div className="font-mono-num text-[11px] mt-1">$2 / $10 per 1M</div>
              </div>
              <div className="sf-card p-3">
                <div className="font-mono-num font-bold">gpt-6.3-astra</div>
                <div className="font-mono-num text-[11px] mt-1">$8 / $40 per 1M</div>
              </div>
            </div>
            <div className="relative">
              <button
                type="button"
                onClick={() => void copyCode()}
                className="absolute top-2.5 right-2.5 sf-btn-primary px-2.5 py-1 text-[11px]"
              >
                Copy Code
              </button>
              <pre className="bg-black text-[#B2FCE3] p-4 rounded border border-black font-mono-num text-[11.5px] overflow-x-auto leading-relaxed">
                {FASTAPI_SNIPPET}
              </pre>
            </div>
          </div>
        )}

        {activeTab === 2 && (
          <div className="space-y-3 text-[13px]">
            <div className="sf-card p-4">
              <div className="font-bold mb-1">Web Speech API Voice Pipeline</div>
              <p style={{ color: 'var(--card-muted)' }}>
                Toggling <strong>EN | ಕನ್ನಡ</strong> dynamically switches{' '}
                <code>recognition.lang</code> between <code>en-IN</code> (Indian English) and{' '}
                <code>kn-IN</code> (Kannada), streaming live transcripts straight into the chat composer.
              </p>
            </div>
            <div className="sf-card p-4">
              <div className="font-bold mb-2">BCS515B Feature Checklist</div>
              <ul className="space-y-1.5 font-mono-num text-[12px]">
                <li>[✓] English &amp; Kannada Bilingual Support</li>
                <li>[✓] Live Voice Input (en-IN / kn-IN) + TTS Read Aloud</li>
                <li>[✓] Contextual Suggested Question Chips</li>
                <li>[✓] Interactive Action Buttons (Copy, Read, Simplify, Deep Links)</li>
                <li>[✓] Direct Navigation Links to Official Financial Portals</li>
              </ul>
            </div>
          </div>
        )}

        <div
          className="mt-6 pt-3 border-t border-[var(--divider-line)] flex flex-wrap justify-between gap-2 text-[11.5px] font-mono-num"
          style={{ color: 'var(--card-muted)' }}
        >
          <span>
            <strong>Nidhishree M | 4RA24CS077</strong> · CSE
          </span>
          <span>Artificial Intelligence (BCS515B) · 18 December 2026</span>
        </div>
      </div>
    </div>
  );
};
