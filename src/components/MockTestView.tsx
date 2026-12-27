import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Flag,
  Keyboard,
  Languages,
  Play,
  RotateCcw,
  Send,
  Sparkles,
  Target,
  Trophy,
  XCircle,
  Zap,
} from 'lucide-react';
import { MOCK_TEST_SETS } from '../data/mockTestData';
import { PART7_TRANSLATIONS } from '../data/part7Translations';
import {
  ChoiceItem,
  ChoiceKey,
  ParaphrasePair,
  Part6Passage,
  Part7PassageSet,
  PartType,
} from '../types/toeic';
import { renderHighlightedText, renderPart6Body } from '../utils/highlight';
import { getPart7Playbook } from '../utils/part7Playbook';

type MockPhase = 'intro' | 'running' | 'result' | 'review';

interface MockRecord {
  bestScore: number;
  bestCorrect: number;
  total: number;
  attempts: number;
}

interface UnifiedQuestion {
  index: number;
  id: string;
  part: PartType;
  displayNum: string;
  category: string;
  prompt?: string;
  sentence?: string;
  choices: ChoiceItem[];
  answer: ChoiceKey;
  cluePhrases: string[];
  paraphrases?: ParaphrasePair[];
  formulaTitle: string;
  threeSecRule: string;
  csatTrapNote: string;
  p6Passage?: Part6Passage;
  p6BlankNumber?: number;
  p7Set?: Part7PassageSet;
}

const MOCK_HISTORY_KEY = 'toeic-rc-990-mock-history-v1';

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

