import React from 'react';
import {
  ArrowRight,
  BookMarked,
  BookOpen,
  Clock,
  Flame,
  GraduationCap,
  Sparkles,
  Target,
  Trophy,
  Zap,
} from 'lucide-react';
import { MasteryProgress, PartType } from '../types/toeic';
import { PART5_QUESTIONS } from '../data/part5Data';
import { PART6_PASSAGES } from '../data/part6Data';
import { PART7_SETS } from '../data/part7Data';
import { MOCK_TEST_SETS } from '../data/mockTestData';
import { CORE_VOCAB_LIST } from '../data/vocabData';

interface DashboardProps {
  progress: MasteryProgress;
  onSelectPart: (part: PartType) => void;
  onStartMock: () => void;
  onOpenFormulas: () => void;
  onOpenVocab: () => void;
}

export const Dashboard: React.FC<DashboardProps> = ({
  progress,
  onSelectPart,
  onStartMock,
  onOpenFormulas,
  onOpenVocab,
}) => {
  const p5Ids = PART5_QUESTIONS.map((q) => q.id);
  const p6Ids = PART6_PASSAGES.flatMap((p) => p.questions.map((q) => q.id));
  const p7Ids = PART7_SETS.flatMap((s) => s.questions.map((q) => q.id));
  const allIds = [...p5Ids, ...p6Ids, ...p7Ids];

  const calcStats = (ids: string[]) => {
    const solvedItems = ids.map((id) => progress.solved[id]).filter(Boolean);
    const correctCount = solvedItems.filter((s) => s.correct).length;
    const avgSec =
      solvedItems.length > 0
        ? Math.round(
            solvedItems.reduce((acc, s) => acc + s.seconds, 0) / solvedItems.length
          )
        : 0;
    return {
      total: ids.length,
      solved: solvedItems.length,
      correct: correctCount,
      accuracy:
        solvedItems.length > 0
          ? Math.round((correctCount / solvedItems.length) * 100)
          : 0,
      avgSec,
    };
  };

  const overall = calcStats(allIds);
  const s5 = calcStats(p5Ids);
  const s6 = calcStats(p6Ids);
  const s7 = calcStats(p7Ids);

  const partCards = [
    {
      part: 'part5' as PartType,
      title: 'Part 5 · 단문 공란',
      goal: '목표 10분 (문제당 20초 컷)',
      desc: '해석 금지! 품사 자리 3초 공식, 전치사 vs 접속사, 자동사 소거법으로 시간을 벌어옵니다.',
      tip: '수능 2등급 최우선 교정 포인트: 문장 전체 해석 습관 버리기',
      stats: s5,
      badgeClass: 'badge-indigo',
    },
    {
      part: 'part6' as PartType,
      title: 'Part 6 · 장문 공란',
      goal: '목표 8분 (문장 삽입 핵심)',
      desc: '문법 빈칸은 Part 5처럼 10초 컷, 문장 삽입은 지시어·연결어로 앞뒤 1문장만 연결합니다.',
      tip: '4개 보기 중 2개는 엉뚱한 화제 → 빠른 소거 훈련',
      stats: s6,
      badgeClass: 'badge-amber',
    },
    {
      part: 'part7' as PartType,
      title: 'Part 7 · 단일·이중·삼중 독해',
      goal: '목표 55분 (스캐닝·3중 연계)',
      desc: '정독 금지! 질문 앵커 스캐닝 → 동의어 치환 매칭 + 이중·삼중 지문 날짜·금액 연계 & 전체 한글 해석.',
      tip: '본문 단어 그대로 나온 보기는 함정! 치환 표현을 찾으세요',
      stats: s7,
      badgeClass: 'badge-emerald',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="hero">
        <div>
          <div className="hero-pill">
            <Trophy size={14} /> 990점 마스터 코칭 · 수능 영어 2등급 맞춤 커리큘럼
          </div>
          <h1>
            수능식 정독을 버리고,
            <br />
            토익 RC 3초 공식으로 전환하세요.
          </h1>
          <p>
            수능 2등급의 탄탄한 기본기면 충분합니다. Part 5~7의 반복되는 출제
            공식, 단서·패러프레이징 하이라이트, 그리고 실전 통합 모의고사로 RC
            만점 감각을 완성합니다.
          </p>
          <div className="hero-actions">
            <button
              type="button"
              className="btn"
              style={{ background: '#ffffff', color: '#312e81' }}
              onClick={() => onSelectPart('part5')}
            >
              <Zap size={17} /> Part 5 3초 컷 시작하기
            </button>
            <button
              type="button"
              className="btn"
              style={{
                background: 'rgba(255,255,255,0.16)',
                color: '#ffffff',
                borderColor: 'rgba(255,255,255,0.28)',
              }}
              onClick={onStartMock}
            >
              <Flame size={17} /> 실전 RC 모의고사 응시
            </button>
          </div>
        </div>

        <div className="hero-stats">
          <div className="hero-stat-box">
            <div className="hero-stat-label">마스터 드릴 진행도</div>
            <div className="hero-stat-value">
              {overall.solved} / {overall.total}
            </div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-label">현재 드릴 정답률</div>
            <div className="hero-stat-value">
              {overall.solved > 0 ? `${overall.accuracy}%` : '-'}
            </div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-label">평균 풀이 속도</div>
            <div className="hero-stat-value">
              {overall.solved > 0 ? `${overall.avgSec}초` : '-'}
            </div>
          </div>
          <div className="hero-stat-box">
            <div className="hero-stat-label">목표 RC 페이스</div>
            <div className="hero-stat-value">75분 100Q</div>
          </div>
        </div>
      </section>

      {/* Part-by-Part Mastery Cards */}
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: 14,
          flexWrap: 'wrap',
          gap: 10,
        }}
      >
        <h2 style={{ fontSize: '1.22rem', fontWeight: 800 }}>
          파트별 마스터 훈련
        </h2>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <button
            type="button"
            className="btn btn-soft btn-sm"
            onClick={onOpenVocab}
          >
            <BookMarked size={15} /> 단어장 (해커스 5,030 + RC 핵심 {CORE_VOCAB_LIST.length})
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={onOpenFormulas}
          >
            <BookOpen size={15} /> 3초 공식집
          </button>
        </div>
      </div>

      <section className="grid-3" style={{ marginBottom: 24 }}>
        {partCards.map((item) => {
          const pct = Math.round((item.stats.solved / item.stats.total) * 100);
          return (
            <div key={item.part} className="card part-card">
              <div className="part-header">
                <div>
                  <span className={`badge ${item.badgeClass}`} style={{ marginBottom: 8 }}>
                    <Clock size={12} /> {item.goal}
                  </span>
                  <h3 style={{ fontSize: '1.1rem', fontWeight: 800 }}>
                    {item.title}
                  </h3>
                </div>
                <span className="badge badge-slate">
                  {item.stats.solved}/{item.stats.total}문항
                </span>
              </div>

              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                {item.desc}
              </p>

              <div
                style={{
                  background: 'var(--amber-soft)',
                  border: '1px solid var(--amber-border)',
                  borderRadius: 10,
                  padding: '9px 12px',
                  fontSize: '0.82rem',
                  color: '#92400e',
                  fontWeight: 600,
                }}
              >
                💡 {item.tip}
              </div>

              <div style={{ marginTop: 'auto' }}>
                <div
                  style={{
                    display: 'flex',
                    justifyContent: 'space-between',
                    fontSize: '0.8rem',
                    color: 'var(--text-muted)',
                    marginBottom: 6,
                  }}
                >
                  <span>진행률 {pct}%</span>
                  <span>
                    정답률{' '}
                    {item.stats.solved > 0 ? `${item.stats.accuracy}%` : '-'}
                  </span>
                </div>
                <div className="progress-track" style={{ marginBottom: 14 }}>
                  <div className="progress-fill" style={{ width: `${pct}%` }} />
                </div>
                <button
                  type="button"
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                  onClick={() => onSelectPart(item.part)}
                >
                  훈련 들어가기 <ArrowRight size={16} />
                </button>
              </div>
            </div>
          );
        })}
      </section>

      {/* Mock Test Promo Banner */}
      <section
        className="card"
        style={{
          padding: 24,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: 18,
          background:
            'linear-gradient(135deg, #ffffff 0%, #eef2ff 100%)',
          borderColor: 'var(--primary-border)',
        }}
      >
        <div style={{ maxWidth: 680 }}>
          <div style={{ display: 'flex', gap: 8, marginBottom: 8, flexWrap: 'wrap' }}>
            <span className="badge badge-indigo">
              <Target size={12} /> Part 5 → 6 → 7 통합 세트
            </span>
            <span className="badge badge-emerald">
              <Sparkles size={12} /> 495점 환산 리포트 & 오답 하이라이트 리뷰
            </span>
          </div>
          <h3 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: 6 }}>
            실전 RC 모의고사 모드 ({MOCK_TEST_SETS.length}개 회차 · 총 {MOCK_TEST_SETS.length * 17}문항)
          </h3>
          <p style={{ fontSize: '0.92rem', color: 'var(--text-secondary)' }}>
            파트별 드릴({allIds.length}문항)과 겹치지 않는 전용 실전 모의고사 {MOCK_TEST_SETS.length}회분으로 구성했습니다.
            숫자키(1~4)와 Space바로 초고속 풀이하고, 회차별 495점 환산 최고 기록과 990 마스터 오답 리뷰를 확인하세요.
          </p>
        </div>

        <button
          type="button"
          className="btn btn-primary"
          style={{ padding: '13px 22px', fontSize: '0.98rem' }}
          onClick={onStartMock}
        >
          <GraduationCap size={19} /> 모의고사 시작하기
        </button>
      </section>
    </div>
  );
};
