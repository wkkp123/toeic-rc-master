import { Part5Question } from '../types/toeic';
import { PART5_BATCH_2 } from './part5Batch2';
import { PART5_BATCH_3 } from './part5Batch3';
import { PART5_BATCH_4 } from './part5Batch4';
import { PART5_BATCH_5 } from './part5Batch5';
import { PART5_BATCH_6 } from './part5Batch6';
import { PART5_BATCH_7 } from './part5Batch7';
import { PART5_BATCH_8 } from './part5Batch8';
import { PART5_BATCH_9 } from './part5Batch9';
import { PART5_BATCH_10 } from './part5Batch10';
import { PART5_BATCH_11 } from './part5Batch11';
import { PART5_BATCH_12 } from './part5Batch12';
import { PART5_BATCH_13 } from './part5Batch13';

const PART5_BATCH_1: Part5Question[] = [
  {
    id: 'p5-1',
    part: 'part5',
    category: '품사 자리 3초 컷',
    difficulty: '기본',
    targetSeconds: 10,
    sentence:
      'All regional managers must submit their quarterly budget proposals _______ before the fiscal review on Friday.',
    cluePhrases: ['submit their quarterly budget proposals', 'before'],
    choices: [
      { key: 'A', text: 'prompt', explanation: '형용사/동사. 이미 완전한 절(submit + 목적어) 뒤이므로 형용사 불가.' },
      { key: 'B', text: 'promptly', explanation: '정답! 완전한 3형식 절(submit + 목적어)을 수식하는 부사 자리입니다.' },
      { key: 'C', text: 'promptness', explanation: '명사. 이미 목적어(proposals)가 있으므로 명사 추가 불가.' },
      { key: 'D', text: 'prompted', explanation: '과거분사/동사. proposals를 뒤에서 수식하기엔 전치사구/행위자 없이 어색함.', isTrap: true },
    ],
    answer: 'B',
    formulaTitle: '완전한 문장(S+V+O) + 빈칸 = 99% 부사 자리',
    threeSecRule:
      '해석 금지! [submit(타동사) + proposals(목적어)]로 문장이 이미 끝났습니다. 빈칸은 동사 submit을 꾸미는 부사(promptly) 자리 — 3초 컷.',
    csatTrapNote:
      '수능 2등급 학생은 문장 전체를 처음부터 해석하다가 15초를 낭비합니다. 보기가 같은 어근(prompt-)의 품사 변형이면 절대 해석하지 말고 빈칸 앞뒤 구조만 보세요.',
    translation: '모든 지역 관리자는 금요일 재무 검토 전에 분기별 예산안을 신속하게 제출해야 합니다.',
  },
  {
    id: 'p5-2',
    part: 'part5',
    category: '전치사 vs 접속사',
    difficulty: '기본',
    targetSeconds: 12,
    sentence:
      '_______ the unexpected delay in raw material shipments, the assembly plant met its monthly production target.',
    cluePhrases: ['the unexpected delay in raw material shipments,'],
    choices: [
      { key: 'A', text: 'Although', explanation: '접속사. 뒤에 주어+동사(절)가 와야 하므로 명사구 앞에서 탈락.', isTrap: true },
      { key: 'B', text: 'Even though', explanation: '접속사. Although와 마찬가지로 뒤에 절(S+V)이 필요합니다.' },
      { key: 'C', text: 'Despite', explanation: '정답! 양보의 전치사로 뒤에 명사구(the unexpected delay...)를 취합니다.' },
      { key: 'D', text: 'However', explanation: '접속부사. 문장과 문장을 연결하지 못하고 콤마로 명사구와 연결할 수 없습니다.' },
    ],
    answer: 'C',
    formulaTitle: '빈칸 뒤 동사 유무 체크 → 명사구면 전치사!',
    threeSecRule:
      '콤마 앞까지 동사가 있나요? 없습니다(delay는 여기서 명사). 동사 없는 명사구 앞에는 무조건 전치사(Despite).',
    csatTrapNote:
      '수능에서는 해석으로 풀어도 티가 안 나지만, 토익은 Despite vs Although를 매 시험 2문제 이상 냅니다. delay, increase, change처럼 동사/명사 겸용 단어가 관사(the) 뒤에 나오면 명사입니다!',
    translation: '원자재 선적의 예상치 못한 지연에도 불구하고, 조립 공장은 월간 생산 목표를 달성했습니다.',
  },
  {
    id: 'p5-3',
    part: 'part5',
    category: '명사 앞 복합명사 vs 형용사',
    difficulty: '중급',
    targetSeconds: 15,
    sentence:
      'The human resources department is seeking an _______ candidate with at least five years of experience in corporate law.',
    cluePhrases: ['an', 'candidate'],
    choices: [
      { key: 'A', text: 'experience', explanation: '명사/동사. candidate를 수식할 수 없음.' },
      { key: 'B', text: 'experienced', explanation: '정답! "경험이 풍부한"이라는 뜻의 과거분사형 형용사로 사람을 수식합니다.' },
      { key: 'C', text: 'experiencing', explanation: '현재분사. "경험하고 있는 지원자"는 어색함.', isTrap: true },
      { key: 'D', text: 'experiential', explanation: '"체험적인"이라는 뜻으로 사물(learning, marketing)과 어울리며 사람 수식 불가.', isTrap: true },
    ],
    answer: 'B',
    formulaTitle: '토익 단골 분사형 형용사: experienced / qualified / dedicated',
    threeSecRule:
      '관사(an) + 빈칸 + 명사(candidate) → 형용사 자리. "경력 있는 지원자"는 토익 공식 짝꿍 표현인 experienced candidate.',
    csatTrapNote:
      '수능 어휘 감각으로 experiential을 보고 "오, 형용사 어미 -ial이네!" 하고 고르는 함정입니다. 토익은 사람 수식 형용사(experienced, qualified, skilled)를 정확히 구분합니다.',
    translation: '인사부는 기업법 분야에서 최소 5년 이상의 경력을 갖춘 숙련된 지원자를 찾고 있습니다.',
  },
  {
    id: 'p5-4',
    part: 'part5',
    category: '비즈니스 콜로케이션 어휘',
    difficulty: '중급',
    targetSeconds: 18,
    sentence:
      'Customers who wish to receive a full refund must _______ the original receipt along with the unused merchandise.',
    cluePhrases: ['must', 'the original receipt'],
    choices: [
      { key: 'A', text: 'present', explanation: '정답! 토익에서 present는 "선물하다"가 아니라 "(서류·영수증·신분증을) 제시하다"로 압도적 출제.' },
      { key: 'B', text: 'attend', explanation: '참석하다. 목적어로 행사/회의(meeting, conference)가 와야 함.' },
      { key: 'C', text: 'inform', explanation: '알리다. 4형식/inform A of B 구조로 사람이 목적어로 와야 함.', isTrap: true },
      { key: 'D', text: 'comply', explanation: '자동사. comply with + 규정 형태로만 쓰이며 바로 목적어를 못 받음.' },
    ],
    answer: 'A',
    formulaTitle: 'present + 영수증/신분증/티켓 = 제시하다',
    threeSecRule:
      '조동사 must 뒤 타동사 자리 + 목적어가 the original receipt. 영수증을 "제시하다" = present a receipt.',
    csatTrapNote:
      '수능 2등급 학생들은 present를 "현재의 / 선물 / 발표하다"로만 기억하는 경우가 많습니다. 토익에서는 present a receipt / ticket / ID = 제시하다가 필수 암기 콜로케이션입니다.',
    translation: '전액 환불을 원하는 고객은 미사용 상품과 함께 원본 영수증을 제시해야 합니다.',
  },
  {
    id: 'p5-5',
    part: 'part5',
    category: '동사 시제·태 3초 컷',
    difficulty: '중급',
    targetSeconds: 15,
    sentence:
      'By the time the new logistics center opens next month, over 200 local workers _______ for various warehouse positions.',
    cluePhrases: ['By the time', 'opens next month', 'for various warehouse positions'],
    choices: [
      { key: 'A', text: 'have hired', explanation: '현재완료 능동. 뒤에 목적어 없고 시점도 미래(next month)라 탈락.' },
      { key: 'B', text: 'will have been hired', explanation: '정답! [By the time + 현재시제(미래대용)] → 주절 미래완료(will have p.p.) + 목적어 없으므로 수동태!' },
      { key: 'C', text: 'were hiring', explanation: '과거진행 능동. 시제와 태 모두 불일치.' },
      { key: 'D', text: 'will be hiring', explanation: '미래진행 능동. workers가 고용하는 게 아니라 고용되는 것(뒤에 목적어 없음).', isTrap: true },
    ],
    answer: 'B',
    formulaTitle: 'By the time + 현재시제(미래 의미), S + will have (been) p.p.',
    threeSecRule:
      '1단계 시제: By the time + next month → 미래완료(will have p.p.). 2단계 태: 빈칸 뒤에 명사 목적어 없이 전치사(for) → 수동태(been hired).',
    csatTrapNote:
      '수능에서는 미래완료 수동태(will have been p.p.)가 길고 어색해 보여서 피하는 경향이 있지만, 토익 Part 5에서는 By the time과 짝을 이루어 90% 이상 정답이 됩니다.',
    translation: '다음 달 새 물류 센터가 문을 열 때쯤이면, 200명 이상의 지역 근로자들이 다양한 창고 직무에 채용되어 있을 것입니다.',
  },
  {
    id: 'p5-6',
    part: 'part5',
    category: '자동사 vs 타동사 함정',
    difficulty: '990 킬러',
    targetSeconds: 18,
    sentence:
      'The board of directors will carefully _______ all proposals submitted by the architectural firms before making a final decision.',
    cluePhrases: ['will carefully', 'all proposals'],
    choices: [
      { key: 'A', text: 'look', explanation: '자동사. look at / look into처럼 전치사 없이는 목적어(all proposals)를 바로 못 받음.' },
      { key: 'B', text: 'account', explanation: '자동사. account for(~을 설명하다/차지하다)로만 쓰임.' },
      { key: 'C', text: 'review', explanation: '정답! 타동사로 전치사 없이 바로 목적어(all proposals)를 취합니다.' },
      { key: 'D', text: 'focus', explanation: '자동사. focus on 형태로 전치사 on이 반드시 필요.', isTrap: true },
    ],
    answer: 'C',
    formulaTitle: '빈칸 바로 뒤 명사 목적어 → 타동사만 생존!',
    threeSecRule:
      '빈칸 뒤에 전치사 없이 바로 명사(all proposals)가 왔습니다. look, account, focus는 전부 자동사라 전치사 없이 탈락 → review만 정답.',
    csatTrapNote:
      '해석으로만 풀면 "모든 제안서에 집중하다(focus)"도 그럴듯해 보입니다. 토익 900+로 가려면 빈칸 뒤 전치사 유무로 자동사(focus, look, comply, specialize, participate)를 1초 만에 소거해야 합니다.',
    translation: '이사회는 최종 결정을 내리기 전에 건축 회사들이 제출한 모든 제안서를 신중하게 검토할 것입니다.',
  },
  {
    id: 'p5-7',
    part: 'part5',
    category: '접속부사 vs 접속사 함정',
    difficulty: '990 킬러',
    targetSeconds: 18,
    sentence:
      'The software update was designed to improve battery life; _______, several users reported faster power drain after installing it.',
    cluePhrases: [';', ', several users reported'],
    choices: [
      { key: 'A', text: 'but', explanation: '등위접속사. 세미콜론(;) 뒤에서 콤마(,)와 함께 단독 부사처럼 쓰이지 않음.', isTrap: true },
      { key: 'B', text: 'although', explanation: '종속접속사. 뒤에 바로 콤마(,)를 찍고 절이 올 수 없음.' },
      { key: 'C', text: 'nevertheless', explanation: '정답! [세미콜론(;) + 접속부사 + 콤마(,)]는 토익 역접 접속부사 공식 자리입니다.' },
      { key: 'D', text: 'despite', explanation: '전치사. 뒤에 명사구가 와야 함.' },
    ],
    answer: 'C',
    formulaTitle: '세미콜론(;) + 빈칸 + 콤마(,) = 100% 접속부사 자리',
    threeSecRule:
      '앞뒤 문장 의미가 역접(배터리 개선 의도 ↔ 더 빨리 닳음)이고 문장 부호가 [; _______ ,] → 역접 접속부사 nevertheless / however 정답.',
    csatTrapNote:
      '수능에서는 구두점(세미콜론과 콤마)을 신경 안 쓰고 뜻만 맞으면 but을 고르지만, 토익에서는 `; _______ ,` 자리에 접속사(but, although)를 넣으면 무조건 오답입니다.',
    translation: '그 소프트웨어 업데이트는 배터리 수명을 개선하기 위해 설계되었지만, 그럼에도 불구하고 여러 사용자가 설치 후 더 빠른 배터리 소모를 보고했습니다.',
  },
  {
    id: 'p5-8',
    part: 'part5',
    category: '수량형용사·대명사',
    difficulty: '중급',
    targetSeconds: 15,
    sentence:
      '_______ of the applicants who attended the preliminary interview received a personalized feedback report via e-mail.',
    cluePhrases: ['of the applicants', 'received'],
    choices: [
      { key: 'A', text: 'Every', explanation: '형용사 전용! Every of the ~ 는 영어에 없는 틀린 표현(Every one of는 가능).', isTrap: true },
      { key: 'B', text: 'Each', explanation: '정답! Each는 대명사로 쓰여 [Each of the + 복수명사] 구조를 만들 수 있습니다.' },
      { key: 'C', text: 'Another', explanation: 'Another of the + 복수명사는 문맥상 "또 다른 한 명"으로 어색하며 토익에서 일반적이지 않음.' },
      { key: 'D', text: 'Little', explanation: '불가산 명사 전용. 복수 가산명사(applicants)와 결합 불가.' },
    ],
    answer: 'B',
    formulaTitle: 'Every of (X) vs Each of the 복수명사 (O)',
    threeSecRule:
      '빈칸 바로 뒤에 [of the + 복수명사]가 왔습니다. Every는 대명사 기능이 없어 of 앞에 절대 못 옴 → Each 3초 컷!',
    csatTrapNote:
      '수능 2등급도 해석상 "모든 지원자(Every)"가 자연스러워서 Every를 찍는 실수가 매우 잦습니다. [Each of / One of / Some of / Most of]는 가능, [Every of / No of]는 무조건 오답으로 못 박아 두세요.',
    translation: '1차 면접에 참석한 지원자 각자는 이메일을 통해 맞춤형 피드백 보고서를 받았습니다.',
  },
  {
    id: 'p5-9',
    part: 'part5',
    category: '목적어 취하는 분사구문',
    difficulty: '990 킬러',
    targetSeconds: 18,
    sentence:
      '_______ its commitment to sustainability, GreenLeaf Apparel has transitioned entirely to recycled packaging materials.',
    cluePhrases: ['its commitment to sustainability,', 'GreenLeaf Apparel'],
    choices: [
      { key: 'A', text: 'Demonstrate', explanation: '동사원형. 명령문이 되려면 뒤에 접속사가 있어야 하므로 탈락.' },
      { key: 'B', text: 'Demonstrated', explanation: '과거분사. 뒤에 목적어(its commitment)가 있으므로 수동 과거분사 불가.', isTrap: true },
      { key: 'C', text: 'Demonstrating', explanation: '정답! 주절 주어(GreenLeaf Apparel)가 능동적으로 보여주며, 뒤에 명사 목적어(its commitment)가 있으므로 현재분사!' },
      { key: 'D', text: 'Demonstration', explanation: '명사. 뒤에 또 다른 명사구(its commitment)를 연결할 수 없음.' },
    ],
    answer: 'C',
    formulaTitle: '문두 분사구문: 빈칸 뒤 목적어 있으면 -ing, 없으면 -ed',
    threeSecRule:
      '문장 맨 앞 빈칸 + 바로 뒤 명사 목적어(its commitment) + 콤마 + 주절 → 능동 분사구문(Demonstrating) 3초 확정.',
    csatTrapNote:
      '수능 어법에서도 나오지만 토익에서는 문장이 길어지면 주절 주어와 따지느라 시간을 씁니다. 95%는 빈칸 뒤 명사 목적어 유무만 확인해도 즉시 풀립니다.',
    translation: '지속 가능성에 대한 약속을 보여주며, 그린리프 어패럴은 전적으로 재활용 포장재로 전환했습니다.',
  },
  {
    id: 'p5-10',
    part: 'part5',
    category: '토익 필수 숙어·전치사',
    difficulty: '중급',
    targetSeconds: 15,
    sentence:
      'Requests for reimbursement must be submitted _______ 30 days of the conclusion of any business trip.',
    cluePhrases: ['must be submitted', '30 days of'],
    choices: [
      { key: 'A', text: 'within', explanation: '정답! [within + 기간] = ~이내에. 특히 within 30 days of ~는 토익 단골 표현.' },
      { key: 'B', text: 'until', explanation: '특정 시점까지 동작의 지속을 나타내며 기간(30 days)과 결합 불가.', isTrap: true },
      { key: 'C', text: 'during', explanation: '특정 기간(during the trip) 앞에는 쓰지만 숫자 기간(30 days) 앞에는 불가.' },
      { key: 'D', text: 'among', explanation: '셋 이상 사이에(장소/대상). 시간 기간과 무관.' },
    ],
    answer: 'A',
    formulaTitle: 'within + 숫자 기간 = ~이내에 (마감 기한 공식)',
    threeSecRule:
      '빈칸 뒤 [30 days(숫자 기간) + of] → 1초 만에 within 선택. until은 시점(Friday), during은 명사 기간(the meeting).',
    csatTrapNote:
      '한국어 해석("30일까지 제출해야 한다")에 이끌려 until을 고르는 함정입니다. 토익 시간 전치사 4대장(by 마감시점 / until 지속시점 / within 기간 이내 / for 숫자기간 동안)을 구분하세요.',
    translation: '비용 환급 요청은 모든 출장이 종료된 날로부터 30일 이내에 제출되어야 합니다.',
  },
];

export const PART5_QUESTIONS: Part5Question[] = [
  ...PART5_BATCH_1,
  ...PART5_BATCH_2,
  ...PART5_BATCH_3,
  ...PART5_BATCH_4,
  ...PART5_BATCH_5,
  ...PART5_BATCH_6,
  ...PART5_BATCH_7,
  ...PART5_BATCH_8,
  ...PART5_BATCH_9,
  ...PART5_BATCH_10,
  ...PART5_BATCH_11,
  ...PART5_BATCH_12,
  ...PART5_BATCH_13,
];
