import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Filter,
  Keyboard,
  Languages,
  Plus,
  RotateCcw,
  Sparkles,
  Target,
  XCircle,
  Zap,
} from 'lucide-react';
import { ChoiceItem, ChoiceKey, MasteryProgress, PartType, VocabItem } from '../types/toeic';
import { PART5_QUESTIONS } from '../data/part5Data';
import { PART6_PASSAGES } from '../data/part6Data';
import { PART7_SETS } from '../data/part7Data';
import { PART7_TRANSLATIONS } from '../data/part7Translations';
import { renderHighlightedText, renderPart6Body } from '../utils/highlight';
import { getPart7Playbook } from '../utils/part7Playbook';

interface PartMasteryViewProps {
  activePart: PartType;
  onChangePart: (part: PartType) => void;
  progress: MasteryProgress;
  onRecordAnswer: (questionId: string, selected: ChoiceKey, correct: boolean, seconds: number) => void;
  onResetPart: (questionIds: string[]) => void;
  onQuickAddWord?: (item: Omit<VocabItem, 'id' | 'part' | 'isCustom'>) => void;
}

const KEY_TO_CHOICE: Record<string, ChoiceKey> = {
  '1': 'A',
  '2': 'B',
  '3': 'C',
  '4': 'D',
  a: 'A',
  b: 'B',
  c: 'C',
  d: 'D',
};

const CHOICE_TO_NUM: Record<ChoiceKey, string> = {
  A: '1',
  B: '2',
  C: '3',
  D: '4',
};

