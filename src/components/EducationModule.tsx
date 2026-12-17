import React, { useState } from 'react';
import { EDU_LESSONS, I18N, OFFICIAL_PORTALS } from '../data/constants';
import { LanguageCode } from '../types';

interface EducationModuleProps {
  lang: LanguageCode;
  onAskAiLesson: (topic: string) => void;
}

const EDU_CATEGORIES = ['All', 'Budgeting', 'Saving', 'Investing', 'Credit & Tax', 'Safety'];

export const EducationModule: React.FC<EducationModuleProps> = ({
  lang,
  onAskAiLesson,
}) => {
  const dict = I18N[lang];
  const [activeCat, setActiveCat] = useState('All');

  const lessons =
    activeCat === 'All'
      ? EDU_LESSONS
      : EDU_LESSONS.filter((l) => l.cat === activeCat);

  return (
    <section className="module-panel">
      <div className="micro-header">
        <span>{dict.mh06}</span>
        <span>FINANCIAL BOT · EN / ಕನ್ನಡ</span>
      </div>

      <div className="flex flex-wrap gap-2 mb-5">
        {EDU_CATEGORIES.map((c) => (
          <button
            key={c}
            type="button"
            onClick={() => setActiveCat(c)}
            className={`${
              activeCat === c ? 'sf-btn-black' : 'sf-btn-outline'
            } px-3.5 py-1.5 text-[12px]`}
          >
            {c}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-7">
        {lessons.map((l) => {
          const tips = lang === 'kn' ? l.knTip : l.enTip;
          return (
            <div
              key={l.enT}
              className="sf-card sf-card-hover overflow-hidden flex flex-col justify-between"
            >
              <div>
                <div className="h-3 w-full sea-stripes border-b border-current" />
                <div className="p-4">
                  <span className="font-mono-num text-[10px] font-bold uppercase px-2 py-0.5 bg-[#B2FCE3] text-black border border-black">
                    {l.cat}
                  </span>
                  <h4 className="font-display font-bold text-[15px] mt-2.5">
                    {lang === 'kn' ? l.knT : l.enT}
                  </h4>
                  <p className="text-[12.5px] mt-1.5" style={{ color: 'var(--card-muted)' }}>
                    {lang === 'kn' ? l.knS : l.enS}
                  </p>
                  <ul className="mt-3 space-y-1 text-[12px]">
                    {tips.map((t) => (
                      <li key={t} className="flex items-start gap-2">
                        <span className="text-[#0B6E4F] font-bold">✓</span>
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="px-4 pb-4">
                <button
                  type="button"
                  onClick={() => onAskAiLesson(`Explain: ${l.enT}`)}
                  className="sf-btn-outline w-full py-1.5 text-[12px]"
                >
                  Ask AI About This →
                </button>
              </div>
            </div>
          );
        })}
      </div>

      <div className="sf-card p-5">
        <div className="flex items-center justify-between mb-4">
          <h3 className="font-display font-bold text-[15px] uppercase">
            {dict.officialPortalsTitle}
          </h3>
          <span className="font-mono-num text-[10px] px-2 py-0.5 bg-[#B2FCE3] text-black border border-black font-bold">
            DIRECT LINKS
          </span>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3.5">
          {OFFICIAL_PORTALS.map((p) => (
            <a
              key={p.name}
              href={p.url}
              target="_blank"
              rel="noopener noreferrer"
              className="sf-card sf-card-hover p-3.5 block no-underline"
            >
              <div className="flex justify-between items-center font-bold text-[13px]">
                <span>{p.name}</span>
                <span>↗</span>
              </div>
              <div className="text-[11.5px] mt-1" style={{ color: 'var(--card-muted)' }}>
                {p.desc}
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
