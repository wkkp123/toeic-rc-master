import React, { useState } from 'react';
import { AlertTriangle, BookOpen, Zap } from 'lucide-react';
import { FORMULA_CARDS } from '../data/formulaData';
import { PartType } from '../types/toeic';

export const FormulaCheatSheet: React.FC = () => {
  const [filter, setFilter] = useState<'all' | PartType>('all');

  const filtered =
    filter === 'all'
      ? FORMULA_CARDS
      : FORMULA_CARDS.filter((f) => f.part === filter);

  const partLabel: Record<PartType, string> = {
    part5: 'Part 5',
    part6: 'Part 6',
    part7: 'Part 7',
  };

  return (
    <div>
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
          marginBottom: 20,
        }}
      >
        <div>
          <h2
            style={{
              fontSize: '1.4rem',
              fontWeight: 800,
              display: 'flex',
              alignItems: 'center',
              gap: 8,
            }}
          >
            <BookOpen size={22} color="var(--primary)" /> 990 마스터 3초 공식집
          </h2>
          <p style={{ color: 'var(--text-secondary)', fontSize: '0.92rem', marginTop: 4 }}>
            시험장 들어가기 전 딱 3분만 훑어봐도 RC 50점이 오르는 핵심 패턴만 모았습니다.
          </p>
        </div>

        <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
          {(['all', 'part5', 'part6', 'part7'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              className={`btn btn-sm ${filter === tab ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => setFilter(tab)}
            >
              {tab === 'all' ? '전체 공식' : partLabel[tab]}
            </button>
          ))}
        </div>
      </div>

      <div className="grid-2">
        {filtered.map((card) => (
          <div key={card.id} className="card" style={{ padding: 20, display: 'flex', flexDirection: 'column', gap: 12 }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
              <div style={{ display: 'flex', gap: 6, alignItems: 'center' }}>
                <span className="badge badge-indigo">{partLabel[card.part]}</span>
                <span className="badge badge-slate">{card.tag}</span>
              </div>
              <span className="badge badge-emerald">
                <Zap size={12} /> {card.speedTip}
              </span>
            </div>

            <h3 style={{ fontSize: '1.06rem', fontWeight: 800 }}>{card.title}</h3>

            <div
              style={{
                background: 'var(--surface-subtle)',
                borderRadius: 10,
                padding: '10px 14px',
                fontSize: '0.88rem',
                fontWeight: 600,
                color: '#1e293b',
              }}
            >
              📌 공식: {card.pattern}
            </div>

            <div style={{ fontSize: '0.88rem', color: 'var(--text-secondary)' }}>
              <strong>예시:</strong>{' '}
              <span style={{ fontFamily: 'ui-monospace, Menlo, monospace', color: 'var(--primary)' }}>
                {card.example}
              </span>
            </div>

            <div className="callout-trap" style={{ marginTop: 'auto', display: 'flex', gap: 8, alignItems: 'flex-start' }}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>수능 2등급 주의:</strong> {card.csatWarning}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
