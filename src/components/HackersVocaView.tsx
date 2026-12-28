import React, { useCallback, useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  HelpCircle,
  Keyboard,
  Layers,
  List,
  RotateCw,
  Search,
  Shuffle,
  Star,
  Volume2,
} from 'lucide-react';

type HackersRawRow = [
  number, // id
  number, // day
  string, // topic
  string, // section
  string, // part
  string, // word
  string, // pos
  string, // meaning
  string, // ipa
  [string, string][], // examples
  string, // derivatives
  string, // collocations
];

export interface HackersWord {
  id: number;
  day: number;
  topic: string;
  section: string;
  part: string;
  word: string;
  pos: string;
  meaning: string;
  ipa: string;
  examples: [string, string][];
  derivatives: string;
  collocations: string;
}

interface SavedVocaState {
  known: Record<number, boolean>;
  star: Record<number, boolean>;
}

const STORAGE_KEY = 'hackers_toeic_voca_state_v1';
const PER_PAGE = 50;
const SECTIONS = [
  'all',
  '핵심빈출단어',
  '토익 기초 단어',
  '800점 완성 단어',
  '900점 완성 단어',
] as const;

const STATUSES = [
  ['all', '전체'],
  ['unknown', '미암기'],
  ['known', '암기완료'],
  ['star', '★ 즐겨찾기'],
] as const;

let cachedWords: HackersWord[] | null = null;

function loadSavedState(): SavedVocaState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        known: parsed.known || {},
        star: parsed.star || {},
      };
    }
  } catch {
    // ignore
  }
  return { known: {}, star: {} };
}

function speakWord(text: string) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  window.speechSynthesis.cancel();
  const clean = text.replace(/\s*\(.*?\)/g, '').trim();
  const u = new SpeechSynthesisUtterance(clean);
  u.lang = 'en-US';
  u.rate = 0.95;
  window.speechSynthesis.speak(u);
}