export const MockTestView: React.FC = () => {
  const [selectedSetIdx, setSelectedSetIdx] = useState(0);
  const currentSet = MOCK_TEST_SETS[selectedSetIdx];

  const [history, setHistory] = useState<Record<string, MockRecord>>(() => {
    try {
      const raw = localStorage.getItem(MOCK_HISTORY_KEY);
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {};
  });

  const allQuestions: UnifiedQuestion[] = useMemo(() => {
    const list: UnifiedQuestion[] = [];
    let idx = 0;

    currentSet.part5.forEach((q, i) => {
      list.push({
        index: idx++,
        id: q.id,
        part: 'part5',
        displayNum: `${101 + i}`,
        category: q.category,
        sentence: q.sentence,
        choices: q.choices,
        answer: q.answer,
        cluePhrases: q.cluePhrases,
        formulaTitle: q.formulaTitle,
        threeSecRule: q.threeSecRule,
        csatTrapNote: q.csatTrapNote,
      });
    });

    currentSet.part6.forEach((p) => {
      p.questions.forEach((q) => {
        list.push({
          index: idx++,
          id: q.id,
          part: 'part6',
          displayNum: `${q.blankNumber}`,
          category: q.category,
          choices: q.choices,
          answer: q.answer,
          cluePhrases: q.cluePhrases,
          formulaTitle: q.formulaTitle,
          threeSecRule: q.threeSecRule,
          csatTrapNote: q.csatTrapNote,
          p6Passage: p,
          p6BlankNumber: q.blankNumber,
        });
      });
    });

    currentSet.part7.forEach((set) => {
      set.questions.forEach((q) => {
        list.push({
          index: idx++,
          id: q.id,
          part: 'part7',
          displayNum: `${q.number}`,
          category: q.category,
          prompt: q.prompt,
          choices: q.choices,
          answer: q.answer,
          cluePhrases: q.evidenceSnippets,
          paraphrases: q.paraphrases,
          formulaTitle: q.formulaTitle,
          threeSecRule: q.threeSecRule,
          csatTrapNote: q.csatTrapNote,
          p7Set: set,
        });
      });
    });

    return list;
  }, [currentSet]);

  const totalSeconds = currentSet.totalMinutes * 60;
  const [phase, setPhase] = useState<MockPhase>('intro');
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, ChoiceKey>>({});
  const [flagged, setFlagged] = useState<Record<string, boolean>>({});
  const [remainingSec, setRemainingSec] = useState(totalSeconds);
  const [usedSec, setUsedSec] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);

  const saveScoreToHistory = useCallback(
    (finalAnswers: Record<string, ChoiceKey>) => {
      const totalCorrect = allQuestions.filter((q) => finalAnswers[q.id] === q.answer).length;
      const estimatedRC = Math.min(
        495,
        Math.max(150, Math.round(((totalCorrect / allQuestions.length) * 495) / 5) * 5)
      );
      setHistory((prev) => {
        const existing = prev[currentSet.id];
        const next: Record<string, MockRecord> = {
          ...prev,
          [currentSet.id]: {
            bestScore: Math.max(existing?.bestScore ?? 0, estimatedRC),
            bestCorrect: Math.max(existing?.bestCorrect ?? 0, totalCorrect),
            total: allQuestions.length,
            attempts: (existing?.attempts ?? 0) + 1,
          },
        };
        try {
          localStorage.setItem(MOCK_HISTORY_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    },
    [allQuestions, currentSet.id]
  );

  const submitTest = useCallback(() => {
    setUsedSec(totalSeconds - remainingSec);
    saveScoreToHistory(answers);
    setPhase('result');
  }, [answers, remainingSec, saveScoreToHistory, totalSeconds]);

  useEffect(() => {
    if (phase !== 'running') return;
    const timer = window.setInterval(() => {
      setRemainingSec((prev) => {
        if (prev <= 1) {
          window.clearInterval(timer);
          setUsedSec(totalSeconds);
          setPhase('result');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(timer);
  }, [phase, totalSeconds]);

  const startTest = (setIdx = selectedSetIdx) => {
    setSelectedSetIdx(setIdx);
    setAnswers({});
    setFlagged({});
    setCurrentIdx(0);
    setRemainingSec(MOCK_TEST_SETS[setIdx].totalMinutes * 60);
    setUsedSec(0);
    setPhase('running');
  };

  const handleSelectChoice = useCallback(
    (qId: string, key: ChoiceKey) => {
      setAnswers((prev) => ({ ...prev, [qId]: key }));
      if (autoAdvance && currentIdx < allQuestions.length - 1) {
        window.setTimeout(() => {
          setCurrentIdx((idx) => Math.min(idx + 1, allQuestions.length - 1));
        }, 180);
      }
    },
    [autoAdvance, currentIdx, allQuestions.length]
  );

  // Keyboard shortcuts during running & review
  useEffect(() => {
    if (phase !== 'running' && phase !== 'review') return;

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
      const q = allQuestions[currentIdx];

      if (phase === 'running' && KEY_TO_CHOICE[lower] && q) {
        e.preventDefault();
        handleSelectChoice(q.id, KEY_TO_CHOICE[lower]);
        return;
      }

      if (e.code === 'Space' || e.key === 'ArrowRight' || e.key === 'Enter') {
        e.preventDefault();
        if (currentIdx < allQuestions.length - 1) {
          setCurrentIdx((i) => i + 1);
        }
        return;
      }

      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        if (currentIdx > 0) {
          setCurrentIdx((i) => i - 1);
        }
        return;
      }

      if (phase === 'running' && lower === 'f' && q) {
        e.preventDefault();
        setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }));
        return;
      }

      if (phase === 'review' && lower === 't') {
        e.preventDefault();
        setShowTranslation((v) => !v);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [phase, currentIdx, allQuestions, handleSelectChoice]);

  const formatTime = (sec: number) => {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  // Intro screen with 5 Mock Test Sets
  if (phase === 'intro') {
    return (
      <div style={{ maxWidth: 960, margin: '0 auto' }}>
        <div className="card" style={{ padding: 28 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 10, marginBottom: 14 }}>
            <div>
              <span className="badge badge-indigo" style={{ marginBottom: 8 }}>
                실전 통합 RC 모의고사 · 총 {MOCK_TEST_SETS.length}개 회차 ({MOCK_TEST_SETS.length * 17}문항)
              </span>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800 }}>
                응시할 모의고사 회차를 선택하세요
              </h2>
            </div>
          </div>

          <div className="grid-2" style={{ marginBottom: 22 }}>
            {MOCK_TEST_SETS.map((set, idx) => {
              const rec = history[set.id];
              const isSelected = idx === selectedSetIdx;
              return (
                <button
                  key={set.id}
                  type="button"
                  className={`mock-set-card ${isSelected ? 'selected' : ''}`}
                  onClick={() => setSelectedSetIdx(idx)}
                >
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 8 }}>
                    <span className={`badge ${isSelected ? 'badge-indigo' : 'badge-slate'}`}>
                      제 {idx + 1}회
                    </span>
                    {rec ? (
                      <span className="badge badge-emerald">
                        <Trophy size={12} /> 최고 {rec.bestScore}점 ({rec.bestCorrect}/{rec.total})
                      </span>
                    ) : (
                      <span className="badge badge-slate">미응시</span>
                    )}
                  </div>
                  <div style={{ fontWeight: 800, fontSize: '1.02rem', color: 'var(--text)' }}>
                    {set.title}
                  </div>
                  <div style={{ fontSize: '0.82rem', color: 'var(--text-secondary)' }}>
                    Part 5 (6Q) · Part 6 (4Q) · Part 7 단일·이중 (7Q) · {set.totalMinutes}분
                  </div>
                </button>
              );
            })}
          </div>

          <div className="callout-trap" style={{ marginBottom: 20 }}>
            <strong>💡 990 마스터의 실전 키보드 팁:</strong> 모의고사 중{' '}
            <strong>숫자키 1~4</strong>로 답안을 고르고 <strong>Space바</strong>로 다음 문제로
            넘어가면 마우스 이동 없이 실전 속도를 극대화할 수 있습니다. <strong>F키</strong>로
            검토 표시(Flag)를 남겨두세요!
          </div>

          <button
            type="button"
            className="btn btn-primary"
            style={{ width: '100%', padding: '14px 20px', fontSize: '1rem' }}
            onClick={() => startTest(selectedSetIdx)}
          >
            <Play size={18} /> {currentSet.title} — {currentSet.totalMinutes}분 타이머 시작하기
          </button>
        </div>
      </div>
    );
  }

  // Result screen
  if (phase === 'result') {
    const partStats = (part: PartType) => {
      const qs = allQuestions.filter((q) => q.part === part);
      const correct = qs.filter((q) => answers[q.id] === q.answer).length;
      return { total: qs.length, correct, pct: Math.round((correct / qs.length) * 100) };
    };

    const s5 = partStats('part5');
    const s6 = partStats('part6');
    const s7 = partStats('part7');
    const totalCorrect = s5.correct + s6.correct + s7.correct;
    const totalPct = Math.round((totalCorrect / allQuestions.length) * 100);
    const estimatedRC = Math.min(
      495,
      Math.max(150, Math.round(((totalCorrect / allQuestions.length) * 495) / 5) * 5)
    );

    const weakest = [
      { label: 'Part 5 (문법·어휘 3초 컷)', pct: s5.pct },
      { label: 'Part 6 (문맥·문장 삽입)', pct: s6.pct },
      { label: 'Part 7 (패러프레이징·이중 연계)', pct: s7.pct },
    ].sort((a, b) => a.pct - b.pct)[0];

    return (
      <div style={{ maxWidth: 900, margin: '0 auto' }}>
        <div className="card" style={{ padding: 30, marginBottom: 20 }}>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 16,
            }}
          >
            <div>
              <span className="badge badge-emerald" style={{ marginBottom: 8 }}>
                <Award size={13} /> {currentSet.title} 성적 리포트
              </span>
              <h2 style={{ fontSize: '1.6rem', fontWeight: 800 }}>
                예상 RC 환산 점수:{' '}
                <span style={{ color: 'var(--primary)' }}>{estimatedRC}</span> / 495점
              </h2>
              <p style={{ color: 'var(--text-secondary)', marginTop: 4 }}>
                총 {allQuestions.length}문항 중 <strong>{totalCorrect}문항 정답</strong> ({totalPct}%) ·
                소요 시간 <strong>{formatTime(usedSec)}</strong> / {currentSet.totalMinutes}:00
              </p>
            </div>

            <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  setCurrentIdx(0);
                  setPhase('review');
                }}
              >
                <Sparkles size={16} /> 990 마스터 오답·하이라이트 리뷰
              </button>
              <button type="button" className="btn btn-secondary" onClick={() => startTest(selectedSetIdx)}>
                <RotateCcw size={16} /> 다시 응시
              </button>
              <button type="button" className="btn btn-soft" onClick={() => setPhase('intro')}>
                다른 회차 선택
              </button>
            </div>
          </div>

          <div className="grid-3" style={{ marginTop: 24 }}>
            {[
              { title: 'Part 5 · 단문 공란', stat: s5 },
              { title: 'Part 6 · 장문 공란', stat: s6 },
              { title: 'Part 7 · 단일·이중 독해', stat: s7 },
            ].map((item) => (
              <div key={item.title} style={{ background: 'var(--surface-subtle)', padding: 18, borderRadius: 12 }}>
                <div style={{ fontWeight: 700, fontSize: '0.92rem' }}>{item.title}</div>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, margin: '6px 0', color: 'var(--text)' }}>
                  {item.stat.correct} / {item.stat.total}{' '}
                  <span style={{ fontSize: '0.9rem', color: 'var(--text-muted)' }}>({item.stat.pct}%)</span>
                </div>
                <div className="progress-track">
                  <div className="progress-fill" style={{ width: `${item.stat.pct}%` }} />
                </div>
              </div>
            ))}
          </div>

          <div className="master-panel" style={{ marginTop: 22 }}>
            <div className="master-panel-header">
              <strong style={{ color: 'var(--primary)' }}>🎯 990 마스터의 맞춤 처방</strong>
            </div>
            <div className="master-panel-body">
              <p style={{ fontSize: '0.94rem' }}>
                {totalPct >= 90
                  ? '이미 RC 450+ 만점권 실력입니다! 오답 리뷰에서 킬러 함정과 이중 지문 계산 연계만 한 번 더 점검하고 다음 회차에 도전하세요.'
                  : `현재 가장 보완이 필요한 구간은 [${weakest.label}] (정답률 ${weakest.pct}%)입니다. '990 마스터 오답·하이라이트 리뷰'를 눌러 틀린 문항의 3초 단서와 패러프레이징 치환을 바로 확인하세요!`}
              </p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // Running OR Review View
  const isReview = phase === 'review';
  const q = allQuestions[currentIdx];
  const answeredCount = Object.keys(answers).length;
  const userChoice = answers[q.id];

  const renderChoice = (c: ChoiceItem) => {
    const isSelected = userChoice === c.key;
    const isCorrect = c.key === q.answer;
    let cls = '';
    if (isReview) {
      if (isCorrect) cls = 'correct';
      else if (isSelected) cls = 'wrong';
    } else if (isSelected) {
      cls = 'selected';
    }

    return (
      <button
        key={c.key}
        type="button"
        disabled={isReview}
        className={`choice-btn ${cls}`}
        onClick={() => handleSelectChoice(q.id, c.key)}
      >
        <span className="choice-key">{c.key}</span>
        <div style={{ flex: 1 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
            <span style={{ fontWeight: 600, fontSize: '0.95rem', color: 'var(--text)' }}>{c.text}</span>
            {isReview && isCorrect && (
              <span className="badge badge-emerald">
                <CheckCircle2 size={12} /> 정답
              </span>
            )}
            {isReview && isSelected && !isCorrect && (
              <span className="badge badge-rose">
                <XCircle size={12} /> 내 답안
              </span>
            )}
            {isReview && c.isTrap && !isCorrect && <span className="badge badge-amber">함정</span>}
            {!isReview && <span className="kbd-key kbd-hint">{CHOICE_TO_NUM[c.key]}</span>}
          </div>
          {isReview && (
            <p style={{ fontSize: '0.84rem', color: 'var(--text-secondary)', marginTop: 5 }}>
              {c.explanation}
            </p>
          )}
        </div>
      </button>
    );
  };

  const renderQuestionCard = () => (
    <div className="card" style={{ padding: 24 }}>
      <div
        style={{
          display: 'flex',
          justifyContent: 'space-between',
          alignItems: 'center',
          marginBottom: 14,
          flexWrap: 'wrap',
          gap: 8,
        }}
      >
        <div style={{ display: 'flex', gap: 8, alignItems: 'center' }}>
          <span className="badge badge-indigo">
            {q.part.toUpperCase()} · Q{q.displayNum}
          </span>
          {isReview && <span className="badge badge-slate">{q.category}</span>}
        </div>

        {!isReview && (
          <button
            type="button"
            className={`btn btn-sm ${flagged[q.id] ? 'btn-soft' : 'btn-secondary'}`}
            onClick={() => setFlagged((prev) => ({ ...prev, [q.id]: !prev[q.id] }))}
          >
            <Flag size={14} /> {flagged[q.id] ? '검토 표시됨 (F)' : '검토 표시 (F)'}
          </button>
        )}
      </div>

      {q.sentence && (
        <div className="question-sentence">
          {renderHighlightedText(q.sentence, q.cluePhrases, isReview, 'clue')}
        </div>
      )}

      {isReview && q.part === 'part7' && q.p7Set && q.prompt && (() => {
        const pb = getPart7Playbook({
          category: q.category,
          prompt: q.prompt,
          setType: q.p7Set.setType,
          isCrossReference: q.category.includes('연계'),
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

      {q.prompt && (
        <div className="question-sentence" style={{ fontSize: '1.04rem', padding: '14px 16px' }}>
          {q.prompt}
        </div>
      )}

      <div className="choices-list">{q.choices.map(renderChoice)}</div>

      {isReview && (
        <div className="master-panel">
          <div className="master-panel-header">
            <strong style={{ color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: 6 }}>
              <Sparkles size={16} /> 990 마스터 해설
            </strong>
            <span className={`badge ${userChoice === q.answer ? 'badge-emerald' : 'badge-rose'}`}>
              {userChoice === q.answer ? '정답' : userChoice ? `오답 (내 선택: ${userChoice})` : '미응답'}
            </span>
          </div>
          <div className="master-panel-body">
            <div>
              <div style={{ fontWeight: 800, marginBottom: 4 }}>⚡ {q.formulaTitle}</div>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{q.threeSecRule}</p>
            </div>

            {q.paraphrases && q.paraphrases.length > 0 && (
              <div className="paraphrase-card">
                <div style={{ fontWeight: 800, color: '#065f46', marginBottom: 4 }}>
                  🔁 패러프레이징 근거
                </div>
                {q.paraphrases.map((p, i) => (
                  <div key={i}>
                    <div className="paraphrase-row">
                      <span className="para-chip">{p.passageText}</span>
                      <span>→</span>
                      <span className="para-chip">{p.choiceText}</span>
                    </div>
                    <div style={{ fontSize: '0.82rem', color: '#047857', marginTop: 4 }}>{p.note}</div>
                  </div>
                ))}
              </div>
            )}

            <div className="callout-trap" style={{ display: 'flex', gap: 8 }}>
              <AlertTriangle size={16} style={{ flexShrink: 0, marginTop: 2 }} />
              <span>
                <strong>수능 2등급 주의:</strong> {q.csatTrapNote}
              </span>
            </div>
          </div>
        </div>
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
          className="btn btn-secondary"
          disabled={currentIdx === 0}
          onClick={() => setCurrentIdx((i) => i - 1)}
        >
          <ArrowLeft size={16} /> 이전
        </button>
        {currentIdx < allQuestions.length - 1 ? (
          <button
            type="button"
            className="btn btn-primary"
            onClick={() => setCurrentIdx((i) => i + 1)}
          >
            다음 (Space) <ArrowRight size={16} />
          </button>
        ) : !isReview ? (
          <button type="button" className="btn btn-primary" onClick={submitTest}>
            <Send size={16} /> 답안 제출하기
          </button>
        ) : (
          <button type="button" className="btn btn-soft" onClick={() => setPhase('result')}>
            성적 리포트로 돌아가기
          </button>
        )}
      </div>
    </div>
  );

  return (
    <div>
      {/* Sticky Exam Top Bar */}
      <div className="mock-topbar">
        <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
          <span className="badge badge-slate">{currentSet.title.split(' (')[0]}</span>
          {!isReview ? (
            <span
              className={`badge ${
                remainingSec < 60 ? 'badge-rose' : remainingSec < 180 ? 'badge-amber' : 'badge-indigo'
              }`}
              style={{ fontSize: '0.92rem', padding: '6px 12px' }}
            >
              <Clock size={15} /> 남은 시간 {formatTime(remainingSec)}
            </span>
          ) : (
            <span className="badge badge-emerald" style={{ fontSize: '0.9rem', padding: '6px 12px' }}>
              <Sparkles size={15} /> 990 마스터 오답·하이라이트 리뷰
            </span>
          )}
          <span style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
            응답: {answeredCount} / {allQuestions.length}
          </span>
        </div>

        <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
          {!isReview && (
            <button
              type="button"
              className={`btn btn-sm ${autoAdvance ? 'btn-soft' : 'btn-secondary'}`}
              onClick={() => setAutoAdvance((v) => !v)}
              title="답안 선택 시 자동으로 다음 문항으로 이동"
            >
              <Zap size={14} /> 자동 넘김 {autoAdvance ? 'ON' : 'OFF'}
            </button>
          )}
          {!isReview ? (
            <button type="button" className="btn btn-primary btn-sm" onClick={submitTest}>
              <Send size={14} /> 시험 제출 ({answeredCount}/{allQuestions.length})
            </button>
          ) : (
            <>
              <button
                type="button"
                className={`btn btn-sm ${showTranslation ? 'btn-soft' : 'btn-secondary'}`}
                onClick={() => setShowTranslation((v) => !v)}
              >
                <Languages size={14} /> {showTranslation ? '해석 ON (T)' : '지문 해석 (T)'}
              </button>
              <button type="button" className="btn btn-secondary btn-sm" onClick={() => setPhase('result')}>
                리포트 보기
              </button>
            </>
          )}
        </div>
      </div>

      {/* OMR Navigator */}
      <div className="card" style={{ padding: '12px 16px', marginBottom: 18 }}>
        <div className="omr-grid">
          {allQuestions.map((item, idx) => {
            const ans = answers[item.id];
            let cls = '';
            if (idx === currentIdx) cls = 'active';
            else if (isReview) cls = ans === item.answer ? 'review-correct' : 'review-wrong';
            else if (ans) cls = 'answered';

            if (!isReview && flagged[item.id]) cls += ' flagged';

            return (
              <button
                key={item.id}
                type="button"
                className={`omr-pill ${cls}`}
                onClick={() => setCurrentIdx(idx)}
                title={`${item.part.toUpperCase()} Q${item.displayNum}`}
              >
                {idx + 1}
              </button>
            );
          })}
        </div>
      </div>

      {/* Content Area */}
      {q.part === 'part5' && (
        <div style={{ maxWidth: 840, margin: '0 auto' }}>{renderQuestionCard()}</div>
      )}

      {q.part === 'part6' && q.p6Passage && (
        <div className="split-pane">
          <div className="passage-box">
            <span className="badge badge-amber" style={{ marginBottom: 8 }}>
              Part 6 · {q.p6Passage.docType}
            </span>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800 }}>{q.p6Passage.title}</h3>
            {q.p6Passage.headerMeta && (
              <div className="doc-meta">
                {q.p6Passage.headerMeta.map((l, i) => (
                  <div key={i}>{l}</div>
                ))}
              </div>
            )}
            <div className="passage-text">
              {renderPart6Body(
                q.p6Passage.body,
                q.p6BlankNumber || 131,
                q.cluePhrases,
                isReview,
                Object.fromEntries(
                  q.p6Passage.questions
                    .filter((item) => answers[item.id])
                    .map((item) => [item.blankNumber, answers[item.id]])
                ),
                (blankNum) => {
                  const foundIdx = allQuestions.findIndex(
                    (item) => item.part === 'part6' && item.p6BlankNumber === blankNum
                  );
                  if (foundIdx >= 0) setCurrentIdx(foundIdx);
                }
              )}
            </div>
            {isReview && showTranslation && q.p6Passage.translation && (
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
                }}
              >
                <div style={{ fontWeight: 800, color: 'var(--primary)', marginBottom: 6 }}>
                  🇰🇷 지문 전문 해석
                </div>
                {q.p6Passage.translation}
              </div>
            )}
          </div>
          {renderQuestionCard()}
        </div>
      )}

      {q.part === 'part7' && q.p7Set && (
        <div className="split-pane">
          <div className="passage-box">
            {q.p7Set.docs.map((doc, dIdx) => {
              const docTranslation =
                doc.translation || PART7_TRANSLATIONS[`${q.p7Set!.id}:${dIdx}`];
              return (
                <div key={dIdx} className="doc-card">
                  <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                    <span className="badge badge-emerald">{doc.label}</span>
                    <span style={{ fontSize: '0.78rem', color: 'var(--text-muted)' }}>{doc.docType}</span>
                  </div>
                  <h3 style={{ fontSize: '1.02rem', fontWeight: 800 }}>{doc.title}</h3>
                  {doc.headerMeta && (
                    <div className="doc-meta">
                      {doc.headerMeta.map((l, i) => (
                        <div key={i}>
                          {renderHighlightedText(l, q.cluePhrases, isReview, 'evidence')}
                        </div>
                      ))}
                    </div>
                  )}
                  <div className="passage-text">
                    {doc.paragraphs.map((p, pIdx) => (
                      <p key={pIdx}>
                        {renderHighlightedText(p, q.cluePhrases, isReview, 'evidence')}
                      </p>
                    ))}
                  </div>
                  {isReview && showTranslation && docTranslation && (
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
          {renderQuestionCard()}
        </div>
      )}

      {/* Shortcut Guide Bar */}
      <div className="shortcut-bar">
        <span className="shortcut-item" style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
          <Keyboard size={15} /> 실전 단축키:
        </span>
        {!isReview && (
          <span className="shortcut-item">
            <span className="kbd-key">1</span>~<span className="kbd-key">4</span> 답안 선택
          </span>
        )}
        <span className="shortcut-item">
          <span className="kbd-key">Space</span> / <span className="kbd-key">→</span> 다음 문항
        </span>
        <span className="shortcut-item">
          <span className="kbd-key">←</span> 이전 문항
        </span>
        {!isReview && (
          <span className="shortcut-item">
            <span className="kbd-key">F</span> 검토 표시
          </span>
        )}
      </div>
    </div>
  );
};