export const PartMasteryView: React.FC<PartMasteryViewProps> = ({
  activePart,
  onChangePart,
  progress,
  onRecordAnswer,
  onResetPart,
  onQuickAddWord,
}) => {
  const [showQuickVocab, setShowQuickVocab] = useState(false);
  const [quickWord, setQuickWord] = useState('');
  const [quickMeaning, setQuickMeaning] = useState('');
  const [quickSavedMsg, setQuickSavedMsg] = useState(false);
  const [showPlaybook, setShowPlaybook] = useState(true);
  // Part 5 filters
  const [p5StatusFilter, setP5StatusFilter] = useState<'all' | 'unsolved' | 'wrong'>('all');
  const [p5CategoryFilter, setP5CategoryFilter] = useState<string>('all');

  const p5Categories = useMemo(
    () => Array.from(new Set(PART5_QUESTIONS.map((q) => q.category))),
    []
  );

  const filteredPart5 = useMemo(() => {
    return PART5_QUESTIONS.filter((q) => {
      if (p5CategoryFilter === '990 킬러') {
        if (q.difficulty !== '990 킬러') return false;
      } else if (p5CategoryFilter !== 'all' && q.category !== p5CategoryFilter) {
        return false;
      }

      const rec = progress.solved[q.id];
      if (p5StatusFilter === 'unsolved') return !rec;
      if (p5StatusFilter === 'wrong') return Boolean(rec && !rec.correct);
      return true;
    });
  }, [p5CategoryFilter, p5StatusFilter, progress.solved]);

  const [p5Index, setP5Index] = useState(0);
  const [p6SetIndex, setP6SetIndex] = useState(0);
  const [p6QIndex, setP6QIndex] = useState(0);
  const [p7SetIndex, setP7SetIndex] = useState(0);
  const [p7QIndex, setP7QIndex] = useState(0);

  const [peekClues, setPeekClues] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Clamp Part 5 index when filter list shrinks
  const safeP5Index = filteredPart5.length > 0 ? Math.min(p5Index, filteredPart5.length - 1) : 0;
  useEffect(() => {
    if (p5Index !== safeP5Index) setP5Index(safeP5Index);
  }, [p5Index, safeP5Index]);

  const currentP5 = filteredPart5[safeP5Index];
  const currentP6Passage = PART6_PASSAGES[p6SetIndex];
  const currentP6Q = currentP6Passage.questions[p6QIndex];
  const currentP7Set = PART7_SETS[p7SetIndex];
  const currentP7Q = currentP7Set.questions[p7QIndex];

  const currentQId =
    activePart === 'part5'
      ? currentP5?.id ?? ''
      : activePart === 'part6'
      ? currentP6Q.id
      : currentP7Q.id;

  const currentRecord = currentQId ? progress.solved[currentQId] : undefined;

  useEffect(() => {
    setPeekClues(false);
    setShowTranslation(false);
    setElapsedSec(0);
  }, [currentQId]);

  useEffect(() => {
    if (!currentQId || currentRecord) return;
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentQId, currentRecord]);

  const goNext = useCallback(() => {
    if (activePart === 'part5') {
      if (safeP5Index < filteredPart5.length - 1) {
        setP5Index(safeP5Index + 1);
      }
    } else if (activePart === 'part6') {
      if (p6QIndex < currentP6Passage.questions.length - 1) {
        setP6QIndex(p6QIndex + 1);
      } else if (p6SetIndex < PART6_PASSAGES.length - 1) {
        setP6SetIndex(p6SetIndex + 1);
        setP6QIndex(0);
      }
    } else {
      if (p7QIndex < currentP7Set.questions.length - 1) {
        setP7QIndex(p7QIndex + 1);
      } else if (p7SetIndex < PART7_SETS.length - 1) {
        setP7SetIndex(p7SetIndex + 1);
        setP7QIndex(0);
      }
    }
  }, [
    activePart,
    safeP5Index,
    filteredPart5.length,
    p6QIndex,
    currentP6Passage.questions.length,
    p6SetIndex,
    p7QIndex,
    currentP7Set.questions.length,
    p7SetIndex,
  ]);

  const goPrev = useCallback(() => {
    if (activePart === 'part5') {
      if (safeP5Index > 0) setP5Index(safeP5Index - 1);
    } else if (activePart === 'part6') {
      if (p6QIndex > 0) {
        setP6QIndex(p6QIndex - 1);
      } else if (p6SetIndex > 0) {
        const prevPassage = PART6_PASSAGES[p6SetIndex - 1];
        setP6SetIndex(p6SetIndex - 1);
        setP6QIndex(prevPassage.questions.length - 1);
      }
    } else {
      if (p7QIndex > 0) {
        setP7QIndex(p7QIndex - 1);
      } else if (p7SetIndex > 0) {
        const prevSet = PART7_SETS[p7SetIndex - 1];
        setP7SetIndex(p7SetIndex - 1);
        setP7QIndex(prevSet.questions.length - 1);
      }
    }
  }, [activePart, safeP5Index, p6QIndex, p6SetIndex, p7QIndex, p7SetIndex]);

  const selectCurrentChoice = useCallback(
    (key: ChoiceKey) => {
      if (!currentQId || currentRecord) return;
      const answer =
        activePart === 'part5'
          ? currentP5?.answer
          : activePart === 'part6'
          ? currentP6Q.answer
          : currentP7Q.answer;
      if (!answer) return;
      onRecordAnswer(currentQId, key, key === answer, Math.max(1, elapsedSec));
    },
    [activePart, currentP5, currentP6Q, currentP7Q, currentQId, currentRecord, elapsedSec, onRecordAnswer]
  );

  // Keyboard shortcuts: 1-4 / A-D select, Space/Enter/ArrowRight next, ArrowLeft prev, H clue, T translation, R retry
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' ||
          target.tagName === 'TEXTAREA' ||
          target.tagName === 'SELECT' ||
          target.isContentEditable)
      ) {
        return;
      }

      const lower = e.key.toLowerCase();

      if (KEY_TO_CHOICE[lower]) {
        e.preventDefault();
        selectCurrentChoice(KEY_TO_CHOICE[lower]);
        return;
      }

      if (e.code === 'Space' || e.key === 'ArrowRight' || e.key === 'Enter') {
        // Space or Enter advances to next question (prevent page scroll on Space)
        e.preventDefault();
        goNext();
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        goPrev();
        return;
      }

      if (lower === 'h') {
        e.preventDefault();
        setPeekClues((v) => !v);
        return;
      }

      if (lower === 't') {
        e.preventDefault();
        setShowTranslation((v) => !v);
        return;
      }

      if (lower === 'r' && currentQId && currentRecord) {
        e.preventDefault();
        onResetPart([currentQId]);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectCurrentChoice, goNext, goPrev, currentQId, currentRecord, onResetPart]);

  const showHighlights = Boolean(currentRecord) || peekClues;

  const renderChoiceButton = (choice: ChoiceItem, answer: ChoiceKey) => {
    const isAnswered = Boolean(currentRecord);
    const isSelected = currentRecord?.selected === choice.key;
    const isCorrect = choice.key === answer;

    let statusClass = '';
    if (isAnswered) {
      if (isCorrect) statusClass = 'correct';
      else if (isSelected) statusClass = 'wrong';
    }

    return (
      <button
        key={choice.key}
        type="button"
        disabled={isAnswered}
        onClick={() => selectCurrentChoice(choice.key)}
        className={`choice-btn ${statusClass}`}
      >
        <span className="choice-key">{choice.key}</span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '0.96rem', color: 'var(--text)' }}>
              {choice.text}
            </span>
            {isAnswered && isCorrect && (
              <span className="badge badge-emerald">
                <CheckCircle2 size={12} /> 정답
              </span>
            )}
            {isAnswered && isSelected && !isCorrect && (
              <span className="badge badge-rose">
                <XCircle size={12} /> 내 선택
              </span>
            )}
            {isAnswered && choice.isTrap && !isCorrect && (
              <span className="badge badge-amber">단골 함정</span>
            )}
            {!isAnswered && (
              <span className="kbd-key kbd-hint">{CHOICE_TO_NUM[choice.key]}</span>
            )}
          </div>
          {isAnswered && (
            <p
              style={{
                fontSize: '0.84rem',
                color: 'var(--text-secondary)',
                marginTop: 6,
                lineHeight: 1.5,
              }}
            >
              {choice.explanation}
            </p>
          )}
        </div>
      </button>
    );
  };

  const renderMasterExplanation = (
    formulaTitle: string,
    threeSecRule: string,
    csatTrapNote: string,
    targetSeconds: number,
    paraphrases?: { passageText: string; choiceText: string; note: string }[],
    translation?: string
  ) => {
    if (!currentRecord) return null;
    const withinPace = currentRecord.seconds <= targetSeconds;

    return (
      <div className="master-panel">
        <div className="master-panel-header">
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, fontWeight: 800, color: 'var(--primary)' }}>
            <Sparkles size={17} /> 990 마스터의 3초 풀이 공식
          </div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
            <span className={`badge ${withinPace ? 'badge-emerald' : 'badge-amber'}`}>
              <Clock size={12} /> {currentRecord.seconds}초 소요 (목표 {targetSeconds}초)
            </span>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => onResetPart([currentQId])}
              title="이 문제만 다시 풀기 (단축키 R)"
            >
              <RotateCcw size={13} />
            </button>
          </div>
        </div>

        <div className="master-panel-body">
          <div>
            <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 4 }}>
              ⚡ {formulaTitle}
            </div>
            <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>{threeSecRule}</p>
          </div>

          {paraphrases && paraphrases.length > 0 && (
            <div className="paraphrase-card">
              <div style={{ fontWeight: 800, color: '#065f46', marginBottom: 6 }}>
                🔁 핵심 패러프레이징 치환 맵 (지문 원문 → 정답 표현)
              </div>
              {paraphrases.map((p, i) => (
                <div key={i} style={{ marginTop: i > 0 ? 10 : 0 }}>
                  <div className="paraphrase-row">
                    <span className="para-chip">{p.passageText}</span>
                    <span style={{ fontWeight: 800, color: '#059669' }}>→</span>
                    <span className="para-chip" style={{ background: '#ecfdf5' }}>
                      {p.choiceText}
                    </span>
                  </div>
                  <div style={{ fontSize: '0.82rem', color: '#047857', marginTop: 4 }}>
                    {p.note}
                  </div>
                </div>
              ))}
            </div>
          )}

          <div className="callout-trap" style={{ display: 'flex', gap: 8, alignItems: 'flex-start' }}>
            <AlertTriangle size={17} style={{ flexShrink: 0, marginTop: 2 }} />
            <div>
              <strong>수능 2등급 함정 포인트:</strong> {csatTrapNote}
            </div>
          </div>

          {translation && (
            <div>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                onClick={() => setShowTranslation((v) => !v)}
              >
                <Languages size={14} /> {showTranslation ? '해석 숨기기 (T)' : '한글 해석 보기 (T)'}
              </button>
              {showTranslation && (
                <div
                  style={{
                    marginTop: 10,
                    padding: '12px 14px',
                    background: 'var(--surface-subtle)',
                    borderRadius: 10,
                    fontSize: '0.88rem',
                    color: 'var(--text-secondary)',
                    whiteSpace: 'pre-line',
                  }}
                >
                  {translation}
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    );
  };

  const part6TotalQ = PART6_PASSAGES.reduce((acc, p) => acc + p.questions.length, 0);
  const part7TotalQ = PART7_SETS.reduce((acc, s) => acc + s.questions.length, 0);

  const partIds =
    activePart === 'part5'
      ? PART5_QUESTIONS.map((q) => q.id)
      : activePart === 'part6'
      ? PART6_PASSAGES.flatMap((p) => p.questions.map((q) => q.id))
      : PART7_SETS.flatMap((s) => s.questions.map((q) => q.id));

  const isAtStart =
    activePart === 'part5'
      ? safeP5Index === 0
      : activePart === 'part6'
      ? p6SetIndex === 0 && p6QIndex === 0
      : p7SetIndex === 0 && p7QIndex === 0;

  const isAtEnd =
    activePart === 'part5'
      ? safeP5Index >= filteredPart5.length - 1
      : activePart === 'part6'
      ? p6SetIndex === PART6_PASSAGES.length - 1 && p6QIndex === currentP6Passage.questions.length - 1
      : p7SetIndex === PART7_SETS.length - 1 && p7QIndex === currentP7Set.questions.length - 1;

  return (
    <div>
      {/* Part selector bar */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 12,
        }}
      >
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          {(
            [
              { id: 'part5', label: `Part 5 단문 (${PART5_QUESTIONS.length}Q)` },
              { id: 'part6', label: `Part 6 장문 (${PART6_PASSAGES.length}지문 ${part6TotalQ}Q)` },
              { id: 'part7', label: `Part 7 독해 (${PART7_SETS.length}세트 ${part7TotalQ}Q)` },
            ] as const
          ).map((t) => (
            <button
              key={t.id}
              type="button"
              className={`btn btn-sm ${activePart === t.id ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => onChangePart(t.id)}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${showHighlights ? 'btn-soft' : 'btn-secondary'}`}
            onClick={() => setPeekClues((v) => !v)}
          >
            {showHighlights ? <Eye size={14} /> : <EyeOff size={14} />}
            {showHighlights ? '단서 ON (H)' : '단서 미리보기 (H)'}
          </button>
          <button
            type="button"
            className={`btn btn-sm ${showTranslation ? 'btn-soft' : 'btn-secondary'}`}
            onClick={() => setShowTranslation((v) => !v)}
          >
            <Languages size={14} /> {showTranslation ? '해석 ON (T)' : '전문 해석 (T)'}
          </button>
          {activePart === 'part7' && (
            <button
              type="button"
              className={`btn btn-sm ${showPlaybook ? 'btn-soft' : 'btn-secondary'}`}
              onClick={() => setShowPlaybook((v) => !v)}
            >
              <Target size={14} /> {showPlaybook ? '행동강령 ON' : '행동강령 OFF'}
            </button>
          )}
          {onQuickAddWord && (
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => setShowQuickVocab((v) => !v)}
            >
              <Plus size={14} /> 단어장 메모
            </button>
          )}
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onResetPart(partIds)}
            title="현재 파트 전체 기록 초기화"
          >
            <RotateCcw size={14} /> 초기화
          </button>
        </div>
      </div>

      {/* Quick Add to Vocab Bar */}
      {showQuickVocab && onQuickAddWord && (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (!quickWord.trim() || !quickMeaning.trim()) return;
            onQuickAddWord({
              word: quickWord.trim(),
              pos: '어휘',
              meaning: quickMeaning.trim(),
              collocation: `${activePart.toUpperCase()} 풀이 중 저장`,
            });
            setQuickWord('');
            setQuickMeaning('');
            setQuickSavedMsg(true);
            window.setTimeout(() => setQuickSavedMsg(false), 1800);
          }}
          className="card"
          style={{
            padding: '10px 14px',
            marginBottom: 14,
            display: 'flex',
            alignItems: 'center',
            gap: 8,
            flexWrap: 'wrap',
            background: '#fafbff',
            borderColor: 'var(--primary-border)',
          }}
        >
          <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--primary)' }}>
            + 단어장 빠른 저장:
          </span>
          <input
            type="text"
            className="select-input"
            placeholder="모르는 영단어/표현"
            value={quickWord}
            onChange={(e) => setQuickWord(e.target.value)}
            required
          />
          <input
            type="text"
            className="select-input"
            placeholder="한글 뜻"
            value={quickMeaning}
            onChange={(e) => setQuickMeaning(e.target.value)}
            required
          />
          <button type="submit" className="btn btn-primary btn-sm">
            저장
          </button>
          {quickSavedMsg && <span className="badge badge-emerald">단어장에 저장됨!</span>}
        </form>
      )}

      {/* PART 5 VIEW */}
      {activePart === 'part5' && (
        <div style={{ maxWidth: 900, margin: '0 auto' }}>
          {/* Filter Bar */}
          <div
            className="card"
            style={{
              padding: '12px 16px',
              marginBottom: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              flexWrap: 'wrap',
              gap: 10,
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
              <Filter size={15} color="var(--text-muted)" />
              {(
                [
                  { id: 'all', label: `전체 (${PART5_QUESTIONS.length})` },
                  {
                    id: 'unsolved',
                    label: `미풀이 (${PART5_QUESTIONS.filter((q) => !progress.solved[q.id]).length})`,
                  },
                  {
                    id: 'wrong',
                    label: `오답만 (${
                      PART5_QUESTIONS.filter((q) => progress.solved[q.id] && !progress.solved[q.id].correct)
                        .length
                    })`,
                  },
                ] as const
              ).map((f) => (
                <button
                  key={f.id}
                  type="button"
                  className={`btn btn-sm ${p5StatusFilter === f.id ? 'btn-soft' : 'btn-secondary'}`}
                  onClick={() => {
                    setP5StatusFilter(f.id);
                    setP5Index(0);
                  }}
                >
                  {f.label}
                </button>
              ))}
            </div>

            <select
              className="select-input"
              value={p5CategoryFilter}
              onChange={(e) => {
                setP5CategoryFilter(e.target.value);
                setP5Index(0);
              }}
              aria-label="Part 5 유형 필터"
            >
              <option value="all">모든 유형 보기</option>
              <option value="990 킬러">🔥 990 킬러 난이도만</option>
              {p5Categories.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>
          </div>

          {filteredPart5.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center' }}>
              <p style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: 10 }}>
                선택한 필터 조건에 해당하는 문항이 없습니다.
              </p>
              <button
                type="button"
                className="btn btn-primary btn-sm"
                onClick={() => {
                  setP5StatusFilter('all');
                  setP5CategoryFilter('all');
                }}
              >
                전체 50문항 보기
              </button>
            </div>
          ) : (
            <>
              {/* Compact Question OMR Pills */}
              <div className="omr-grid" style={{ marginBottom: 14 }}>
                {filteredPart5.map((item, idx) => {
                  const rec = progress.solved[item.id];
                  const cls =
                    idx === safeP5Index
                      ? 'active'
                      : rec
                      ? rec.correct
                        ? 'review-correct'
                        : 'review-wrong'
                      : '';
                  return (
                    <button
                      key={item.id}
                      type="button"
                      className={`omr-pill ${cls}`}
                      onClick={() => setP5Index(idx)}
                    >
                      {idx + 1}
                    </button>
                  );
                })}
              </div>

              <div className="card" style={{ padding: 26 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 10,
                    marginBottom: 16,
                  }}
                >
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                    <span className="badge badge-indigo">
                      Q{safeP5Index + 1} / {filteredPart5.length}
                    </span>
                    <span className="badge badge-slate">{currentP5.category}</span>
                    <span
                      className={`badge ${
                        currentP5.difficulty === '990 킬러'
                          ? 'badge-rose'
                          : currentP5.difficulty === '중급'
                          ? 'badge-amber'
                          : 'badge-emerald'
                      }`}
                    >
                      {currentP5.difficulty}
                    </span>
                  </div>

                  <span
                    className={`badge ${
                      (currentRecord ? currentRecord.seconds : elapsedSec) > currentP5.targetSeconds
                        ? 'badge-amber'
                        : 'badge-slate'
                    }`}
                  >
                    <Clock size={12} />{' '}
                    {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표{' '}
                    {currentP5.targetSeconds}초
                  </span>
                </div>

                <div className="question-sentence">
                  {renderHighlightedText(
                    currentP5.sentence,
                    currentP5.cluePhrases,
                    showHighlights,
                    'clue'
                  )}
                </div>

                <div className="choices-list">
                  {currentP5.choices.map((c) => renderChoiceButton(c, currentP5.answer))}
                </div>

                {renderMasterExplanation(
                  currentP5.formulaTitle,
                  currentP5.threeSecRule,
                  currentP5.csatTrapNote,
                  currentP5.targetSeconds,
                  undefined,
                  currentP5.translation
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 22,
                    paddingTop: 16,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary"
                    disabled={isAtStart}
                    onClick={goPrev}
                  >
                    <ArrowLeft size={16} /> 이전 문제
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary"
                    disabled={isAtEnd}
                    onClick={goNext}
                  >
                    다음 문제 (Space) <ArrowRight size={16} />
                  </button>
                </div>
              </div>
            </>
          )}
        </div>
      )}

      {/* PART 6 VIEW */}
      {activePart === 'part6' && (() => {
        const passage = currentP6Passage;
        const q = currentP6Q;
        const blankAnswers: Record<number, string> = {};
        passage.questions.forEach((item) => {
          const rec = progress.solved[item.id];
          if (rec) blankAnswers[item.blankNumber] = rec.selected;
        });

        return (
          <div>
            {/* Clean Passage Selector Bar */}
            <div
              className="card"
              style={{
                padding: '10px 14px',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', flex: 1 }}>
                <span className="badge badge-amber">
                  지문 {p6SetIndex + 1} / {PART6_PASSAGES.length}
                </span>
                <select
                  className="select-input"
                  style={{ flex: 1, minWidth: 240, maxWidth: 520 }}
                  value={p6SetIndex}
                  onChange={(e) => {
                    setP6SetIndex(Number(e.target.value));
                    setP6QIndex(0);
                  }}
                  aria-label="Part 6 지문 선택"
                >
                  {PART6_PASSAGES.map((p, idx) => {
                    const solvedInSet = p.questions.filter((item) => progress.solved[item.id]).length;
                    return (
                      <option key={p.id} value={idx}>
                        지문 {idx + 1}. [{p.docType}] {p.title} ({solvedInSet}/{p.questions.length})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={p6SetIndex === 0}
                  onClick={() => {
                    setP6SetIndex((i) => i - 1);
                    setP6QIndex(0);
                  }}
                >
                  이전 지문
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={p6SetIndex === PART6_PASSAGES.length - 1}
                  onClick={() => {
                    setP6SetIndex((i) => i + 1);
                    setP6QIndex(0);
                  }}
                >
                  다음 지문
                </button>
              </div>
            </div>

            <div className="split-pane">
              <div className="passage-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="badge badge-amber">{passage.docType}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    빈칸 번호를 클릭해 이동하세요
                  </span>
                </div>
                <h3 style={{ fontSize: '1.08rem', fontWeight: 800 }}>{passage.title}</h3>
                {passage.headerMeta && (
                  <div className="doc-meta">
                    {passage.headerMeta.map((line, i) => (
                      <div key={i}>{line}</div>
                    ))}
                  </div>
                )}
                <div className="passage-text">
                  {renderPart6Body(
                    passage.body,
                    q.blankNumber,
                    q.cluePhrases,
                    showHighlights,
                    blankAnswers,
                    (blankNum) => {
                      const idx = passage.questions.findIndex((item) => item.blankNumber === blankNum);
                      if (idx >= 0) setP6QIndex(idx);
                    }
                  )}
                </div>
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 14,
                  }}
                >
                  <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
                    <span className="badge badge-indigo">빈칸 [{q.blankNumber}]</span>
                    <span className="badge badge-slate">{q.category}</span>
                    {q.isSentenceInsertion && (
                      <span className="badge badge-rose">
                        <Zap size={12} /> 문장 삽입
                      </span>
                    )}
                  </div>
                  <span className="badge badge-slate">
                    <Clock size={12} />{' '}
                    {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표{' '}
                    {q.targetSeconds}초
                  </span>
                </div>

                <div className="choices-list">
                  {q.choices.map((c) => renderChoiceButton(c, q.answer))}
                </div>

                {renderMasterExplanation(
                  q.formulaTitle,
                  q.threeSecRule,
                  q.csatTrapNote,
                  q.targetSeconds,
                  undefined,
                  passage.translation
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 20,
                    paddingTop: 14,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={isAtStart}
                    onClick={goPrev}
                  >
                    <ArrowLeft size={15} /> 이전
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={isAtEnd}
                    onClick={goNext}
                  >
                    {p6QIndex === passage.questions.length - 1 ? '다음 지문 (Space)' : '다음 빈칸 (Space)'}{' '}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PART 7 VIEW */}
      {activePart === 'part7' && (() => {
        const set = currentP7Set;
        const q = currentP7Q;

        return (
          <div>
            {/* Clean Set Selector Bar */}
            <div
              className="card"
              style={{
                padding: '10px 14px',
                marginBottom: 16,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                flexWrap: 'wrap',
                gap: 10,
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', flex: 1 }}>
                <span className="badge badge-emerald">
                  세트 {p7SetIndex + 1} / {PART7_SETS.length}
                </span>
                <select
                  className="select-input"
                  style={{ flex: 1, minWidth: 240, maxWidth: 560 }}
                  value={p7SetIndex}
                  onChange={(e) => {
                    setP7SetIndex(Number(e.target.value));
                    setP7QIndex(0);
                  }}
                  aria-label="Part 7 세트 선택"
                >
                  {PART7_SETS.map((s, idx) => {
                    const solvedInSet = s.questions.filter((item) => progress.solved[item.id]).length;
                    return (
                      <option key={s.id} value={idx}>
                        세트 {idx + 1}. [{s.setType}] {s.topic} ({solvedInSet}/{s.questions.length})
                      </option>
                    );
                  })}
                </select>
              </div>
              <div style={{ display: 'flex', gap: 6 }}>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={p7SetIndex === 0}
                  onClick={() => {
                    setP7SetIndex((i) => i - 1);
                    setP7QIndex(0);
                  }}
                >
                  이전 세트
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  disabled={p7SetIndex === PART7_SETS.length - 1}
                  onClick={() => {
                    setP7SetIndex((i) => i + 1);
                    setP7QIndex(0);
                  }}
                >
                  다음 세트
                </button>
              </div>
            </div>

            <div className="split-pane">
              <div className="passage-box">
                {set.docs.map((doc, dIdx) => {
                  const docTranslation =
                    doc.translation || PART7_TRANSLATIONS[`${set.id}:${dIdx}`];
                  return (
                    <div key={dIdx} className="doc-card">
                      <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                        <span
                          className={`badge ${
                            set.setType === '삼중 지문' ? 'badge-rose' : 'badge-emerald'
                          }`}
                        >
                          {doc.label}
                        </span>
                        <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>
                          {doc.docType}
                        </span>
                      </div>
                      <h3 style={{ fontSize: '1.03rem', fontWeight: 800 }}>{doc.title}</h3>
                      {doc.headerMeta && (
                        <div className="doc-meta">
                          {doc.headerMeta.map((line, mIdx) => (
                            <div key={mIdx}>
                              {renderHighlightedText(
                                line,
                                q.evidenceSnippets,
                                showHighlights,
                                'evidence'
                              )}
                            </div>
                          ))}
                        </div>
                      )}
                      <div className="passage-text">
                        {doc.paragraphs.map((para, pIdx) => (
                          <p key={pIdx}>
                            {renderHighlightedText(
                              para,
                              q.evidenceSnippets,
                              showHighlights,
                              'evidence'
                            )}
                          </p>
                        ))}
                      </div>
                      {showTranslation && docTranslation && (
                        <div
                          style={{
                            marginTop: 14,
                            padding: '12px 14px',
                            borderRadius: 10,
                            background: '#f8fafc',
                            border: '1px solid var(--border)',
                            fontSize: '0.86rem',
                            color: 'var(--text-secondary)',
                            whiteSpace: 'pre-line',
                            lineHeight: 1.7,
                          }}
                        >
                          <div style={{ fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
                            🇰🇷 지문 전문 해석
                          </div>
                          {docTranslation}
                        </div>
                      )}
                    </div>
                  );
                })}
              </div>

              <div className="card" style={{ padding: 24 }}>
                <div className="omr-grid" style={{ marginBottom: 14 }}>
                  {set.questions.map((item, idx) => {
                    const rec = progress.solved[item.id];
                    const cls =
                      idx === p7QIndex
                        ? 'active'
                        : rec
                        ? rec.correct
                          ? 'review-correct'
                          : 'review-wrong'
                        : '';
                    return (
                      <button
                        key={item.id}
                        type="button"
                        className={`omr-pill ${cls}`}
                        style={{ width: 'auto', padding: '0 10px' }}
                        onClick={() => setP7QIndex(idx)}
                      >
                        Q{item.number}
                      </button>
                    );
                  })}
                </div>

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    alignItems: 'center',
                    flexWrap: 'wrap',
                    gap: 8,
                    marginBottom: 12,
                  }}
                >
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="badge badge-indigo">Q{q.number}</span>
                    <span className="badge badge-slate">{q.category}</span>
                    {q.isCrossReference && (
                      <span className="badge badge-rose">
                        {set.setType === '삼중 지문' ? '삼중 지문 연계' : '이중 지문 연계'}
                      </span>
                    )}
                  </div>
                  <span className="badge badge-slate">
                    <Clock size={12} />{' '}
                    {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표{' '}
                    {q.targetSeconds}초
                  </span>
                </div>

                {showPlaybook &&
                  (() => {
                    const pb = getPart7Playbook({
                      category: q.category,
                      prompt: q.prompt,
                      setType: set.setType,
                      isCrossReference: q.isCrossReference,
                    });
                    return (
                      <div className="playbook-box">
                        <div className="playbook-header">
                          <span className="playbook-title">
                            <Target size={15} /> 990 Part 7 행동강령
                          </span>
                          <span className="badge badge-indigo">{pb.badge}</span>
                        </div>
                        <ol className="playbook-steps">
                          {pb.steps.map((step, sIdx) => (
                            <li key={sIdx}>
                              <span className="playbook-step-num">{sIdx + 1}</span>
                              <span>{step}</span>
                            </li>
                          ))}
                        </ol>
                        <div className="playbook-rule">📌 철칙: {pb.goldenRule}</div>
                      </div>
                    );
                  })()}

                <div className="question-sentence" style={{ fontSize: '1.04rem', padding: '14px 16px' }}>
                  {q.prompt}
                </div>

                <div className="choices-list">
                  {q.choices.map((c) => renderChoiceButton(c, q.answer))}
                </div>

                {renderMasterExplanation(
                  q.formulaTitle,
                  q.threeSecRule,
                  q.csatTrapNote,
                  q.targetSeconds,
                  q.paraphrases
                )}

                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    marginTop: 20,
                    paddingTop: 14,
                    borderTop: '1px solid var(--border)',
                  }}
                >
                  <button
                    type="button"
                    className="btn btn-secondary btn-sm"
                    disabled={isAtStart}
                    onClick={goPrev}
                  >
                    <ArrowLeft size={15} /> 이전
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={isAtEnd}
                    onClick={goNext}
                  >
                    {p7QIndex === set.questions.length - 1 ? '다음 세트 (Space)' : '다음 문제 (Space)'}{' '}
                    <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* Keyboard Shortcut Guide Bar */}
      <div className="shortcut-bar">
        <span className="shortcut-item" style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
          <Keyboard size={15} /> 키보드 단축키:
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">1</span>~<span className="kbd-key">4</span> 정답 선택
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">Space</span> / <span className="kbd-key">→</span> 다음 문제
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">←</span> 이전 문제
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">H</span> 단서 하이라이트
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">T</span> 해석
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">R</span> 현재 문제 다시 풀기
        </span>
      </div>
    </div>
  );
};
