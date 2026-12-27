import { Part6Passage } from '../types/toeic';
import { PART6_BATCH_2 } from './part6Batch2';
import { PART6_BATCH_3 } from './part6Batch3';
import { PART6_BATCH_4 } from './part6Batch4';
import { PART6_BATCH_5 } from './part6Batch5';
import { PART6_BATCH_6 } from './part6Batch6';
import { PART6_BATCH_7 } from './part6Batch7';
import { PART6_BATCH_8 } from './part6Batch8';

const PART6_BATCH_1: Part6Passage[] = [
  {
    id: 'p6-set-1',
    part: 'part6',
    docType: 'E-mail',
    title: '사내 IT 시스템 업그레이드 안내',
    headerMeta: [
      'To: All Staff <staff@veridianlogistics.com>',
      'From: IT Support Team <itsupport@veridianlogistics.com>',
      'Date: October 14',
      'Subject: Scheduled Server Maintenance',
    ],
    body: `Dear Colleagues,

This Saturday, October 18, the IT department will conduct a mandatory upgrade of our internal cloud servers. The maintenance window is scheduled to begin at 8:00 P.M. and conclude by 2:00 A.M. the following morning. [131] this six-hour period, employees will not be able to access shared project folders or the payroll portal.

[132]. To prevent any potential data loss, please save all active documents to your local hard drive and log out of your workstation before leaving the office on Friday afternoon.

Once the upgrade is complete, staff members can expect noticeably faster file transfers and [133] security protocols across all company devices. Should you experience any login issues on Monday morning, please submit a ticket through the help desk [134] calling our extension directly, as phone lines may be heavily congested.

Thank you for your cooperation.
Veridian IT Support Team`,
    translation: `동료 여러분께,
이번 토요일인 10월 18일에 IT 부서는 사내 클라우드 서버의 필수 업그레이드를 진행합니다. 점검 시간은 오후 8시에 시작해 다음 날 오전 2시까지 완료될 예정입니다. 이 6시간 동안 직원들은 공유 프로젝트 폴더나 급여 포털에 접속할 수 없습니다.
[132] (따라서 원격 근무자들은 그에 맞춰 일정을 조정하시기 바랍니다.) 잠재적인 데이터 손실을 방지하기 위해 금요일 오후 퇴근 전에 작업 중인 모든 문서를 로컬 하드 드라이브에 저장하고 로그아웃해 주십시오.
업그레이드가 완료되면 직원들은 모든 회사 기기에서 눈에 띄게 빨라진 파일 전송과 강화된 보안 프로토콜을 기대할 수 있습니다. 월요일 아침에 로그인 문제가 발생하면 전화 회선이 매우 혼잡할 수 있으므로 내선 번호로 직접 전화하는 대신 헬프 데스크를 통해 티켓을 접수해 주십시오.
협조해 주셔서 감사합니다.`,
    questions: [
      {
        id: 'p6-1-131',
        blankNumber: 131,
        category: '시간 전치사',
        targetSeconds: 15,
        cluePhrases: ['this six-hour period,'],
        choices: [
          { key: 'A', text: 'During', explanation: '정답! 특정 기간을 지칭하는 명사구(this six-hour period) 앞에는 During이 옵니다.' },
          { key: 'B', text: 'While', explanation: '접속사. 뒤에 주어+동사가 와야 하므로 명사구 앞에서 탈락.', isTrap: true },
          { key: 'C', text: 'For', explanation: 'For + 숫자 기간(for six hours)은 가능하지만 this ~ period처럼 특정 지칭 기간엔 During이 자연스러움.', isTrap: true },
          { key: 'D', text: 'Since', explanation: '~이래로(완료시제와 결합). 미래 시점(will not be able to)과 불일치.' },
        ],
        answer: 'A',
        formulaTitle: 'During + this/the ~ period (특정 기간 명사구)',
        threeSecRule:
          '빈칸 뒤가 동사 없는 명사구(this six-hour period) → While(접속사) 즉시 소거. 특정 기간 앞이므로 During 확정.',
        csatTrapNote:
          'Part 6의 첫 번째 문법 문제는 Part 5와 똑같습니다. 앞 문장까지 굳이 다시 읽지 말고 빈칸이 속한 문장만 보고 10초 안에 넘어가세요.',
      },
      {
        id: 'p6-1-132',
        blankNumber: 132,
        category: '문장 삽입 (Part 6 핵심)',
        isSentenceInsertion: true,
        targetSeconds: 35,
        cluePhrases: [
          'will not be able to access shared project folders',
          'To prevent any potential data loss, please save all active documents',
        ],
        choices: [
          {
            key: 'A',
            text: 'The new office furniture will also be delivered that afternoon.',
            explanation: '무관한 화제(사무실 가구). 앞뒤 문맥과 완전히 단절됨.',
          },
          {
            key: 'B',
            text: 'Remote employees should therefore plan their weekend tasks accordingly.',
            explanation: '정답! 앞 문장의 "주말 6시간 접속 불가" 결과를 therefore로 받아 주말 업무 계획 조정을 안내하고, 뒷문장의 데이터 손실 방지 조치로 자연스럽게 이어집니다.',
          },
          {
            key: 'C',
            text: 'We have already resolved the billing error from last quarter.',
            explanation: '청구 오류 해결은 서버 점검 공지와 무관함.',
          },
          {
            key: 'D',
            text: 'However, the server upgrade was canceled earlier this week.',
            explanation: '뒷문장에서 업그레이드 대비 데이터 저장을 지시하므로 취소되었다는 내용은 모순.',
            isTrap: true,
          },
        ],
        answer: 'B',
        formulaTitle: '문장 삽입 = 앞 문장 원인 + 연결어(therefore) + 뒷문장 흐름',
        threeSecRule:
          '앞 문장: 토요일 밤 접속 불가 → therefore(그러므로) 주말 원격 근무 일정 조정(B) → 뒷문장: 데이터 손실 방지 저장 안내. 연결어 therefore가 핵심 단서!',
        csatTrapNote:
          '수능 문장 삽입보다 훨씬 쉽습니다! 토익 Part 6 문장 삽입은 4개 보기 중 2개는 아예 엉뚱한 주제(A, C)이고 1개는 내용 모순(D)인 경우가 대부분입니다. 앞뒤 딱 한 문장씩만 연결하세요.',
      },
      {
        id: 'p6-1-133',
        blankNumber: 133,
        category: '문맥 분사형 형용사',
        targetSeconds: 18,
        cluePhrases: ['faster file transfers and', 'security protocols'],
        choices: [
          { key: 'A', text: 'enhance', explanation: '동사원형. 명사(security protocols)를 수식하는 형용사 자리.' },
          { key: 'B', text: 'enhanced', explanation: '정답! "강화된(향상된) 보안 프로토콜" — 업그레이드 결과로 긍정적 수동 분사형 형용사.' },
          { key: 'C', text: 'enhancing', explanation: '보안 프로토콜이 무언가를 강화하는 주체가 아니라 업그레이드로 강화된 대상.', isTrap: true },
          { key: 'D', text: 'enhancement', explanation: '명사. security protocols 앞에서 복합명사로 어색함.' },
        ],
        answer: 'B',
        formulaTitle: '등위접속사 and 병렬: faster(형) + 명사 and enhanced(형) + 명사',
        threeSecRule:
          'faster file transfers와 병렬 구조! security protocols 앞에서 "향상된/강화된"을 뜻하는 토익 최빈출 과거분사 enhanced.',
        csatTrapNote:
          'enhanced, updated, revised, expanded 같은 과거분사는 토익에서 하나의 형용사 단어처럼 쓰입니다.',
      },
      {
        id: 'p6-1-134',
        blankNumber: 134,
        category: '문맥 전치사/구전치사',
        targetSeconds: 20,
        cluePhrases: ['submit a ticket through the help desk', 'calling our extension directly'],
        choices: [
          { key: 'A', text: 'instead of', explanation: '정답! "~하는 대신에". 뒤의 이유(전화 회선 혼잡)와 완벽히 호응하며 동명사(calling)를 목적어로 받음.' },
          { key: 'B', text: 'in addition to', explanation: '전화가 혼잡하므로 전화에 더해 티켓을 내라는 뜻은 논리 모순.', isTrap: true },
          { key: 'C', text: 'regardless of', explanation: '~와 상관없이. 문맥 부적합.' },
          { key: 'D', text: 'prior to', explanation: '~이전에. 전화하기 전에 티켓을 내라는 뜻이 되어 전화 혼잡 이유와 어긋남.' },
        ],
        answer: 'A',
        formulaTitle: '인과 단서(as phone lines may be congested) → 대안 제시(instead of)',
        threeSecRule:
          '뒤에 calling(동명사)이 오고, 이유절에 "전화 회선이 혼잡할 수 있으니"라고 했으므로 "전화하는 대신에(instead of)" 티켓 제출.',
        csatTrapNote:
          'Part 6 어휘/전치사 문제는 빈칸 앞만 보지 말고 같은 문장의 이유절(as/because/since)까지 시선을 끝까지 밀어줘야 함정을 피합니다.',
      },
    ],
  },
  {
    id: 'p6-set-2',
    part: 'part6',
    docType: 'Notice',
    title: '도서관 리노베이션 및 임시 이전 공지',
    headerMeta: ['PUBLIC NOTICE — MAPLEWOOD CITY LIBRARY', 'Effective Date: November 1'],
    body: `The Maplewood City Library is pleased to announce that the second-floor reading room will undergo a comprehensive renovation beginning November 1. The project includes installing ergonomic seating, expanding the quiet study area, and upgrading the lighting system.

While construction is underway, the second floor will remain closed to the public. [135], all books and periodicals normally housed on that level have been temporarily relocated to the community annex next door. Patrons with valid library cards may continue to borrow these materials without interruption.

[136]. Work crews have been instructed to limit noisy operations to early morning hours before the library opens at 9:00 A.M.

We anticipate that the newly renovated space will [137] in mid-January. Updates regarding the construction schedule will be posted [138] on our official website.`,
    translation: `메이플우드 시립 도서관은 11월 1일부터 2층 열람실의 전면 리노베이션을 진행하게 되어 기쁘게 생각합니다. 이 프로젝트에는 인체공학적 좌석 설치, 정숙 학습 공간 확장, 조명 시스템 업그레이드가 포함됩니다.
공사가 진행되는 동안 2층은 일반에 폐쇄됩니다. [135] (그럼에도 불구하고 / 한편 -> 실제로는 Meanwhile/However 중 문맥 확인: 앞은 폐쇄, 뒤는 옆 별관에 임시 이전해 계속 대출 가능 → Meanwhile 또는 However).
[136] (방문객의 불편을 최소화하기 위해 모든 노력이 기울여지고 있습니다.) 작업반은 도서관이 오전 9시에 개관하기 전 이른 아침 시간으로 소음 작업을 제한하도록 지시받았습니다.
새롭게 단장된 공간은 1월 중순에 재개관할 것으로 예상됩니다. 공사 일정에 관한 최신 소식은 공식 웹사이트에 정기적으로 게시될 예정입니다.`,
    questions: [
      {
        id: 'p6-2-135',
        blankNumber: 135,
        category: '접속부사 문맥 파악',
        targetSeconds: 20,
        cluePhrases: ['will remain closed to the public.', 'have been temporarily relocated to the community annex'],
        choices: [
          { key: 'A', text: 'However', explanation: '정답! 앞 문장(2층 폐쇄 — 부정적)과 뒷문장(별관으로 임시 이전해 이용 가능 — 대안/전환)을 자연스럽게 대조·전환합니다.' },
          { key: 'B', text: 'Otherwise', explanation: '"그렇지 않으면"이라는 조건 결과 부사로 앞 문장과 논리 불일치.' },
          { key: 'C', text: 'Similarly', explanation: '앞뒤 내용이 유사한 병렬이 아니라 폐쇄 vs 대안 이전의 전환입니다.', isTrap: true },
          { key: 'D', text: 'Consequently', explanation: '2층이 폐쇄된 결과로 별관에 이전했다는 인과보다, 폐쇄되지만(However) 자료는 별관에 옮겨져 계속 이용할 수 있다는 전환이 문맥상 가장 정확함.' },
        ],
        answer: 'A',
        formulaTitle: '불편/폐쇄 안내 → However(하지만) + 대안/계속 이용 안내',
        threeSecRule:
          '토익 공지문 단골 흐름: [~가 폐쇄됩니다. However, ~에서 계속 이용 가능합니다.] 콤마 앞 단독 접속부사 자리.',
        csatTrapNote:
          '토익 공지문에서 폐쇄/중단 문장 바로 뒤에 오는 빈칸 + 콤마는 80% 이상 However로 대안(별관, 온라인 이용 등)을 제시합니다.',
      },
      {
        id: 'p6-2-136',
        blankNumber: 136,
        category: '문장 삽입 (지시어·흐름)',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['Work crews have been instructed to limit noisy operations to early morning hours'],
        choices: [
          {
            key: 'A',
            text: 'Every effort is being made to minimize disruption to our visitors.',
            explanation: '정답! "방문객 불편(disruption)을 최소화하기 위해 노력 중" → 바로 뒷문장에서 그 구체적 예시(소음 작업을 개관 전 이른 아침으로 제한)가 이어집니다.',
          },
          {
            key: 'B',
            text: 'Late fees for overdue books have recently increased by ten percent.',
            explanation: '연체료 인상은 공사 소음 통제와 무관.',
          },
          {
            key: 'C',
            text: 'The library was originally founded more than eighty years ago.',
            explanation: '도서관 설립 역사는 소음 공지 문맥과 무관.',
          },
          {
            key: 'D',
            text: 'Visitors are asked to bring their own desk lamps during the winter.',
            explanation: '뒷문장의 작업반 소음 제한과 논리 연결 없음.',
            isTrap: true,
          },
        ],
        answer: 'A',
        formulaTitle: '문단 첫 문장 삽입 = 뒷문장 구체적 사례를 포괄하는 주제문',
        threeSecRule:
          '빈칸이 문단의 첫 문장입니다! 뒷문장이 "소음 작업을 개관 전으로 제한"하는 구체 조치이므로, 이를 포괄하는 "불편 최소화(minimize disruption)"가 정답.',
        csatTrapNote:
          '문단 맨 앞 빈칸은 앞 문단이 아니라 **바로 뒤 문장**과의 연결고리가 90%의 단서를 쥐고 있습니다.',
      },
      {
        id: 'p6-2-137',
        blankNumber: 137,
        category: '문맥 동사 어휘',
        targetSeconds: 15,
        cluePhrases: ['the newly renovated space will', 'in mid-January'],
        choices: [
          { key: 'A', text: 'reopen', explanation: '정답! 리노베이션으로 폐쇄되었던 공간이 1월 중순에 "재개관하다(reopen)".' },
          { key: 'B', text: 'expire', explanation: '만료되다. 계약서/회원권/쿠폰이 주어일 때 사용.' },
          { key: 'C', text: 'depart', explanation: '출발하다. 항공편/기차/직원이 주어.' },
          { key: 'D', text: 'resign', explanation: '사임하다. 사람이 주어.' },
        ],
        answer: 'A',
        formulaTitle: '주어(renovated space) + 시점(in mid-January) → 자동사 reopen',
        threeSecRule:
          '주어가 "새로 리노베이션된 공간"이고 뒤에 목적어 없이 시점(in mid-January) → 재개관하다(reopen).',
        csatTrapNote:
          '어휘 문제는 주어와 동사의 짝꿍(주어-동사 호응)만 봐도 3초 만에 풀립니다. space가 expire/depart/resign할 수는 없죠!',
      },
      {
        id: 'p6-2-138',
        blankNumber: 138,
        category: '빈출 부사 어휘',
        targetSeconds: 15,
        cluePhrases: ['Updates regarding the construction schedule will be posted', 'on our official website'],
        choices: [
          { key: 'A', text: 'regularly', explanation: '정답! "정기적으로 게시될 것이다(be posted regularly)" — 토익 공지문 최빈출 조합.' },
          { key: 'B', text: 'narrowly', explanation: '간신히/좁게. 문맥 부적합.' },
          { key: 'C', text: 'tightly', explanation: '단단히/빡빡하게. 일정이 빡빡하다는 뜻으로 posted 수식 불가.', isTrap: true },
          { key: 'D', text: 'mutually', explanation: '상호 간에. mutually beneficial처럼 상호 관계에 사용.' },
        ],
        answer: 'A',
        formulaTitle: 'post / update / inspect + regularly (정기적으로)',
        threeSecRule:
          '수동태 동사(will be posted)를 꾸미는 부사 자리. 웹사이트에 공지 업데이트는 "정기적으로(regularly)".',
        csatTrapNote:
          'schedule이라는 단어를 보고 tightly(빡빡한 일정)에 낚이지 마세요! 빈칸이 수식하는 대상은 schedule이 아니라 동사 posted입니다.',
      },
    ],
  },
];

export const PART6_PASSAGES: Part6Passage[] = [
  ...PART6_BATCH_1,
  ...PART6_BATCH_2,
  ...PART6_BATCH_3,
  ...PART6_BATCH_4,
  ...PART6_BATCH_5,
  ...PART6_BATCH_6,
  ...PART6_BATCH_7,
  ...PART6_BATCH_8,
];
