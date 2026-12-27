import React, { useEffect, useState } from 'react';
import { BookOpen, GraduationCap, Home, Layers } from 'lucide-react';
import { ChoiceKey, MasteryProgress, PartType } from './types/toeic';
import { Dashboard } from './components/Dashboard';
import { PartMasteryView } from './components/PartMasteryView';
import { MockTestView } from './components/MockTestView';
import { FormulaCheatSheet } from './components/FormulaCheatSheet';

type MainTab = 'home' | 'mastery' | 'mock' | 'formulas';

const STORAGE_KEY = 'toeic-rc-990-master-progress-v1';

export default function App() {
  const [tab, setTab] = useState<MainTab>('home');
  const [activePart, setActivePart] = useState<PartType>('part5');
  const [progress, setProgress] = useState<MasteryProgress>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore storage errors
    }
    return { solved: {} };
  });

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore storage errors
    }
  }, [progress]);

  const handleRecordAnswer = (
    questionId: string,
    selected: ChoiceKey,
    correct: boolean,
    seconds: number
  ) => {
    setProgress((prev) => ({
      solved: {
        ...prev.solved,
        [questionId]: { selected, correct, seconds },
      },
    }));
  };

  const handleResetPart = (questionIds: string[]) => {
    setProgress((prev) => {
      const next = { ...prev.solved };
      questionIds.forEach((id) => delete next[id]);
      return { solved: next };
    });
  };

  return (
    <div>
      <header className="navbar">
        <div className="navbar-inner">
          <button type="button" className="brand" onClick={() => setTab('home')}>
            <span className="brand-badge">990 RC</span>
            <span>토익 RC 파트별 마스터</span>
          </button>

          <nav className="nav-tabs">
            <button
              type="button"
              className={`nav-tab ${tab === 'home' ? 'active' : ''}`}
              onClick={() => setTab('home')}
            >
              <Home size={16} /> 홈
            </button>
            <button
              type="button"
              className={`nav-tab ${tab === 'mastery' ? 'active' : ''}`}
              onClick={() => setTab('mastery')}
            >
              <Layers size={16} /> 파트별 마스터
            </button>
            <button
              type="button"
              className={`nav-tab ${tab === 'mock' ? 'active' : ''}`}
              onClick={() => setTab('mock')}
            >
              <GraduationCap size={16} /> 실전 모의고사
            </button>
            <button
              type="button"
              className={`nav-tab ${tab === 'formulas' ? 'active' : ''}`}
              onClick={() => setTab('formulas')}
            >
              <BookOpen size={16} /> 3초 공식집
            </button>
          </nav>
        </div>
      </header>

      <main className="container">
        {tab === 'home' && (
          <Dashboard
            progress={progress}
            onSelectPart={(part) => {
              setActivePart(part);
              setTab('mastery');
            }}
            onStartMock={() => setTab('mock')}
            onOpenFormulas={() => setTab('formulas')}
          />
        )}

        {tab === 'mastery' && (
          <PartMasteryView
            activePart={activePart}
            onChangePart={setActivePart}
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onResetPart={handleResetPart}
          />
        )}

        {tab === 'mock' && <MockTestView />}

        {tab === 'formulas' && <FormulaCheatSheet />}
      </main>
    </div>
  );
}
