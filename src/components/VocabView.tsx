import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  BookMarked,
  CheckCircle2,
  Eye,
  EyeOff,
  Keyboard,
  Layers,
  Plus,
  RotateCw,
  Search,
  Star,
  Trash2,
} from 'lucide-react';
import { VocabItem } from '../types/toeic';
import { CORE_VOCAB_LIST } from '../data/vocabData';
import { HackersVocaView } from './HackersVocaView';

interface VocabViewProps {
  customWords: VocabItem[];
  masteredIds: Record<string, boolean>;
  starredIds: Record<string, boolean>;
  onToggleMastered: (id: string) => void;
  onToggleStarred: (id: string) => void;
  onAddCustomWord: (item: Omit<VocabItem, 'id' | 'part' | 'isCustom'>) => void;
  onDeleteCustomWord: (id: string) => void;
}

export const VocabView: React.FC<VocabViewProps> = ({
  customWords,
  masteredIds,
  starredIds,
  onToggleMastered,
  onToggleStarred,
  onAddCustomWord,
  onDeleteCustomWord,
}) => {
  const [bookTab, setBookTab] = useState<'hackers' | 'rc990'>('hackers');
  const [mode, setMode] = useState<'list' | 'flashcard'>('list');
  const [search, setSearch] = useState('');
  const [filter, setFilter] = useState<
    'all' | 'unmastered' | 'mastered' | 'starred' | 'custom' | 'Part 5' | 'Part 6' | 'Part 7'
  >('all');
  const [hideMeaning, setHideMeaning] = useState(false);
  const [hideWord, setHideWord] = useState(false);
  const [revealedIds, setRevealedIds] = useState<Record<string, boolean>>({});

  // Custom add form
  const [showAddForm, setShowAddForm] = useState(false);
  const [newWord, setNewWord] = useState('');
  const [newPos, setNewPos] = useState('동사');
  const [newMeaning, setNewMeaning] = useState('');
  const [newCollocation, setNewCollocation] = useState('');

  // Flashcard state
  const [cardIdx, setCardIdx] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const allWords = useMemo(() => [...customWords, ...CORE_VOCAB_LIST], [customWords]);

  const filteredWords = useMemo(() => {
    const q = search.trim().toLowerCase();
    return allWords.filter((item) => {
      if (filter === 'unmastered' && masteredIds[item.id]) return false;
      if (filter === 'mastered' && !masteredIds[item.id]) return false;
      if (filter === 'starred' && !starredIds[item.id]) return false;
      if (filter === 'custom' && !item.isCustom) return false;
      if ((filter === 'Part 5' || filter === 'Part 6' || filter === 'Part 7') && item.part !== filter) {
        return false;
      }
      if (q) {
        return (
          item.word.toLowerCase().includes(q) ||
          item.meaning.toLowerCase().includes(q) ||
          item.collocation.toLowerCase().includes(q)
        );
      }
      return true;
    });
  }, [allWords, filter, masteredIds, starredIds, search]);

  const safeCardIdx = filteredWords.length > 0 ? Math.min(cardIdx, filteredWords.length - 1) : 0;
  const activeCard = filteredWords[safeCardIdx];

  useEffect(() => {
    setFlipped(false);
  }, [safeCardIdx, mode, filter]);

  // Flashcard keyboard shortcuts
  useEffect(() => {
    if (bookTab !== 'rc990' || mode !== 'flashcard' || !activeCard) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.metaKey || e.ctrlKey || e.altKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT')) {
        return;
      }

      if (e.code === 'Space' || e.key === 'Enter') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        setCardIdx((i) => Math.min(i + 1, filteredWords.length - 1));
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        setCardIdx((i) => Math.max(i - 1, 0));
      } else if (e.key === '1') {
        e.preventDefault();
        if (masteredIds[activeCard.id]) onToggleMastered(activeCard.id);
        setCardIdx((i) => Math.min(i + 1, filteredWords.length - 1));
      } else if (e.key === '2') {
        e.preventDefault();
        if (!masteredIds[activeCard.id]) onToggleMastered(activeCard.id);
        setCardIdx((i) => Math.min(i + 1, filteredWords.length - 1));
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookTab, mode, activeCard, filteredWords.length, masteredIds, onToggleMastered]);

  const handleAddSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newWord.trim() || !newMeaning.trim()) return;
    onAddCustomWord({
      word: newWord.trim(),
      pos: newPos,
      meaning: newMeaning.trim(),
      collocation: newCollocation.trim() || '직접 추가한 기출 어휘',
    });
    setNewWord('');
    setNewMeaning('');
    setNewCollocation('');
    setShowAddForm(false);
  };

  const masteredCount = allWords.filter((w) => masteredIds[w.id]).length;
  const pct = allWords.length > 0 ? Math.round((masteredCount / allWords.length) * 100) : 0;

  return (
    <div>
      {/* Vocabulary Book Switcher */}
      <div className="voca-book-tabs">
        <button
          type="button"
          className={`voca-book-tab ${bookTab === 'hackers' ? 'active' : ''}`}
          onClick={() => setBookTab('hackers')}
        >
          <BookMarked size={16} /> 해커스 기출 보카 (Day 01~30 · 5,030단어)
        </button>
        <button
          type="button"
          className={`voca-book-tab ${bookTab === 'rc990' ? 'active' : ''}`}
          onClick={() => setBookTab('rc990')}
        >
          <Layers size={16} /> 990 RC 핵심 단어장 &amp; 내 단어 ({allWords.length})
        </button>
      </div>

      {bookTab === 'hackers' ? (
        <HackersVocaView />
      ) : (
        <>
          {/* Header Summary Card */}
      <div
        className="card"
        style={{
          padding: 22,
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 16,
        }}
      >
        <div>
          <h2 style={{ fontSize: '1.35rem', fontWeight: 800, display: 'flex', alignItems: 'center', gap: 8 }}>
            <BookMarked size={22} color="var(--primary)" /> 990 마스터 기출 단어장
          </h2>
          <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: 4 }}>
            앱 전 문항에서 추출한 핵심 비즈니스 어휘·콜로케이션 <strong>{allWords.length}개</strong> · 암기 완료{' '}
            <strong style={{ color: 'var(--emerald)' }}>
              {masteredCount}개 ({pct}%)
            </strong>
          </p>
        </div>

        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className={`btn btn-sm ${mode === 'list' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => setMode('list')}
          >
            전체 리스트
          </button>
          <button
            type="button"
            className={`btn btn-sm ${mode === 'flashcard' ? 'btn-primary' : 'btn-secondary'}`}
            onClick={() => {
              setMode('flashcard');
              setCardIdx(0);
            }}
          >
            <Layers size={14} /> 플래시카드 암기
          </button>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={() => setShowAddForm((v) => !v)}
          >
            <Plus size={14} /> 단어 직접 추가
          </button>
        </div>
      </div>

      {/* Add Custom Word Form */}
      {showAddForm && (
        <form
          onSubmit={handleAddSubmit}
          className="card"
          style={{
            padding: 20,
            marginBottom: 18,
            borderColor: 'var(--primary-border)',
            background: '#fafbff',
          }}
        >
          <div style={{ fontWeight: 800, marginBottom: 12, color: 'var(--primary)' }}>
            + 내 단어장에 모르는 단어 추가하기
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 0.7fr 1.5fr 1.5fr', gap: 10 }}>
            <input
              type="text"
              className="select-input"
              placeholder="영단어 / 숙어 (예: streamline)"
              value={newWord}
              onChange={(e) => setNewWord(e.target.value)}
              required
            />
            <select className="select-input" value={newPos} onChange={(e) => setNewPos(e.target.value)}>
              <option value="동사">동사</option>
              <option value="명사">명사</option>
              <option value="형용사">형용사</option>
              <option value="부사">부사</option>
              <option value="숙어">숙어/전치사</option>
            </select>
            <input
              type="text"
              className="select-input"
              placeholder="한글 뜻 (예: 간소화하다)"
              value={newMeaning}
              onChange={(e) => setNewMeaning(e.target.value)}
              required
            />
            <input
              type="text"
              className="select-input"
              placeholder="예문/짝꿍 표현 (선택)"
              value={newCollocation}
              onChange={(e) => setNewCollocation(e.target.value)}
            />
          </div>
          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8, marginTop: 12 }}>
            <button type="button" className="btn btn-secondary btn-sm" onClick={() => setShowAddForm(false)}>
              취소
            </button>
            <button type="submit" className="btn btn-primary btn-sm">
              저장하기
            </button>
          </div>
        </form>
      )}

      {/* Search & Filter Controls */}
      <div
        className="card"
        style={{
          padding: '12px 16px',
          marginBottom: 18,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap', flex: 1 }}>
          <div style={{ position: 'relative', minWidth: 220, flex: '1 1 220px', maxWidth: 320 }}>
            <Search
              size={15}
              style={{ position: 'absolute', left: 11, top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }}
            />
            <input
              type="text"
              className="select-input"
              style={{ width: '100%', paddingLeft: 34 }}
              placeholder="영단어·뜻·표현 검색..."
              value={search}
              onChange={(e) => {
                setSearch(e.target.value);
                setCardIdx(0);
              }}
            />
          </div>

          <select
            className="select-input"
            value={filter}
            onChange={(e) => {
              setFilter(e.target.value as typeof filter);
              setCardIdx(0);
            }}
          >
            <option value="all">전체 ({allWords.length})</option>
            <option value="unmastered">미암기만 ({allWords.length - masteredCount})</option>
            <option value="mastered">암기 완료 ({masteredCount})</option>
            <option value="starred">⭐ 중요 별표 ({allWords.filter((w) => starredIds[w.id]).length})</option>
            <option value="custom">내 추가 단어 ({customWords.length})</option>
            <option value="Part 5">Part 5 기출 어휘</option>
            <option value="Part 6">Part 6 기출 어휘</option>
            <option value="Part 7">Part 7 패러프레이징 어휘</option>
          </select>
        </div>

        {mode === 'list' && (
          <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`btn btn-sm ${hideMeaning ? 'btn-soft' : 'btn-secondary'}`}
              onClick={() => {
                setHideMeaning((v) => !v);
                setRevealedIds({});
              }}
            >
              {hideMeaning ? <Eye size={14} /> : <EyeOff size={14} />} 뜻 가리기
            </button>
            <button
              type="button"
              className={`btn btn-sm ${hideWord ? 'btn-soft' : 'btn-secondary'}`}
              onClick={() => {
                setHideWord((v) => !v);
                setRevealedIds({});
              }}
            >
              {hideWord ? <Eye size={14} /> : <EyeOff size={14} />} 영단어 가리기
            </button>
          </div>
        )}
      </div>

      {/* Empty state */}
      {filteredWords.length === 0 ? (
        <div className="card" style={{ padding: 40, textAlign: 'center', color: 'var(--text-secondary)' }}>
          조건에 해당하는 단어가 없습니다.
        </div>
      ) : mode === 'list' ? (
        /* LIST MODE */
        <div className="grid-2">
          {filteredWords.map((item) => {
            const isMastered = Boolean(masteredIds[item.id]);
            const isStarred = Boolean(starredIds[item.id]);
            const isRevealed = Boolean(revealedIds[item.id]);

            return (
              <div
                key={item.id}
                className="card"
                style={{
                  padding: 18,
                  opacity: isMastered ? 0.78 : 1,
                  borderColor: isMastered ? 'var(--emerald-border)' : 'var(--border)',
                  background: isMastered ? '#f7fdf9' : 'var(--surface)',
                }}
              >
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 8 }}>
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 6, flexWrap: 'wrap', marginBottom: 6 }}>
                      <span className="badge badge-indigo">{item.part}</span>
                      <span className="badge badge-slate">{item.pos}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRevealedIds((prev) => ({ ...prev, [item.id]: !prev[item.id] }))}
                      style={{
                        background: 'none',
                        border: 'none',
                        textAlign: 'left',
                        padding: 0,
                      }}
                    >
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--text)' }}>
                        {hideWord && !isRevealed ? '•••••••• (클릭해서 확인)' : item.word}
                      </div>
                      <div style={{ fontSize: '0.96rem', fontWeight: 600, color: 'var(--primary)', marginTop: 3 }}>
                        {hideMeaning && !isRevealed ? '•••••• (클릭해서 뜻 보기)' : item.meaning}
                      </div>
                    </button>
                  </div>

                  <div style={{ display: 'flex', gap: 4 }}>
                    <button
                      type="button"
                      className="btn btn-secondary btn-sm"
                      style={{ padding: 6 }}
                      onClick={() => onToggleStarred(item.id)}
                      title="중요 별표"
                    >
                      <Star
                        size={15}
                        fill={isStarred ? '#f59e0b' : 'none'}
                        color={isStarred ? '#f59e0b' : 'var(--text-muted)'}
                      />
                    </button>
                    <button
                      type="button"
                      className={`btn btn-sm ${isMastered ? 'btn-soft' : 'btn-secondary'}`}
                      style={{ padding: '6px 9px' }}
                      onClick={() => onToggleMastered(item.id)}
                      title="암기 완료 토글"
                    >
                      <CheckCircle2 size={15} color={isMastered ? 'var(--emerald)' : 'var(--text-muted)'} />
                    </button>
                    {item.isCustom && (
                      <button
                        type="button"
                        className="btn btn-secondary btn-sm"
                        style={{ padding: 6 }}
                        onClick={() => onDeleteCustomWord(item.id)}
                        title="삭제"
                      >
                        <Trash2 size={14} color="var(--rose)" />
                      </button>
                    )}
                  </div>
                </div>

                <div
                  style={{
                    marginTop: 10,
                    padding: '8px 11px',
                    borderRadius: 8,
                    background: 'var(--surface-subtle)',
                    fontSize: '0.84rem',
                    fontFamily: 'ui-monospace, Menlo, monospace',
                    color: '#334155',
                  }}
                >
                  {item.collocation}
                </div>

                {item.csatTip && (
                  <div
                    style={{
                      marginTop: 8,
                      fontSize: '0.8rem',
                      color: '#92400e',
                      background: 'var(--amber-soft)',
                      padding: '6px 10px',
                      borderRadius: 8,
                    }}
                  >
                    💡 {item.csatTip}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      ) : (
        /* FLASHCARD MODE */
        <div style={{ maxWidth: 680, margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: 12, fontSize: '0.9rem', fontWeight: 700, color: 'var(--text-secondary)' }}>
            카드 {safeCardIdx + 1} / {filteredWords.length}
          </div>

          <div
            className="card"
            onClick={() => setFlipped((v) => !v)}
            style={{
              padding: 36,
              minHeight: 280,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              cursor: 'pointer',
              background: flipped ? 'linear-gradient(180deg, #fafbff 0%, #ffffff 100%)' : 'var(--surface)',
              borderColor: flipped ? 'var(--primary-border)' : 'var(--border)',
            }}
          >
            <div style={{ display: 'flex', gap: 6, marginBottom: 16 }}>
              <span className="badge badge-indigo">{activeCard.part}</span>
              <span className="badge badge-slate">{activeCard.pos}</span>
              {masteredIds[activeCard.id] && <span className="badge badge-emerald">암기 완료</span>}
            </div>

            <div style={{ fontSize: '2rem', fontWeight: 800, color: 'var(--text)', marginBottom: 12 }}>
              {activeCard.word}
            </div>

            {!flipped ? (
              <div style={{ color: 'var(--text-muted)', fontSize: '0.9rem', display: 'flex', alignItems: 'center', gap: 6 }}>
                <RotateCw size={15} /> 클릭 또는 Space바로 뜻 확인
              </div>
            ) : (
              <div style={{ width: '100%', maxWidth: 520 }}>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 12 }}>
                  {activeCard.meaning}
                </div>
                <div
                  style={{
                    padding: '10px 14px',
                    borderRadius: 10,
                    background: 'var(--surface-subtle)',
                    fontFamily: 'ui-monospace, Menlo, monospace',
                    fontSize: '0.88rem',
                    marginBottom: 10,
                  }}
                >
                  {activeCard.collocation}
                </div>
                {activeCard.csatTip && (
                  <div className="callout-trap" style={{ textAlign: 'left', fontSize: '0.85rem' }}>
                    💡 {activeCard.csatTip}
                  </div>
                )}
              </div>
            )}
          </div>

          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 10, marginTop: 16, flexWrap: 'wrap' }}>
            <button
              type="button"
              className="btn btn-secondary"
              disabled={safeCardIdx === 0}
              onClick={() => setCardIdx((i) => i - 1)}
            >
              <ArrowLeft size={16} /> 이전
            </button>

            <div style={{ display: 'flex', gap: 8 }}>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => {
                  if (masteredIds[activeCard.id]) onToggleMastered(activeCard.id);
                  setCardIdx((i) => Math.min(i + 1, filteredWords.length - 1));
                }}
              >
                다시 볼래요 (1)
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => {
                  if (!masteredIds[activeCard.id]) onToggleMastered(activeCard.id);
                  setCardIdx((i) => Math.min(i + 1, filteredWords.length - 1));
                }}
              >
                <CheckCircle2 size={16} /> 외웠어요! (2)
              </button>
            </div>

            <button
              type="button"
              className="btn btn-secondary"
              disabled={safeCardIdx >= filteredWords.length - 1}
              onClick={() => setCardIdx((i) => i + 1)}
            >
              다음 <ArrowRight size={16} />
            </button>
          </div>

          <div className="shortcut-bar">
            <span className="shortcut-item" style={{ fontWeight: 700, color: 'var(--text-secondary)' }}>
              <Keyboard size={15} /> 플래시카드 단축키:
            </span>
            <span className="shortcut-item">
              <span className="kbd-key">Space</span> 카드 뒤집기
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
        </div>
      )}
        </>
      )}
    </div>
  );
};
