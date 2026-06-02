import { useState } from 'react';
import { childAnalyses, analysisDisclaimer } from '../data/mockAnalysis';

export default function ChildrenAnalysis() {
  const [openId, setOpenId] = useState(childAnalyses[0]?.childName ?? null);

  return (
    <div className="analysis">
      <header className="analysis__header">
        <span className="analysis__eyebrow">先生 / AI による見立て</span>
        <h2 className="analysis__title">子どもたちの様子</h2>
        <p className="analysis__lead">
          ここ1〜2ヶ月の気づきの投稿から、AIが「どんな子か」を言葉にしてみました。
        </p>
        <p className="analysis__note">{analysisDisclaimer}</p>
      </header>

      <div className="analysis__list">
        {childAnalyses.map((a) => {
          const isOpen = openId === a.childName;
          return (
            <article
              key={a.childName}
              className={`analysis-card ${isOpen ? 'analysis-card--open' : ''}`}
            >
              <button
                type="button"
                className="analysis-card__head"
                onClick={() => setOpenId(isOpen ? null : a.childName)}
                aria-expanded={isOpen}
              >
                <span className="analysis-card__name">
                  <span className="analysis-card__avatar">子</span>
                  <span>
                    <span className="analysis-card__title">{a.childName}</span>
                    <span className="analysis-card__group">{a.group}</span>
                  </span>
                </span>
                <span className="analysis-card__meta">
                  {a.postsAnalyzed}件の気づきから
                </span>
              </button>

              {isOpen && (
                <div className="analysis-card__body">
                  <p className="analysis-card__summary">{a.summary}</p>

                  <h4 className="analysis-card__section">傾向として</h4>
                  <ul className="analysis-card__traits">
                    {a.traits.map((t, i) => (
                      <li key={i}>{t}</li>
                    ))}
                  </ul>

                  <h4 className="analysis-card__section">最近よく書いていること</h4>
                  <ul className="analysis-card__chips">
                    {a.recentThemes.map((t) => (
                      <li key={t} className="analysis-card__chip">
                        {t}
                      </li>
                    ))}
                  </ul>

                  <div className="analysis-card__nudge">
                    <span className="analysis-card__nudge-mark">●</span>
                    <p>{a.nudge}</p>
                  </div>

                  <p className="analysis-card__period">対象期間: {a.period}</p>
                </div>
              )}
            </article>
          );
        })}
      </div>
    </div>
  );
}