export const HackersVocaView: React.FC = () => {
  const [words, setWords] = useState<HackersWord[]>(() => cachedWords ?? []);
  const [loading, setLoading] = useState<boolean>(() => !cachedWords);
  const [error, setError] = useState<string | null>(null);

  const [saved, setSaved] = useState<SavedVocaState>(() => loadSavedState());

  // Mode & Filters
  const [mode, setMode] = useState<'list' | 'flashcard' | 'quiz'>('list');
  const [day, setDay] = useState<string>('all');
  const [section, setSection] = useState<string>('all');
  const [status, setStatus] = useState<string>('all');
  const [search, setSearch] = useState<string>('');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [hideWord, setHideWord] = useState(false);
  const [expandAll, setExpandAll] = useState(false);
  const [page, setPage] = useState(1);

  // Per-item UI state
  const [revealedWordIds, setRevealedWordIds] = useState<Record<number, boolean>>({});
  const [revealedMeaningIds, setRevealedMeaningIds] = useState<Record<number, boolean>>({});
  const [expandedDetailIds, setExpandedDetailIds] = useState<Record<number, boolean>>({});

  // Flashcard state
  const [fcOrder, setFcOrder] = useState<HackersWord[]>([]);
  const [fcIdx, setFcIdx] = useState(0);
  const [fcFlipped, setFcFlipped] = useState(false);

  // Quiz state
  const [quizList, setQuizList] = useState<HackersWord[]>([]);
  const [quizIdx, setQuizIdx] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [quizWrong, setQuizWrong] = useState<HackersWord[]>([]);
  const [quizPickedId, setQuizPickedId] = useState<number | null>(null);
  const [quizOptions, setQuizOptions] = useState<HackersWord[]>([]);

  // Fetch dataset once
  useEffect(() => {
    if (cachedWords) return;
    let active = true;
    setLoading(true);
    fetch('./data/hackers-voca.json')
      .then((res) => {
        if (!res.ok) throw new Error(`데이터를 불러오지 못했습니다 (${res.status})`);
        return res.json() as Promise<HackersRawRow[]>;
      })
      .then((raw) => {
        if (!active) return;
        const parsed: HackersWord[] = raw.map((r) => ({
          id: r[0],
          day: r[1],
          topic: r[2],
          section: r[3],
          part: r[4],
          word: r[5],
          pos: r[6],
          meaning: r[7],
          ipa: r[8],
          examples: r[9] || [],
          derivatives: r[10] || '',
          collocations: r[11] || '',
        }));
        cachedWords = parsed;
        setWords(parsed);
        setLoading(false);
      })
      .catch((err: unknown) => {
        if (!active) return;
        setError(err instanceof Error ? err.message : '알 수 없는 오류');
        setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  // Persist known / star
  useEffect(() => {
    try {
      const existing = JSON.parse(localStorage.getItem(STORAGE_KEY) || '{}');
      localStorage.setItem(
        STORAGE_KEY,
        JSON.stringify({ ...existing, known: saved.known, star: saved.star })
      );
    } catch {
      // ignore
    }
  }, [saved]);

  const toggleKnown = useCallback((id: number) => {
    setSaved((prev) => ({
      ...prev,
      known: { ...prev.known, [id]: !prev.known[id] },
    }));
  }, []);

  const toggleStar = useCallback((id: number) => {
    setSaved((prev) => ({
      ...prev,
      star: { ...prev.star, [id]: !prev.star[id] },
    }));
  }, []);

  const dayOptions = useMemo(() => {
    const map: Record<number, { topic: string; count: number }> = {};
    words.forEach((w) => {
      if (!map[w.day]) map[w.day] = { topic: w.topic, count: 0 };
      map[w.day].count++;
    });
    return Object.entries(map)
      .map(([d, info]) => ({ day: Number(d), ...info }))
      .sort((a, b) => a.day - b.day);
  }, [words]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return words.filter((w) => {
      if (day !== 'all' && w.day !== Number(day)) return false;
      if (section !== 'all' && w.section !== section) return false;
      if (status === 'known' && !saved.known[w.id]) return false;
      if (status === 'unknown' && saved.known[w.id]) return false;
      if (status === 'star' && !saved.star[w.id]) return false;
      if (q) {
        if (
          !w.word.toLowerCase().includes(q) &&
          !w.meaning.toLowerCase().includes(q) &&
          !w.topic.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [words, day, section, status, search, saved.known, saved.star]);

  // Reset pagination & flashcard order on filter change
  useEffect(() => {
    setPage(1);
    setFcOrder(filteredWords);
    setFcIdx(0);
    setFcFlipped(false);
  }, [day, section, status, search, words]);

  // Build quiz options for a given question
  const buildQuizOptions = useCallback(
    (q: HackersWord, allPool: HackersWord[]) => {
      const distractors: HackersWord[] = [];
      const source = allPool.length >= 4 ? allPool : words;
      let guard = 0;
      while (distractors.length < 3 && guard < 200) {
        guard++;
        const cand = source[Math.floor(Math.random() * source.length)];
        if (
          cand &&
          cand.id !== q.id &&
          cand.meaning !== q.meaning &&
          !distractors.some((d) => d.meaning === cand.meaning)
        ) {
          distractors.push(cand);
        }
      }
      return [q, ...distractors].sort(() => Math.random() - 0.5);
    },
    [words]
  );

  const startQuiz = useCallback(
    (customPool?: HackersWord[]) => {
      const pool = customPool ?? filteredWords;
      if (pool.length < 4) {
        setQuizList([]);
        setQuizIdx(0);
        setQuizScore(0);
        setQuizWrong([]);
        setQuizPickedId(null);
        setQuizOptions([]);
        return;
      }
      const shuffled = [...pool]
        .sort(() => Math.random() - 0.5)
        .slice(0, Math.min(20, pool.length));
      setQuizList(shuffled);
      setQuizIdx(0);
      setQuizScore(0);
      setQuizWrong([]);
      setQuizPickedId(null);
      setQuizOptions(buildQuizOptions(shuffled[0], words));
    },
    [filteredWords, buildQuizOptions, words]
  );

  const handleModeChange = (nextMode: 'list' | 'flashcard' | 'quiz') => {
    setMode(nextMode);
    if (nextMode === 'flashcard') {
      setFcOrder(filteredWords);
      setFcIdx(0);
      setFcFlipped(false);
    } else if (nextMode === 'quiz') {
      startQuiz();
    }
  };

  const handleQuizAnswer = useCallback(
    (pickedId: number) => {
      if (quizPickedId !== null || quizIdx >= quizList.length) return;
      const currentQ = quizList[quizIdx];
      setQuizPickedId(pickedId);
      const isCorrect = pickedId === currentQ.id;
      if (isCorrect) {
        setQuizScore((s) => s + 1);
      } else {
        setQuizWrong((prev) => [...prev, currentQ]);
      }
      setTimeout(() => {
        const nextIdx = quizIdx + 1;
        setQuizIdx(nextIdx);
        setQuizPickedId(null);
        if (nextIdx < quizList.length) {
          setQuizOptions(buildQuizOptions(quizList[nextIdx], words));
        }
      }, 650);
    },
    [quizPickedId, quizIdx, quizList, buildQuizOptions, words]
  );

  // Keyboard shortcuts for flashcard & quiz
  const safeFcIdx = fcOrder.length > 0 ? ((fcIdx % fcOrder.length) + fcOrder.length) % fcOrder.length : 0;
  const activeFc = fcOrder[safeFcIdx];

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')
      ) {
        return;
      }

      if (mode === 'flashcard' && activeFc) {
        if (e.code === 'Space' || e.key === 'Enter') {
          e.preventDefault();
          setFcFlipped((v) => !v);
        } else if (e.key === 'ArrowRight') {
          e.preventDefault();
          setFcIdx((i) => i + 1);
          setFcFlipped(false);
        } else if (e.key === 'ArrowLeft') {
          e.preventDefault();
          setFcIdx((i) => i - 1);
          setFcFlipped(false);
        } else if (e.key === '1') {
          e.preventDefault();
          if (saved.known[activeFc.id]) toggleKnown(activeFc.id);
          setFcIdx((i) => i + 1);
          setFcFlipped(false);
        } else if (e.key === '2') {
          e.preventDefault();
          if (!saved.known[activeFc.id]) toggleKnown(activeFc.id);
          setFcIdx((i) => i + 1);
          setFcFlipped(false);
        }
      } else if (mode === 'quiz' && quizIdx < quizList.length && quizPickedId === null) {
        if (['1', '2', '3', '4'].includes(e.key)) {
          const opt = quizOptions[Number(e.key) - 1];
          if (opt) {
            e.preventDefault();
            handleQuizAnswer(opt.id);
          }
        }
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    mode,
    activeFc,
    saved.known,
    toggleKnown,
    quizIdx,
    quizList.length,
    quizPickedId,
    quizOptions,
    handleQuizAnswer,
  ]);

  // Stats
  const totalKnown = useMemo(
    () => Object.values(saved.known).filter(Boolean).length,
    [saved.known]
  );
  const totalStar = useMemo(
    () => Object.values(saved.star).filter(Boolean).length,
    [saved.star]
  );
  const overallPct = words.length ? Math.round((totalKnown / words.length) * 100) : 0;

  const dayStats = useMemo(() => {
    if (day === 'all') return null;
    const dWords = words.filter((w) => w.day === Number(day));
    const dKnown = dWords.filter((w) => saved.known[w.id]).length;
    return {
      total: dWords.length,
      known: dKnown,
      pct: dWords.length ? Math.round((dKnown / dWords.length) * 100) : 0,
    };
  }, [day, words, saved.known]);

  const totalPages = Math.max(1, Math.ceil(filteredWords.length / PER_PAGE));
  const safePage = Math.min(page, totalPages);
  const pageSlice = useMemo(() => {
    const start = (safePage - 1) * PER_PAGE;
    return filteredWords.slice(start, start + PER_PAGE);
  }, [filteredWords, safePage]);

  if (loading) {
    return (
      <div className="card" style={{ padding: 48, textAlign: 'center', color: 'var(--text-secondary)' }}>
        해커스 토익 기출 보카 5,030단어를 불러오는 중...
      </div>
    );
  }

  if (error) {
    return (
      <div className="card" style={{ padding: 36, textAlign: 'center', color: 'var(--rose)' }}>
        {error}
      </div>
    );
  }

  return (
    <div>
      {/* Header Summary + Mode Switcher */}
      <div
        className="card"
        style={{
          padding: 20,
          marginBottom: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 14,
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: 12,
          }}
        >
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800 }}>
                해커스 토익 기출 보카 (Day 01~30)
              </h2>
              <span className="badge badge-indigo">{words.length.toLocaleString()}단어</span>
            </div>
            <p style={{ fontSize: '0.88rem', color: 'var(--text-secondary)', marginTop: 4 }}>
              전체 암기율{' '}
              <strong style={{ color: 'var(--emerald)' }}>
                {overallPct}% ({totalKnown.toLocaleString()} / {words.length.toLocaleString()})
              </strong>{' '}
              · ★ 즐겨찾기 <strong style={{ color: 'var(--amber)' }}>{totalStar.toLocaleString()}</strong>
              {dayStats && (
                <>
                  {' '}
                  · 선택 DAY 암기율{' '}
                  <strong style={{ color: 'var(--primary)' }}>
                    {dayStats.pct}% ({dayStats.known}/{dayStats.total})
                  </strong>
                </>
              )}
            </p>
          </div>

          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'list' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleModeChange('list')}
            >
              <List size={14} /> 단어장
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'flashcard' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleModeChange('flashcard')}
            >
              <Layers size={14} /> 플래시카드
            </button>
            <button
              type="button"
              className={`btn btn-sm ${mode === 'quiz' ? 'btn-primary' : 'btn-secondary'}`}
              onClick={() => handleModeChange('quiz')}
            >
              <HelpCircle size={14} /> 4지선다 퀴즈
            </button>
          </div>
        </div>

        <div className="progress-track">
          <div
            className="progress-fill"
            style={{ width: `${dayStats ? dayStats.pct : overallPct}%` }}
          />
        </div>
      </div>

      {/* Filters */}
      <div
        className="card"
        style={{
          padding: 16,
          marginBottom: 16,
          display: 'flex',
          flexDirection: 'column',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center' }}>
          <select
            className="select-input"
            value={day}
            onChange={(e) => setDay(e.target.value)}
            style={{ minWidth: 210 }}
          >
            <option value="all">전체 Day ({words.length.toLocaleString()}단어)</option>
            {dayOptions.map((d) => (
              <option key={d.day} value={String(d.day)}>
                DAY {String(d.day).padStart(2, '0')} · {d.topic} ({d.count})
              </option>
            ))}
          </select>

          <div style={{ position: 'relative', flex: '1 1 220px', minWidth: 200 }}>
            <Search
              size={15}
              style={{
                position: 'absolute',
                left: 11,
                top: '50%',
                transform: 'translateY(-50%)',
                color: 'var(--text-muted)',
              }}
            />
            <input
              type="search"
              className="select-input"
              style={{ width: '100%', paddingLeft: 34 }}
              placeholder="영단어·한글 뜻·주제 검색... (예: abstract, 채용)"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          {mode === 'list' && (
            <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
              <button
                type="button"
                className={`btn btn-sm ${hideMeaning ? 'btn-soft' : 'btn-secondary'}`}
                onClick={() => {
                  setHideMeaning((v) => !v);
                  setRevealedMeaningIds({});
                }}
              >
                {hideMeaning ? <Eye size={14} /> : <EyeOff size={14} />} 뜻 가리기
              </button>
              <button
                type="button"
                className={`btn btn-sm ${hideWord ? 'btn-soft' : 'btn-secondary'}`}
                onClick={() => {
                  setHideWord((v) => !v);
                  setRevealedWordIds({});
                }}
              >
                {hideWord ? <Eye size={14} /> : <EyeOff size={14} />} 단어 가리기
              </button>
              <button
                type="button"
                className={`btn btn-sm ${expandAll ? 'btn-soft' : 'btn-secondary'}`}
                onClick={() => setExpandAll((v) => !v)}
              >
                <BookOpen size={14} /> 예문 전체 펼치기
              </button>
            </div>
          )}
        </div>

        {/* Section chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {SECTIONS.map((sec) => (
            <button
              key={sec}
              type="button"
              className={`voca-chip ${section === sec ? 'active' : ''}`}
              onClick={() => setSection(sec)}
            >
              {sec === 'all' ? '전체 파트' : sec}
            </button>
          ))}
        </div>

        {/* Status chips */}
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6 }}>
          {STATUSES.map(([key, label]) => (
            <button
              key={key}
              type="button"
              className={`voca-chip ${status === key ? 'active' : ''}`}
              onClick={() => setStatus(key)}
            >
              {label}
            </button>
          ))}
        </div>
      </div>

      {/* LIST MODE */}
      {mode === 'list' && (
        <div>
          <div
            style={{
              display: 'flex',
              justifyContent: 'space-between',
              alignItems: 'center',
              flexWrap: 'wrap',
              gap: 8,
              marginBottom: 10,
              fontSize: '0.84rem',
              color: 'var(--text-muted)',
            }}
          >
            <span>
              검색 결과: <strong>{filteredWords.length.toLocaleString()}개</strong> (페이지 {safePage}{' '}
              / {totalPages})
            </span>
            <span>가려진 항목을 클릭하면 뜻/단어가 보입니다 · 🔊 발음 듣기</span>
          </div>

          {pageSlice.length === 0 ? (
            <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
              조건에 맞는 단어가 없습니다.
            </div>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              {pageSlice.map((w) => {
                const isKnown = Boolean(saved.known[w.id]);
                const isStar = Boolean(saved.star[w.id]);
                const hasDetails =
                  w.examples.length > 0 || Boolean(w.derivatives) || Boolean(w.collocations);
                const isDetailOpen = expandAll || Boolean(expandedDetailIds[w.id]);
                const wordMasked = hideWord && !revealedWordIds[w.id];
                const meaningMasked = hideMeaning && !revealedMeaningIds[w.id];

                return (
                  <div
                    key={w.id}
                    className="card"
                    style={{
                      padding: '13px 16px',
                      opacity: isKnown ? 0.78 : 1,
                      borderLeft: isKnown ? '4px solid var(--emerald)' : undefined,
                      background: isKnown ? '#f7fdf9' : 'var(--surface)',
                    }}
                  >
                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: 12,
                        flexWrap: 'wrap',
                      }}
                    >
                      <div
                        style={{
                          flex: '1 1 210px',
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}
                      >
                        <button
                          type="button"
                          onClick={() =>
                            hideWord &&
                            setRevealedWordIds((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                          }
                          className={`voca-word-btn ${wordMasked ? 'voca-masked' : ''}`}
                        >
                          {w.word}
                        </button>
                        {w.ipa && (
                          <span
                            style={{
                              fontSize: '0.78rem',
                              color: 'var(--text-muted)',
                              fontFamily: 'ui-monospace, Menlo, monospace',
                            }}
                          >
                            {w.ipa}
                          </span>
                        )}
                      </div>

                      <div
                        style={{
                          flex: '1.5 1 220px',
                          display: 'flex',
                          alignItems: 'baseline',
                          gap: 8,
                          flexWrap: 'wrap',
                        }}
                      >
                        {w.pos && <span className="badge badge-indigo">{w.pos}</span>}
                        <button
                          type="button"
                          onClick={() =>
                            hideMeaning &&
                            setRevealedMeaningIds((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                          }
                          className={`voca-meaning-btn ${meaningMasked ? 'voca-masked' : ''}`}
                        >
                          {w.meaning}
                        </button>
                      </div>

                      <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap' }}>
                        <span className="badge badge-slate">D{String(w.day).padStart(2, '0')}</span>
                        <span className="badge badge-slate">
                          {w.section.replace(' 완성 단어', '').replace('토익 ', '')}
                        </span>

                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: 6 }}
                          onClick={() => speakWord(w.word)}
                          title="발음 듣기"
                        >
                          <Volume2 size={15} />
                        </button>
                        {hasDetails && (
                          <button
                            type="button"
                            className={`btn btn-sm ${isDetailOpen ? 'btn-soft' : 'btn-secondary'}`}
                            style={{ padding: 6 }}
                            onClick={() =>
                              setExpandedDetailIds((prev) => ({ ...prev, [w.id]: !prev[w.id] }))
                            }
                            title="예문/파생어 보기"
                          >
                            <BookOpen size={15} />
                          </button>
                        )}
                        <button
                          type="button"
                          className="btn btn-secondary btn-sm"
                          style={{ padding: 6 }}
                          onClick={() => toggleStar(w.id)}
                          title="즐겨찾기"
                        >
                          <Star
                            size={15}
                            fill={isStar ? '#f59e0b' : 'none'}
                            color={isStar ? '#f59e0b' : 'var(--text-muted)'}
                          />
                        </button>
                        <button
                          type="button"
                          className={`btn btn-sm ${isKnown ? 'btn-soft' : 'btn-secondary'}`}
                          style={{ padding: 6 }}
                          onClick={() => toggleKnown(w.id)}
                          title="암기 완료"
                        >
                          <CheckCircle2
                            size={15}
                            color={isKnown ? 'var(--emerald)' : 'var(--text-muted)'}
                          />
                        </button>
                      </div>
                    </div>

                    {hasDetails && isDetailOpen && (
                      <div
                        style={{
                          marginTop: 10,
                          paddingTop: 10,
                          borderTop: '1px dashed var(--border)',
                          display: 'flex',
                          flexDirection: 'column',
                          gap: 6,
                          fontSize: '0.86rem',
                        }}
                      >
                        {w.examples.map((ex, idx) => (
                          <div
                            key={idx}
                            style={{
                              background: 'var(--surface-subtle)',
                              padding: '8px 11px',
                              borderRadius: 8,
                            }}
                          >
                            <div style={{ fontWeight: 600, color: 'var(--text)' }}>{ex[0]}</div>
                            {ex[1] && (
                              <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: 2 }}>
                                {ex[1]}
                              </div>
                            )}
                          </div>
                        ))}
                        {w.derivatives && (
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                            <strong style={{ color: 'var(--primary)' }}>파생/동의어:</strong>{' '}
                            {w.derivatives}
                          </div>
                        )}
                        {w.collocations && (
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem' }}>
                            <strong style={{ color: 'var(--primary)' }}>토익 빈출:</strong>{' '}
                            {w.collocations}
                          </div>
                        )}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                gap: 8,
                marginTop: 18,
              }}
            >
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage(1);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                «
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage <= 1}
                onClick={() => {
                  setPage((p) => Math.max(1, p - 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                이전
              </button>
              <span style={{ fontSize: '0.88rem', fontWeight: 700, padding: '0 6px' }}>
                {safePage} / {totalPages}
              </span>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage((p) => Math.min(totalPages, p + 1));
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                다음
              </button>
              <button
                type="button"
                className="btn btn-secondary btn-sm"
                disabled={safePage >= totalPages}
                onClick={() => {
                  setPage(totalPages);
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              >
                »
              </button>
            </div>
          )}
        </div>
      )}

      {/* FLASHCARD MODE */}
      {mode === 'flashcard' && (
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          {!activeFc ? (
            <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
              표시할 단어가 없습니다. 필터를 조정해보세요.
            </div>
          ) : (
            <>
              <div
                style={{
                  textAlign: 'center',
                  marginBottom: 10,
                  fontSize: '0.9rem',
                  fontWeight: 700,
                  color: 'var(--text-secondary)',
                }}
              >
                카드 {safeFcIdx + 1} / {fcOrder.length.toLocaleString()}
              </div>

              <div
                className="card"
                onClick={() => setFcFlipped((v) => !v)}
                style={{
                  padding: '34px 26px',
                  minHeight: 310,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                  textAlign: 'center',
                  cursor: 'pointer',
                  background: fcFlipped
                    ? 'linear-gradient(180deg, #fafbff 0%, #ffffff 100%)'
                    : 'var(--surface)',
                  borderColor: fcFlipped ? 'var(--primary-border)' : 'var(--border)',
                }}
              >
                <div style={{ display: 'flex', gap: 6, marginBottom: 14, flexWrap: 'wrap', justifyContent: 'center' }}>
                  <span className="badge badge-indigo">
                    DAY {String(activeFc.day).padStart(2, '0')} · {activeFc.topic}
                  </span>
                  <span className="badge badge-slate">{activeFc.section}</span>
                  {activeFc.pos && <span className="badge badge-slate">{activeFc.pos}</span>}
                  {saved.known[activeFc.id] && <span className="badge badge-emerald">암기 완료</span>}
                </div>

                <div style={{ fontSize: '2.1rem', fontWeight: 800, color: 'var(--text)' }}>
                  {activeFc.word}
                </div>
                {activeFc.ipa && (
                  <div
                    style={{
                      fontSize: '0.9rem',
                      color: 'var(--text-muted)',
                      fontFamily: 'ui-monospace, Menlo, monospace',
                      marginTop: 4,
                    }}
                  >
                    {activeFc.ipa}
                  </div>
                )}

                {!fcFlipped ? (
                  <div
                    style={{
                      color: 'var(--text-muted)',
                      fontSize: '0.9rem',
                      display: 'flex',
                      alignItems: 'center',
                      gap: 6,
                      marginTop: 18,
                    }}
                  >
                    <RotateCw size={15} /> 클릭 또는 Space바로 뜻 확인
                  </div>
                ) : (
                  <div style={{ width: '100%', maxWidth: 540, marginTop: 16 }}>
                    <div
                      style={{
                        fontSize: '1.3rem',
                        fontWeight: 800,
                        color: 'var(--primary)',
                        marginBottom: 12,
                      }}
                    >
                      {activeFc.meaning}
                    </div>
                    {activeFc.examples.slice(0, 2).map((ex, i) => (
                      <div
                        key={i}
                        style={{
                          textAlign: 'left',
                          background: 'var(--surface-subtle)',
                          padding: '8px 12px',
                          borderRadius: 8,
                          fontSize: '0.86rem',
                          marginBottom: 6,
                        }}
                      >
                        <div style={{ fontWeight: 600 }}>{ex[0]}</div>
                        {ex[1] && (
                          <div style={{ color: 'var(--text-secondary)', fontSize: '0.82rem', marginTop: 2 }}>
                            {ex[1]}
                          </div>
                        )}
                      </div>
                    ))}
                    {activeFc.derivatives && (
                      <div style={{ textAlign: 'left', fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 6 }}>
                        <strong style={{ color: 'var(--primary)' }}>파생/동의어:</strong> {activeFc.derivatives}
                      </div>
                    )}
                    {activeFc.collocations && (
                      <div style={{ textAlign: 'left', fontSize: '0.82rem', color: 'var(--text-secondary)', marginTop: 4 }}>
                        <strong style={{ color: 'var(--primary)' }}>빈출:</strong> {activeFc.collocations}
                      </div>
                    )}
                  </div>
                )}
              </div>

              <div
                style={{
                  display: 'flex',
                  justifyContent: 'center',
                  gap: 8,
                  marginTop: 16,
                  flexWrap: 'wrap',
                }}
              >
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setFcIdx((i) => i - 1);
                    setFcFlipped(false);
                  }}
                >
                  <ArrowLeft size={15} /> 이전
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => speakWord(activeFc.word)}
                >
                  <Volume2 size={15} /> 발음
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    if (saved.known[activeFc.id]) toggleKnown(activeFc.id);
                    setFcIdx((i) => i + 1);
                    setFcFlipped(false);
                  }}
                >
                  다시 보기 (1)
                </button>
                <button
                  type="button"
                  className="btn btn-primary btn-sm"
                  onClick={() => {
                    if (!saved.known[activeFc.id]) toggleKnown(activeFc.id);
                    setFcIdx((i) => i + 1);
                    setFcFlipped(false);
                  }}
                >
                  <CheckCircle2 size={15} /> 외웠어요! (2)
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => toggleStar(activeFc.id)}
                >
                  <Star
                    size={15}
                    fill={saved.star[activeFc.id] ? '#f59e0b' : 'none'}
                    color={saved.star[activeFc.id] ? '#f59e0b' : 'var(--text-muted)'}
                  />{' '}
                  즐겨찾기
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setFcOrder((prev) => [...prev].sort(() => Math.random() - 0.5));
                    setFcIdx(0);
                    setFcFlipped(false);
                  }}
                >
                  <Shuffle size={15} /> 섞기
                </button>
                <button
                  type="button"
                  className="btn btn-secondary btn-sm"
                  onClick={() => {
                    setFcIdx((i) => i + 1);
                    setFcFlipped(false);
                  }}
                >
                  다음 <ArrowRight size={15} />
                </button>
              </div>

              <div className="shortcut-bar">
                <span className="shortcut-item" style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
                  <Keyboard size={15} /> 단축키:
                </span>
                <span className="shortcut-item">
                  <span className="kbd-key">Space</span> 뒤집기
                </span>
                <span className="shortcut-item">
                  <span className="kbd-key">1</span> 다시 보기
                </span>
                <span className="shortcut-item">
                  <span className="kbd-key">2</span> 외웠어요
                </span>
                <span className="shortcut-item">
                  <span className="kbd-key">←</span> / <span className="kbd-key">→</span> 이동
                </span>
              </div>
            </>
          )}
        </div>
      )}

      {/* QUIZ MODE */}
      {mode === 'quiz' && (
        <div style={{ maxWidth: 660, margin: '0 auto' }}>
          <div className="card" style={{ padding: 26 }}>
            {quizList.length < 4 ? (
              <div style={{ textAlign: 'center', color: 'var(--text-secondary)', padding: 24 }}>
                퀴즈를 진행하려면 필터된 단어가 최소 4개 이상이어야 합니다.
              </div>
            ) : quizIdx >= quizList.length ? (
              <div>
                <div style={{ textAlign: 'center' }}>
                  <h3 style={{ fontSize: '1.35rem', fontWeight: 800, marginBottom: 8 }}>
                    보카 퀴즈 완료! 🎉
                  </h3>
                  <div
                    style={{
                      fontSize: '2rem',
                      fontWeight: 800,
                      color: 'var(--primary)',
                      marginBottom: 14,
                    }}
                  >
                    {quizScore} / {quizList.length} (
                    {Math.round((quizScore / quizList.length) * 100)}%)
                  </div>
                  <div style={{ display: 'flex', justifyContent: 'center', gap: 8, flexWrap: 'wrap' }}>
                    <button type="button" className="btn btn-primary" onClick={() => startQuiz()}>
                      다시 풀기
                    </button>
                    {quizWrong.length > 0 && (
                      <button
                        type="button"
                        className="btn btn-soft"
                        onClick={() => {
                          setSaved((prev) => {
                            const nextStar = { ...prev.star };
                            quizWrong.forEach((w) => {
                              nextStar[w.id] = true;
                            });
                            return { ...prev, star: nextStar };
                          });
                        }}
                      >
                        <Star size={15} /> 오답 {quizWrong.length}개 모두 즐겨찾기
                      </button>
                    )}
                  </div>
                </div>

                {quizWrong.length > 0 && (
                  <div
                    style={{
                      marginTop: 22,
                      paddingTop: 16,
                      borderTop: '1px solid var(--border)',
                    }}
                  >
                    <div style={{ fontWeight: 800, marginBottom: 10 }}>
                      오답 노트 ({quizWrong.length})
                    </div>
                    <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
                      {quizWrong.map((w) => (
                        <div
                          key={w.id}
                          style={{
                            display: 'flex',
                            justifyContent: 'space-between',
                            alignItems: 'center',
                            gap: 12,
                            padding: '8px 10px',
                            borderRadius: 8,
                            background: 'var(--surface-subtle)',
                          }}
                        >
                          <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
                            <button
                              type="button"
                              className="btn btn-secondary btn-sm"
                              style={{ padding: 4 }}
                              onClick={() => speakWord(w.word)}
                            >
                              <Volume2 size={14} />
                            </button>
                            <strong>{w.word}</strong>
                            <span className="badge badge-slate">
                              D{String(w.day).padStart(2, '0')}
                            </span>
                          </div>
                          <span style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                            {w.meaning}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            ) : (
              (() => {
                const q = quizList[quizIdx];
                return (
                  <div>
                    <div
                      style={{
                        display: 'flex',
                        justifyContent: 'space-between',
                        fontSize: '0.86rem',
                        color: 'var(--text-muted)',
                        fontWeight: 700,
                      }}
                    >
                      <span>
                        문제 {quizIdx + 1} / {quizList.length} · DAY{' '}
                        {String(q.day).padStart(2, '0')} ({q.topic})
                      </span>
                      <span>점수: {quizScore}</span>
                    </div>

                    <div
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        gap: 10,
                        margin: '22px 0 26px',
                      }}
                    >
                      <span style={{ fontSize: '1.85rem', fontWeight: 800 }}>{q.word}</span>
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: 7 }}
                        onClick={() => speakWord(q.word)}
                        title="발음 듣기"
                      >
                        <Volume2 size={16} />
                      </button>
                    </div>

                    <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                      {quizOptions.map((opt, idx) => {
                        let extraClass = '';
                        if (quizPickedId !== null) {
                          if (opt.id === q.id) extraClass = 'voca-quiz-correct';
                          else if (opt.id === quizPickedId) extraClass = 'voca-quiz-wrong';
                        }
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            disabled={quizPickedId !== null}
                            className={`voca-quiz-opt ${extraClass}`}
                            onClick={() => handleQuizAnswer(opt.id)}
                          >
                            <span className="kbd-key" style={{ marginRight: 10 }}>
                              {idx + 1}
                            </span>
                            {opt.meaning}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                );
              })()
            )}
          </div>
        </div>
      )}
    </div>
  );
};
