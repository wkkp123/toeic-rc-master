import React, { useEffect, useState } from 'react';
import {
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock,
  Eye,
  EyeOff,
  Languages,
  RotateCcw,
  Sparkles,
  XCircle,
  Zap,
} from 'lucide-react';
import { ChoiceItem, ChoiceKey, MasteryProgress, PartType } from '../types/toeic';
import { PART5_QUESTIONS } from '../data/part5Data';
import { PART6_PASSAGES } from '../data/part6Data';
import { PART7_SETS } from '../data/part7Data';
import { renderHighlightedText, renderPart6Body } from '../utils/highlight';

interface PartMasteryViewProps {
  activePart: PartType;
  onChangePart: (part: PartType) => void;
  progress: MasteryProgress;
  onRecordAnswer: (questionId: string, selected: ChoiceKey, correct: boolean, seconds: number) => void;
  onResetPart: (questionIds: string[]) => void;
}

export const PartMasteryView: React.FC<PartMasteryViewProps> = ({
  activePart,
  onChangePart,
  progress,
  onRecordAnswer,
  onResetPart,
}) => {
  const [p5Index, setP5Index] = useState(0);
  const [p6SetIndex, setP6SetIndex] = useState(0);
  const [p6QIndex, setP6QIndex] = useState(0);
  const [p7SetIndex, setP7SetIndex] = useState(0);
  const [p7QIndex, setP7QIndex] = useState(0);

  const [peekClues, setPeekClues] = useState(false);
  const [showTranslation, setShowTranslation] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);

  // Current active question ID for timer reset
  const currentQId =
    activePart === 'part5'
      ? PART5_QUESTIONS[p5Index].id
      : activePart === 'part6'
      ? PART6_PASSAGES[p6SetIndex].questions[p6QIndex].id
      : PART7_SETS[p7SetIndex].questions[p7QIndex].id;

  const currentRecord = progress.solved[currentQId];

  useEffect(() => {
    setPeekClues(false);
    setShowTranslation(false);
    setElapsedSec(0);
  }, [currentQId]);

  useEffect(() => {
    if (currentRecord) return;
    const timer = window.setInterval(() => {
      setElapsedSec((s) => s + 1);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [currentQId, currentRecord]);

  const showHighlights = Boolean(currentRecord) || peekClues;

  const renderChoiceButton = (
    choice: ChoiceItem,
    answer: ChoiceKey,
    onSelect: (key: ChoiceKey) => void
  ) => {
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
        onClick={() => onSelect(choice.key)}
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
          <span className={`badge ${withinPace ? 'badge-emerald' : 'badge-amber'}`}>
            <Clock size={12} /> {currentRecord.seconds}초 소요 (목표 {targetSeconds}초)
          </span>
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
                <Languages size={14} /> {showTranslation ? '해석 숨기기' : '한글 해석 보기'}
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

  // Top sub-bar for switching parts
  const partIds =
    activePart === 'part5'
      ? PART5_QUESTIONS.map((q) => q.id)
      : activePart === 'part6'
      ? PART6_PASSAGES.flatMap((p) => p.questions.map((q) => q.id))
      : PART7_SETS.flatMap((s) => s.questions.map((q) => q.id));

  return (
    <div>
      {/* Part selector bar */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: 20,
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
              { id: 'part6', label: 'Part 6 장문 (2지문 8Q)' },
              { id: 'part7', label: 'Part 7 독해 (단일·이중 7Q)' },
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

        <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
          <button
            type="button"
            className={`btn btn-sm ${showHighlights ? 'btn-soft' : 'btn-secondary'}`}
            onClick={() => setPeekClues((v) => !v)}
          >
            {showHighlights ? <Eye size={14} /> : <EyeOff size={14} />}
            {showHighlights ? '단서 하이라이트 ON' : '3초 단서 미리보기'}
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => onResetPart(partIds)}
            title="현재 파트 기록 초기화"
          >
            <RotateCcw size={14} /> 다시 풀기
          </button>
        </div>
      </div>

      {/* PART 5 VIEW */}
      {activePart === 'part5' && (() => {
        const q = PART5_QUESTIONS[p5Index];
        return (
          <div style={{ maxWidth: 860, margin: '0 auto' }}>
            {/* Question pills */}
            <div className="omr-grid" style={{ marginBottom: 16 }}>
              {PART5_QUESTIONS.map((item, idx) => {
                const rec = progress.solved[item.id];
                const cls =
                  idx === p5Index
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
                  <span className="badge badge-indigo">Q{p5Index + 1} / {PART5_QUESTIONS.length}</span>
                  <span className="badge badge-slate">{q.category}</span>
                  <span
                    className={`badge ${
                      q.difficulty === '990 킬러'
                        ? 'badge-rose'
                        : q.difficulty === '중급'
                        ? 'badge-amber'
                        : 'badge-emerald'
                    }`}
                  >
                    {q.difficulty}
                  </span>
                </div>

                <span
                  className={`badge ${
                    (currentRecord ? currentRecord.seconds : elapsedSec) > q.targetSeconds
                      ? 'badge-amber'
                      : 'badge-slate'
                  }`}
                >
                  <Clock size={12} />{' '}
                  {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표 {q.targetSeconds}초
                </span>
              </div>

              <div className="question-sentence">
                {renderHighlightedText(q.sentence, q.cluePhrases, showHighlights, 'clue')}
              </div>

              <div className="choices-list">
                {q.choices.map((c) =>
                  renderChoiceButton(c, q.answer, (key) =>
                    onRecordAnswer(q.id, key, key === q.answer, Math.max(1, elapsedSec))
                  )
                )}
              </div>

              {renderMasterExplanation(
                q.formulaTitle,
                q.threeSecRule,
                q.csatTrapNote,
                q.targetSeconds,
                undefined,
                q.translation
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
                  disabled={p5Index === 0}
                  onClick={() => setP5Index((i) => i - 1)}
                >
                  <ArrowLeft size={16} /> 이전 문제
                </button>
                <button
                  type="button"
                  className="btn btn-primary"
                  disabled={p5Index === PART5_QUESTIONS.length - 1}
                  onClick={() => setP5Index((i) => i + 1)}
                >
                  다음 문제 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PART 6 VIEW */}
      {activePart === 'part6' && (() => {
        const passage = PART6_PASSAGES[p6SetIndex];
        const q = passage.questions[p6QIndex];
        const blankAnswers: Record<number, string> = {};
        passage.questions.forEach((item) => {
          const rec = progress.solved[item.id];
          if (rec) blankAnswers[item.blankNumber] = rec.selected;
        });

        return (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {PART6_PASSAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  className={`btn btn-sm ${p6SetIndex === idx ? 'btn-soft' : 'btn-secondary'}`}
                  onClick={() => {
                    setP6SetIndex(idx);
                    setP6QIndex(0);
                  }}
                >
                  지문 {idx + 1}: {p.docType} — {p.title}
                </button>
              ))}
            </div>

            <div className="split-pane">
              {/* Left Passage */}
              <div className="passage-box">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <span className="badge badge-amber">{passage.docType}</span>
                  <span style={{ fontSize: '0.82rem', color: 'var(--text-muted)' }}>
                    빈칸 번호를 클릭해 바로 이동하세요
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

              {/* Right Question */}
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
                    {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표 {q.targetSeconds}초
                  </span>
                </div>

                <div className="choices-list">
                  {q.choices.map((c) =>
                    renderChoiceButton(c, q.answer, (key) =>
                      onRecordAnswer(q.id, key, key === q.answer, Math.max(1, elapsedSec))
                    )
                  )}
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
                    disabled={p6QIndex === 0}
                    onClick={() => setP6QIndex((i) => i - 1)}
                  >
                    <ArrowLeft size={15} /> 이전 빈칸
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={p6QIndex === passage.questions.length - 1}
                    onClick={() => setP6QIndex((i) => i + 1)}
                  >
                    다음 빈칸 <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}

      {/* PART 7 VIEW */}
      {activePart === 'part7' && (() => {
        const set = PART7_SETS[p7SetIndex];
        const q = set.questions[p7QIndex];

        return (
          <div>
            <div style={{ display: 'flex', gap: 8, marginBottom: 16, flexWrap: 'wrap' }}>
              {PART7_SETS.map((s, idx) => (
                <button
                  key={s.id}
                  type="button"
                  className={`btn btn-sm ${p7SetIndex === idx ? 'btn-soft' : 'btn-secondary'}`}
                  onClick={() => {
                    setP7SetIndex(idx);
                    setP7QIndex(0);
                  }}
                >
                  {s.setType}: {s.topic}
                </button>
              ))}
            </div>

            <div className="split-pane">
              {/* Left Passages */}
              <div className="passage-box">
                {set.docs.map((doc, dIdx) => (
                  <div key={dIdx} className="doc-card">
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 8 }}>
                      <span className="badge badge-emerald">{doc.label}</span>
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
                  </div>
                ))}
              </div>

              {/* Right Question */}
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
                      <span className="badge badge-rose">이중 지문 연계</span>
                    )}
                  </div>
                  <span className="badge badge-slate">
                    <Clock size={12} />{' '}
                    {currentRecord ? `${currentRecord.seconds}초` : `${elapsedSec}초`} / 목표 {q.targetSeconds}초
                  </span>
                </div>

                <div className="question-sentence" style={{ fontSize: '1.04rem', padding: '14px 16px' }}>
                  {q.prompt}
                </div>

                <div className="choices-list">
                  {q.choices.map((c) =>
                    renderChoiceButton(c, q.answer, (key) =>
                      onRecordAnswer(q.id, key, key === q.answer, Math.max(1, elapsedSec))
                    )
                  )}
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
                    disabled={p7QIndex === 0}
                    onClick={() => setP7QIndex((i) => i - 1)}
                  >
                    <ArrowLeft size={15} /> 이전 문제
                  </button>
                  <button
                    type="button"
                    className="btn btn-primary btn-sm"
                    disabled={p7QIndex === set.questions.length - 1}
                    onClick={() => setP7QIndex((i) => i + 1)}
                  >
                    다음 문제 <ArrowRight size={15} />
                  </button>
                </div>
              </div>
            </div>
          </div>
        );
      })()}
    </div>
  );
};
