import React, { useEffect, useState } from 'react';
import { BookMarked, BookOpen, GraduationCap, Home, Layers } from 'lucide-react';
import { ChoiceKey, MasteryProgress, PartType, VocabItem } from './types/toeic';
import { Dashboard } from './components/Dashboard';
import { PartMasteryView } from './components/PartMasteryView';
import { MockTestView } from './components/MockTestView';
import { FormulaCheatSheet } from './components/FormulaCheatSheet';
import { VocabView } from './components/VocabView';

type MainTab = 'home' | 'mastery' | 'mock' | 'vocab' | 'formulas';

const STORAGE_KEY = 'toeic-rc-990-master-progress-v1';
const VOCAB_CUSTOM_KEY = 'toeic-rc-990-vocab-custom-v1';
const VOCAB_MASTERED_KEY = 'toeic-rc-990-vocab-mastered-v1';
const VOCAB_STARRED_KEY = 'toeic-rc-990-vocab-starred-v1';

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (raw) return JSON.parse(raw);
  } catch {
    // ignore
  }
  return fallback;
}

export default function App() {
  const [tab, setTab] = useState<MainTab>('home');
  const [activePart, setActivePart] = useState<PartType>('part5');
  const [progress, setProgress] = useState<MasteryProgress>(() =>
    loadJson<MasteryProgress>(STORAGE_KEY, { solved: {} })
  );
  const [customWords, setCustomWords] = useState<VocabItem[]>(() =>
    loadJson<VocabItem[]>(VOCAB_CUSTOM_KEY, [])
  );
  const [masteredIds, setMasteredIds] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(VOCAB_MASTERED_KEY, {})
  );
  const [starredIds, setStarredIds] = useState<Record<string, boolean>>(() =>
    loadJson<Record<string, boolean>>(VOCAB_STARRED_KEY, {})
  );

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    } catch {
      // ignore
    }
  }, [progress]);

  useEffect(() => {
    try {
      localStorage.setItem(VOCAB_CUSTOM_KEY, JSON.stringify(customWords));
    } catch {
      // ignore
    }
  }, [customWords]);

  useEffect(() => {
    try {
      localStorage.setItem(VOCAB_MASTERED_KEY, JSON.stringify(masteredIds));
    } catch {
      // ignore
    }
  }, [masteredIds]);

  useEffect(() => {
    try {
      localStorage.setItem(VOCAB_STARRED_KEY, JSON.stringify(starredIds));
    } catch {
      // ignore
    }
  }, [starredIds]);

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

  const handleAddCustomWord = (item: Omit<VocabItem, 'id' | 'part' | 'isCustom'>) => {
    const newItem: VocabItem = {
      ...item,
      id: `custom-${Date.now()}`,
      part: '내 단어',
      isCustom: true,
    };
    setCustomWords((prev) => [newItem, ...prev]);
  };

  const handleDeleteCustomWord = (id: string) => {
    setCustomWords((prev) => prev.filter((w) => w.id !== id));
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
              className={`nav-tab ${tab === 'vocab' ? 'active' : ''}`}
              onClick={() => setTab('vocab')}
            >
              <BookMarked size={16} /> 단어장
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
            onOpenVocab={() => setTab('vocab')}
          />
        )}

        {tab === 'mastery' && (
          <PartMasteryView
            activePart={activePart}
            onChangePart={setActivePart}
            progress={progress}
            onRecordAnswer={handleRecordAnswer}
            onResetPart={handleResetPart}
            onQuickAddWord={handleAddCustomWord}
          />
        )}

        {tab === 'mock' && <MockTestView />}

        {tab === 'vocab' && (
          <VocabView
            customWords={customWords}
            masteredIds={masteredIds}
            starredIds={starredIds}
            onToggleMastered={(id) =>
              setMasteredIds((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onToggleStarred={(id) =>
              setStarredIds((prev) => ({ ...prev, [id]: !prev[id] }))
            }
            onAddCustomWord={handleAddCustomWord}
            onDeleteCustomWord={handleDeleteCustomWord}
          />
        )}

        {tab === 'formulas' && <FormulaCheatSheet />}
      </main>
    </div>
  );
}
