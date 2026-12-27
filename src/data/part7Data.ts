import { Part7PassageSet } from '../types/toeic';
import { PART7_BATCH_2 } from './part7Batch2';
import { PART7_BATCH_3 } from './part7Batch3';
import { PART7_TRIPLE_SETS } from './part7Triple';
import { PART7_TRIPLE_SETS_2 } from './part7Triple2';
import { PART7_TRIPLE_SETS_3 } from './part7Triple3';
import { PART7_TRIPLE_SETS_4 } from './part7Triple4';
import { PART7_TRIPLE_SETS_5 } from './part7Triple5';

const PART7_BATCH_1: Part7PassageSet[] = [
  {
    id: 'p7-single-1',
    part: 'part7',
    setType: '단일 지문',
    topic: '기업 사내 웰니스 프로그램 개편 공지',
    docs: [
      {
        label: '단일 지문: Memo',
        docType: 'Internal Memorandum',
        title: 'Expanded Employee Wellness Benefits',
        headerMeta: [
          'TO: All Full-Time Personnel at Harborview Media',
          'FROM: Elena Vance, Director of Human Resources',
          'DATE: March 4',
          'SUBJECT: Enhancements to the Annual Wellness Stipend',
        ],
        paragraphs: [
          'Following the positive feedback from our annual employee engagement survey, Harborview Media is expanding its wellness program starting April 1. Previously, the company reimbursed up to $300 per calendar year exclusively for local gym memberships. Under the revised policy, full-time staff may now claim up to $500 annually across a broader range of health-related expenses.',
          'Eligible expenses now include fitness studio classes, ergonomic home-office equipment, nutrition consultations, and wearable activity trackers. Please note that smartwatches purchased strictly for general communication purposes remain excluded unless they feature certified health-monitoring capabilities. In addition, expenses incurred by family members are not covered under this stipend.',
          'To request reimbursement, employees must upload itemized digital receipts through the HR Connect portal within 45 days of purchase. Paper receipts submitted to the human resources desk will no longer be processed. Approved reimbursements will appear on the employee’s next scheduled paycheck rather than being issued as separate checks.',
          'We will host a brief 20-minute Q&A webinar on March 18 at 11:00 A.M. to walk through the updated portal interface. Registration is optional, and a recorded video will be archived on the company intranet for anyone unable to attend live.',
        ],
      },
    ],
    questions: [
      {
        id: 'p7-s1-q1',
        number: 147,
        category: '주제·목적 파악',
        targetSeconds: 45,
        prompt: 'What is the main purpose of the memorandum?',
        evidenceSnippets: [
          'Harborview Media is expanding its wellness program starting April 1.',
          'full-time staff may now claim up to $500 annually across a broader range of health-related expenses.',
        ],
        paraphrases: [
          {
            passageText: 'expanding its wellness program / revised policy',
            choiceText: 'changes to an employee benefit program',
            note: 'expanding + revised policy → changes to ~ 로 상위 개념 패러프레이징',
          },
        ],
        choices: [
          { key: 'A', text: 'To announce changes to an employee benefit program', explanation: '정답! 복지 지원금 확대 및 정책 개편을 알리는 공지문입니다.' },
          { key: 'B', text: 'To recruit volunteers for an upcoming health fair', explanation: '건강 박람회 자원봉사자 모집은 언급되지 않음.' },
          { key: 'C', text: 'To explain why gym memberships are being discontinued', explanation: '헬스장 지원이 중단되는 게 아니라 범위가 넓어지는 것(함정).', isTrap: true },
          { key: 'D', text: 'To share the complete results of an employee survey', explanation: '설문 피드백이 계기였을 뿐 전체 결과 공유가 목적이 아님.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: '목적 문제 = 제목(SUBJECT) + 첫 문단 첫 2문장만 보고 20초 컷',
        threeSecRule:
          'SUBJECT(Enhancements to the Annual Wellness Stipend) + 첫 문장(expanding its wellness program) → benefit program changes(A) 직결.',
        csatTrapNote:
          '수능처럼 지문 끝까지 다 읽고 목적을 찾으면 1분 넘게 낭비합니다. Part 7 목적 문제는 95%가 제목과 첫 두 문장에 답이 있습니다.',
      },
      {
        id: 'p7-s1-q2',
        number: 148,
        category: 'NOT / 제외 항목 스캐닝',
        targetSeconds: 55,
        prompt: 'Which of the following is NOT eligible for reimbursement under the revised policy?',
        evidenceSnippets: [
          'Eligible expenses now include fitness studio classes, ergonomic home-office equipment, nutrition consultations, and wearable activity trackers.',
          'expenses incurred by family members are not covered under this stipend.',
        ],
        paraphrases: [
          {
            passageText: 'ergonomic home-office equipment',
            choiceText: 'An ergonomic chair for a home workspace',
            note: '상위어(equipment) → 구체적 예시(chair)로 패러프레이징',
          },
          {
            passageText: 'expenses incurred by family members are not covered',
            choiceText: 'A fitness class attended by an employee’s spouse',
            note: 'family members → spouse(배우자)로 구체화!',
          },
        ],
        choices: [
          { key: 'A', text: 'An ergonomic chair for a home workspace', explanation: '2문단 ergonomic home-office equipment에 포함됨 (지원 가능).' },
          { key: 'B', text: 'A consultation with a nutritionist', explanation: '2문단 nutrition consultations에 포함됨 (지원 가능).' },
          { key: 'C', text: 'A fitness class attended by an employee’s spouse', explanation: '정답! 가족 구성원(family members → spouse)이 지출한 비용은 지원 대상에서 제외됩니다.' },
          { key: 'D', text: 'A wearable device that tracks health metrics', explanation: '2문단 wearable activity trackers / certified health-monitoring capabilities에 포함됨.', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: 'NOT 문제 = 열거 구간(include ~) + 예외 문장(not covered / excluded) 집중 스캔',
        threeSecRule:
          '2문단의 Eligible expenses 목록을 훑으며 A, B, D 소거 → 마지막 문장 "family members are not covered"에서 spouse(C) 1초 매칭!',
        csatTrapNote:
          '토익은 family members를 보기에 그대로 안 쓰고 spouse(배우자), relative, child처럼 구체어로 바꿔 냅니다. 이 패러프레이징에 익숙해져야 합니다.',
      },
      {
        id: 'p7-s1-q3',
        number: 149,
        category: '세부 절차 패러프레이징',
        targetSeconds: 50,
        prompt: 'How will approved reimbursements be distributed to employees?',
        evidenceSnippets: [
          'Approved reimbursements will appear on the employee’s next scheduled paycheck rather than being issued as separate checks.',
        ],
        paraphrases: [
          {
            passageText: 'appear on the employee’s next scheduled paycheck',
            choiceText: 'Included in their regular salary payment',
            note: 'scheduled paycheck → regular salary payment',
          },
        ],
        choices: [
          { key: 'A', text: 'By mailing a separate paper check', explanation: 'rather than being issued as separate checks — 정반대 함정.', isTrap: true },
          { key: 'B', text: 'In cash at the human resources desk', explanation: '종이 영수증 처리 중단만 언급, 현금 지급은 없음.' },
          { key: 'C', text: 'Included in their regular salary payment', explanation: '정답! next scheduled paycheck = regular salary payment.' },
          { key: 'D', text: 'As a credit toward future company webinars', explanation: '웨비나는 무료 Q&A 안내일 뿐 크레딧과 무관.' },
        ],
        answer: 'C',
        formulaTitle: '키워드 스캐닝(Approved reimbursements) → rather than 함정 주의',
        threeSecRule:
          '질문 키워드 distributed / approved reimbursements를 3문단에서 찾고, "appear on next scheduled paycheck"을 regular salary payment(C)로 치환.',
        csatTrapNote:
          '토익은 본문에 나오는 단어(separate checks)를 그대로 보기에 넣어 오답 함정(A)을 팝니다. 본문 단어 그대로 나온 보기는 오히려 의심하세요!',
      },
      {
        id: 'p7-s1-q4',
        number: 150,
        category: '세부 정보 추론',
        targetSeconds: 45,
        prompt: 'What is indicated about the March 18 webinar?',
        evidenceSnippets: [
          'Registration is optional, and a recorded video will be archived on the company intranet for anyone unable to attend live.',
        ],
        paraphrases: [
          {
            passageText: 'a recorded video will be archived on the company intranet',
            choiceText: 'It will be available to watch later online.',
            note: 'recorded video archived on intranet → available to watch later online',
          },
        ],
        choices: [
          { key: 'A', text: 'All full-time employees are required to attend.', explanation: 'Registration is optional(선택 사항)이므로 반대.', isTrap: true },
          { key: 'B', text: 'It will be available to watch later online.', explanation: '정답! 녹화본이 사내 인트라넷에 보관되어 나중에 온라인으로 시청 가능.' },
          { key: 'C', text: 'It will last for more than an hour.', explanation: 'brief 20-minute webinar라고 명시.' },
          { key: 'D', text: 'Participants must bring paper receipts.', explanation: '종이 영수증은 더 이상 받지 않음.' },
        ],
        answer: 'B',
        formulaTitle: '숫자/날짜 키워드(March 18) = 가장 빠르게 스캔되는 앵커!',
        threeSecRule:
          '지문에서 숫자 "March 18"은 눈으로 1초 만에 찾습니다. 마지막 문단에서 optional + recorded video archived 확인 → B 확정.',
        csatTrapNote:
          'Part 7 문제는 지문 순서대로(147→148→149→150) 출제되는 경향이 강합니다. 150번은 마지막 문단부터 스캔하면 시간을 절반으로 줄일 수 있습니다.',
      },
    ],
  },
  {
    id: 'p7-double-1',
    part: 'part7',
    setType: '이중 지문',
    topic: '컨퍼런스 케이터링 주문 확인 + 변경 요청 이메일 (연계 문제 집중)',
    docs: [
      {
        label: '지문 1: Order Confirmation',
        docType: 'Order Summary',
        title: 'Crestline Catering — Order #CC-4821',
        headerMeta: [
          'Client: Daniel Park, Apex Robotics',
          'Event Date: June 12 (12:00 P.M. Delivery)',
          'Venue: Innovation Hall, Room 3B',
        ],
        paragraphs: [
          '• Package A — Executive Sandwich Platter (30 guests): $450.00',
          '• Package B — Mediterranean Hot Buffet (20 guests): $520.00',
          '• Seasonal Fruit & Pastry Tray (50 guests): $175.00',
          '• Beverage Station (Coffee, Tea, Sparkling Water): $110.00',
          'Subtotal: $1,255.00 | Delivery & Setup Fee: $65.00 | Total Due: $1,320.00',
          'Policy Note: Headcount adjustments or menu substitutions must be submitted at least 72 hours prior to the event date. Orders exceeding $1,500 qualify for complimentary delivery and setup.',
        ],
      },
      {
        label: '지문 2: E-mail',
        docType: 'E-mail',
        title: 'Re: Order #CC-4821 — Headcount Update',
        headerMeta: [
          'From: Daniel Park <dpark@apexrobotics.com>',
          'To: Orders Desk <orders@crestlinecatering.com>',
          'Date: June 8',
          'Subject: Changes to June 12 Catering Order',
        ],
        paragraphs: [
          'Hello Crestline Team,',
          'Thank you for sending over the confirmation for our upcoming robotics symposium on June 12. Attendance has been higher than anticipated, so I would like to make a few revisions to our order.',
          'First, please increase the Mediterranean Hot Buffet from 20 to 30 guests, as several keynote speakers requested hot lunch options. Second, we no longer need the Beverage Station because Innovation Hall’s venue team informed us yesterday that complimentary coffee and water are already included in our room rental.',
          'Finally, could you confirm whether we will still be charged the setup fee after these changes, and let me know if there is any surcharge for adding vegan labels to the platters?',
          'Best regards, Daniel Park',
        ],
      },
    ],
    questions: [
      {
        id: 'p7-d1-q1',
        number: 176,
        category: '이중 지문 연계 (날짜/정책)',
        isCrossReference: true,
        targetSeconds: 55,
        prompt: 'What is indicated about Mr. Park’s request to revise the order?',
        evidenceSnippets: [
          'Event Date: June 12',
          'Headcount adjustments or menu substitutions must be submitted at least 72 hours prior to the event date.',
          'Date: June 8',
        ],
        paraphrases: [
          {
            passageText: 'June 8 vs June 12 (4 days = 96 hours before) ≥ 72 hours prior',
            choiceText: 'It was submitted before the company’s deadline.',
            note: '두 지문의 날짜를 대조해 72시간(3일) 전 마감 준수 여부를 계산하는 전형적 연계 문제!',
          },
        ],
        choices: [
          { key: 'A', text: 'It was submitted before the company’s deadline.', explanation: '정답! 행사일(6월 12일)로부터 72시간(3일) 전 마감은 6월 9일인데, 이메일 발송일이 6월 8일이므로 마감 전 접수 완료!' },
          { key: 'B', text: 'It will incur a late modification penalty.', explanation: '마감 기한(72시간 전)을 지켰으므로 지연 위약금 대상이 아님.', isTrap: true },
          { key: 'C', text: 'It requires approval from the venue manager.', explanation: '행사장 매니저 승인은 언급 없음.' },
          { key: 'D', text: 'It cannot be processed for hot buffet items.', explanation: '인원 조정 및 메뉴 변경 가능 명시.' },
        ],
        answer: 'A',
        formulaTitle: '이중 지문 1순위 연계 패턴: 지문 1 정책(72시간 전) + 지문 2 날짜(June 8)',
        threeSecRule:
          '지문 1 하단 Policy Note(72시간 전 = 3일 전)와 지문 2 Date(June 8)를 짝지어 보세요. 6/12 - 6/8 = 4일 전 → 마감 전 제출(A)!',
        csatTrapNote:
          '수능 독해에는 없는 **문서 간 헤더 날짜 비교**입니다. 토익 이중 지문에서는 Email의 Date, Subject, Order의 Policy Note가 항상 연계 문제의 출제 포인트입니다.',
      },
      {
        id: 'p7-d1-q2',
        number: 177,
        category: '세부 이유 파악',
        targetSeconds: 45,
        prompt: 'Why does Mr. Park want to remove the Beverage Station from the order?',
        evidenceSnippets: [
          'we no longer need the Beverage Station because Innovation Hall’s venue team informed us yesterday that complimentary coffee and water are already included in our room rental.',
        ],
        paraphrases: [
          {
            passageText: 'complimentary coffee and water are already included in our room rental',
            choiceText: 'Drinks are already provided by the event venue.',
            note: 'coffee and water → drinks / included in room rental → provided by the event venue',
          },
        ],
        choices: [
          { key: 'A', text: 'Fewer attendees will be coming than expected.', explanation: '오히려 참석자가 예상보다 늘었음(higher than anticipated).', isTrap: true },
          { key: 'B', text: 'Drinks are already provided by the event venue.', explanation: '정답! 행사장(Innovation Hall) 대관에 커피와 물이 무료 포함되어 있음.' },
          { key: 'C', text: 'The catering company ran out of sparkling water.', explanation: '품절 언급 없음.' },
          { key: 'D', text: 'The keynote speakers prefer a different brand of coffee.', explanation: '기조연설자는 따뜻한 점심(hot lunch)을 요청함.' },
        ],
        answer: 'B',
        formulaTitle: '이유 질문(Why) → 본문 because 절 직행 스캔',
        threeSecRule:
          '지문 2에서 Beverage Station을 찾고 바로 뒤 because 절 확인 → 행사장 무료 제공 = provided by the event venue(B).',
        csatTrapNote:
          '단일 지문과 마찬가지로 Why 문제는 지문 속 because / since / due to를 앵커로 찾으면 15초 안에 끝납니다.',
      },
      {
        id: 'p7-d1-q3',
        number: 178,
        category: '이중 지문 연계 (금액 계산)',
        isCrossReference: true,
        targetSeconds: 65,
        prompt: 'Based on the revised order, will Apex Robotics qualify for free delivery and setup?',
        evidenceSnippets: [
          'Package B — Mediterranean Hot Buffet (20 guests): $520.00',
          'Beverage Station (Coffee, Tea, Sparkling Water): $110.00',
          'Subtotal: $1,255.00',
          'Orders exceeding $1,500 qualify for complimentary delivery and setup.',
          'increase the Mediterranean Hot Buffet from 20 to 30 guests',
          'no longer need the Beverage Station',
        ],
        paraphrases: [
          {
            passageText: '$1,255 + $260(10명 추가) - $110(음료 취소) = $1,405 < $1,500',
            choiceText: 'No, because the revised subtotal will still be under $1,500.',
            note: '990 킬러 연계 계산! 20명당 $520 → 10명 추가 시 +$260, 음료 -$110 → 순증가 +$150 → $1,405로 $1,500 미만!',
          },
        ],
        choices: [
          { key: 'A', text: 'Yes, because adding 10 guests raises the total above $1,500.', explanation: '음료 취소(-$110)를 빼먹으면 $1,515로 착각하게 만든 킬러 함정!', isTrap: true },
          { key: 'B', text: 'No, because the revised subtotal will still be under $1,500.', explanation: '정답! 기존 $1,255 + 뷔페 10명 추가($260) - 음료 취소($110) = $1,405 < $1,500이므로 무료 배송 조건 미달!' },
          { key: 'C', text: 'Yes, because Innovation Hall waives setup fees for symposiums.', explanation: '행사장은 음료만 무료 제공, 케이터링 설치비 면제 아님.' },
          { key: 'D', text: 'No, because complimentary delivery applies only to Package A.', explanation: '패키지 제한이 아니라 $1,500 초과 기준.' },
        ],
        answer: 'B',
        formulaTitle: '990 킬러 금액 연계: 변동분(+추가 / -취소)만 빠르게 계산!',
        threeSecRule:
          '기존 소계 $1,255. 뷔페 20명=$520이므로 10명 추가는 딱 절반인 +$260. 음료 취소 -$110. 순증가 = +$150. 합계 $1,405 → $1,500 미만(B)!',
        csatTrapNote:
          '수능에는 절대 안 나오는 토익 특유의 실무 계산 연계 문제입니다. 추가 금액만 더하고 취소 금액(-$110)을 안 빼면 함정 보기 A에 정확히 걸립니다!',
      },
    ],
  },
];

export const PART7_SETS: Part7PassageSet[] = [
  ...PART7_BATCH_1,
  ...PART7_BATCH_2,
  ...PART7_BATCH_3,
  ...PART7_TRIPLE_SETS,
  ...PART7_TRIPLE_SETS_2,
  ...PART7_TRIPLE_SETS_3,
  ...PART7_TRIPLE_SETS_4,
  ...PART7_TRIPLE_SETS_5,
];
