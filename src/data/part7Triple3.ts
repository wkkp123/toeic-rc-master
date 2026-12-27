import { Part7PassageSet } from '../types/toeic';

export const PART7_TRIPLE_SETS_3: Part7PassageSet[] = [
  {
    id: 'p7-triple-6',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 6: 기업 교육비 지원 규정 + 외부 컨퍼런스 영수증 + 인사부 승인 이메일',
    docs: [
      {
        label: '지문 1: Education Policy',
        docType: 'HR Policy',
        title: 'Veridian Corp — Professional Development Stipend Rules',
        headerMeta: ['Annual Limit: $1,500 per full-time employee (Calendar Year)'],
        paragraphs: [
          '• Eligible Expenses: Industry conference passes, accredited certification exams, and university workshops related to the employee’s role.',
          '• Ineligible Expenses: Optional social dinners, spouse/guest passes, and late registration surcharges.',
          '• Requirement: Employees must complete a 1-page knowledge-sharing summary for their team within 10 business days of returning from an event.',
        ],
        translation: `연간 한도: 정규직 직원 1인당 $1,500 (역년 기준)
• 지원 가능 항목: 직무 관련 산업 컨퍼런스 입장권, 공인 자격증 시험, 대학 워크숍.
• 지원 제외 항목: 선택적 사교 만찬, 배우자/동반자 패스, 지각 등록 추가 수수료.
• 필수 요건: 직원은 행사 복귀 후 10영업일 이내에 팀을 위한 1페이지 지식 공유 요약서를 작성해야 합니다.`,
      },
      {
        label: '지문 2: Conference Receipt',
        docType: 'Receipt',
        title: 'Global UX Design Summit — Registration #UX-5501',
        headerMeta: ['Attendee: Jiyeon Seo | Event Dates: September 16–18 (Seattle)'],
        paragraphs: [
          '• 3-Day Main Conference Pass (Early-Bird Rate): $890.00',
          '• Hands-On Prototyping Lab Workshop: $220.00',
          '• Friday Harbor Gala Dinner (Optional Social Event): $95.00',
          'Total Paid: $1,205.00',
        ],
        translation: `참석자: 서지연 | 행사 기간: 9월 16~18일 (시애틀)
• 3일 메인 컨퍼런스 패스 (얼리버드 요금): $890.00
• 실습 프로토타이핑 랩 워크숍: $220.00
• 금요일 하버 갈라 디너 (선택적 사교 행사): $95.00
총 결제 금액: $1,205.00`,
      },
      {
        label: '지문 3: HR Approval E-mail',
        docType: 'E-mail',
        title: 'Reimbursement Review — Global UX Design Summit',
        headerMeta: [
          'From: HR Learning Team <learning@veridiancorp.com>',
          'To: Jiyeon Seo <jseo@veridiancorp.com>',
          'Date: September 24',
          'Subject: Approved Amount & Remaining 2026 Balance',
        ],
        paragraphs: [
          'Hi Jiyeon,',
          'Thank you for sharing your concise 1-page UX takeaways with the product design team yesterday—your summary of the prototyping lab was especially helpful! Since you registered at the early-bird rate, no late surcharge applied.',
          'Under our stipend policy, we have approved reimbursement for your conference pass and workshop, excluding the optional social dinner. Because this is your first professional development claim in 2026, you still have remaining funds available to use before December 31.',
          'The approved amount will be deposited on your October 1 paycheck.',
        ],
        translation: `지연 님께,
어제 제품 디자인 팀에 간결한 1페이지 UX 요약 자료를 공유해 주셔서 감사합니다—프로토타이핑 랩 요약이 특히 유익했습니다! 얼리버드 요금으로 등록하셨기 때문에 지각 추가 수수료는 없었습니다.
지원금 규정에 따라 선택적 사교 만찬을 제외한 컨퍼런스 패스와 워크숍 환급을 승인했습니다. 이번이 2026년 첫 직무 개발 청구이므로 12월 31일까지 사용할 수 있는 잔여 한도가 아직 남아 있습니다.
승인된 금액은 10월 1일 급여일에 입금됩니다.`,
      },
    ],
    questions: [
      {
        id: 'p7-t6-q1',
        number: 196,
        category: '삼중 지문 연계 (승인 환급액 계산)',
        isCrossReference: true,
        targetSeconds: 55,
        prompt: 'How much will be deposited into Ms. Seo’s October 1 paycheck?',
        evidenceSnippets: [
          '3-Day Main Conference Pass (Early-Bird Rate): $890.00',
          'Hands-On Prototyping Lab Workshop: $220.00',
          'approved reimbursement for your conference pass and workshop, excluding the optional social dinner.',
        ],
        paraphrases: [
          {
            passageText: '$890 (Conference Pass) + $220 (Workshop) = $1,110 (excluding $95 Gala Dinner)',
            choiceText: '$1,110.00',
            note: '총액 $1,205에서 제외 항목인 갈라 디너 $95 차감 = $1,110.00!',
          },
        ],
        choices: [
          { key: 'A', text: '$890.00', explanation: '워크숍($220) 누락 함정!', isTrap: true },
          { key: 'B', text: '$1,110.00', explanation: '정답! $890 + $220 = $1,110.00 (갈라 디너 $95 제외).' },
          { key: 'C', text: '$1,205.00', explanation: '제외 항목($95)까지 포함한 전액 함정!', isTrap: true },
          { key: 'D', text: '$1,500.00', explanation: '연간 최대 한도.' },
        ],
        answer: 'B',
        formulaTitle: '승인액 = $1,205(총액) - $95(사교 만찬 제외) = $1,110!',
        threeSecRule: '$890 + $220 = $1,110.00(B)!',
        csatTrapNote: '제외 항목(optional social dinners) $95를 반드시 빼세요!',
      },
      {
        id: 'p7-t6-q2',
        number: 197,
        category: '삼중 지문 연계 (연간 잔여 한도 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'How much of Ms. Seo’s 2026 professional development stipend remains available after this claim?',
        evidenceSnippets: [
          'Annual Limit: $1,500 per full-time employee',
          'Because this is your first professional development claim in 2026',
        ],
        paraphrases: [
          {
            passageText: 'Annual Limit $1,500 - Approved Claim $1,110 = $390 remaining',
            choiceText: '$390.00',
            note: '990 킬러 3중 계산! 지문 1($1,500) - 승인액($1,110) = $390 잔액!',
          },
        ],
        choices: [
          { key: 'A', text: '$295.00', explanation: '$1,500 - $1,205(전액)으로 계산한 함정!', isTrap: true },
          { key: 'B', text: '$390.00', explanation: '정답! 연간 한도 $1,500 - 승인 환급액 $1,110 = $390.00!' },
          { key: 'C', text: '$610.00', explanation: '$1,500 - $890 함정.' },
          { key: 'D', text: '$1,110.00', explanation: '잔액이 아니라 승인 환급액.' },
        ],
        answer: 'B',
        formulaTitle: '연간 한도($1,500) - 승인액($1,110) = 잔액 $390!',
        threeSecRule: '지문 1($1,500) - $1,110 = $390(B)!',
        csatTrapNote: '196번 승인액($1,110)을 바탕으로 바로 197번 잔액($390)을 구하는 2연타 990 킬러입니다!',
      },
      {
        id: 'p7-t6-q3',
        number: 198,
        category: '세부 요건 확인',
        targetSeconds: 40,
        prompt: 'What policy requirement did Ms. Seo fulfill on September 23?',
        evidenceSnippets: [
          'complete a 1-page knowledge-sharing summary for their team within 10 business days',
          'Date: September 24',
          'sharing your concise 1-page UX takeaways with the product design team yesterday',
        ],
        paraphrases: [
          {
            passageText: 'September 24 yesterday (= Sept 23) + 1-page UX takeaways',
            choiceText: 'She distributed a written summary of what she learned to her team.',
            note: '1-page UX takeaways = written summary of what she learned',
          },
        ],
        choices: [
          { key: 'A', text: 'She distributed a written summary of what she learned to her team.', explanation: '정답! 9월 24일 어제(= 9월 23일) 팀에 1페이지 UX 요약서 공유 완료.' },
          { key: 'B', text: 'She passed an accredited UX certification exam.', explanation: '시험 언급 없음.' },
          { key: 'C', text: 'She canceled the Friday gala dinner.', explanation: '취소가 아니라 환급 제외.', isTrap: true },
          { key: 'D', text: 'She registered for another Seattle conference.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'Date: September 24 + yesterday = September 23!',
        threeSecRule: '지문 3 "sharing your concise 1-page UX takeaways ... yesterday" → A 10초 컷!',
        csatTrapNote: '이메일 날짜(Sept 24)와 본문 yesterday를 합쳐 Sept 23을 만들어내는 토익 특유 날짜 트릭입니다.',
      },
      {
        id: 'p7-t6-q4',
        number: 199,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'Why did Ms. Seo avoid paying a late registration surcharge?',
        evidenceSnippets: [
          '3-Day Main Conference Pass (Early-Bird Rate): $890.00',
          'Since you registered at the early-bird rate, no late surcharge applied.',
        ],
        paraphrases: [
          {
            passageText: 'registered at the early-bird rate',
            choiceText: 'She signed up well ahead of the deadline.',
            note: 'early-bird rate → signed up ahead of deadline',
          },
        ],
        choices: [
          { key: 'A', text: 'She signed up well ahead of the deadline.', explanation: '정답! 얼리버드 기간에 미리 등록함.' },
          { key: 'B', text: 'Veridian Corp is a conference sponsor.', explanation: '스폰서 언급 없음.' },
          { key: 'C', text: 'She spoke at the prototyping lab.', explanation: '참석자(Attendee).' },
          { key: 'D', text: 'HR waived the late fee for first-time claimants.', explanation: '지각 수수료 자체가 없었음.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'early-bird rate = signed up ahead of deadline',
        threeSecRule: '지문 3 "registered at the early-bird rate" → A 10초 컷!',
        csatTrapNote: 'early-bird(조기 등록) = ahead of deadline!',
      },
      {
        id: 'p7-t6-q5',
        number: 200,
        category: '세부 일정 확인',
        targetSeconds: 35,
        prompt: 'When will Ms. Seo receive her approved reimbursement?',
        evidenceSnippets: [
          'The approved amount will be deposited on your October 1 paycheck.',
        ],
        paraphrases: [
          {
            passageText: 'deposited on your October 1 paycheck',
            choiceText: 'On October 1',
            note: '10월 1일 급여일 입금!',
          },
        ],
        choices: [
          { key: 'A', text: 'On September 18', explanation: '컨퍼런스 종료일.' },
          { key: 'B', text: 'On September 24', explanation: '승인 이메일 발송일.' },
          { key: 'C', text: 'On October 1', explanation: '정답! 10월 1일 급여일에 입금.' },
          { key: 'D', text: 'On December 31', explanation: '잔여 한도 사용 마감일.', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: '마지막 문장 날짜 스캔 → October 1(C)!',
        threeSecRule: '지문 3 마지막 문장 "October 1 paycheck" → C 5초 컷!',
        csatTrapNote: '날짜가 4개 나올 때는 질문 동사(receive reimbursement)와 연결된 날짜만 정확히 찍으세요.',
      },
    ],
  },
  {
    id: 'p7-triple-7',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 7: 자동차 정비소 쿠폰 광고 + 정비 내역서 + 고객 후기/피드백 이메일',
    docs: [
      {
        label: '지문 1: Promotional Flyer',
        docType: 'Coupon Advertisement',
        title: 'AutoCare Express — Autumn Maintenance Specials',
        headerMeta: ['Valid October 1 – October 31 | Present Flyer at Drop-Off'],
        paragraphs: [
          '• Full Synthetic Oil Change & Filter: $79 (Regularly $99)',
          '• Four-Wheel Tire Rotation & Balance: $45 (FREE when combined with Brake Pad Replacement)',
          '• Front Brake Pad Replacement: $210',
          '• Multi-Point Winter Battery & Fluid Inspection: Complimentary with any paid service.',
          'Note: Coupons cannot be combined with loyalty discounts. Free local shuttle rides within 5 miles while your car is serviced.',
        ],
        translation: `유효기간: 10월 1일~10월 31일 | 차량 입고 시 전단지 제시
• 풀 합성 엔진오일 및 필터 교체: $79 (정가 $99)
• 4륜 타이어 위치 교환 및 밸런스: $45 (브레이크 패드 교체와 함께 이용 시 무료)
• 앞 브레이크 패드 교체: $210
• 다중 포인트 겨울철 배터리·오일류 점검: 유료 정비 이용 시 무료.
안내: 쿠폰은 로열티 할인과 중복 사용 불가. 정비 중 반경 5마일 이내 무료 지역 셔틀 제공.`,
      },
      {
        label: '지문 2: Service Invoice',
        docType: 'Work Order Receipt',
        title: 'AutoCare Express — Invoice #AC-3390 (October 14)',
        headerMeta: ['Customer: Marcus Lee | Vehicle: 2022 Silver Sedan | Technician: Sam Rivera'],
        paragraphs: [
          '• Full Synthetic Oil Change & Filter (Autumn Flyer): $79.00',
          '• Front Brake Pad Replacement: $210.00',
          '• Four-Wheel Tire Rotation & Balance: $0.00 (Combo Promo)',
          '• Multi-Point Winter Inspection: $0.00 (Battery health: 92%, Fluids topped off)',
          'Total Paid: $289.00',
        ],
        translation: `고객: 마커스 리 | 차량: 2022 실버 세단 | 담당 기사: 샘 리베라 | 10월 14일
• 풀 합성 오일 및 필터 교체 (가을 전단지): $79.00
• 앞 브레이크 패드 교체: $210.00
• 4륜 타이어 위치 교환 및 밸런스: $0.00 (콤보 프로모션)
• 다중 포인트 겨울 점검: $0.00 (배터리 상태 92%, 오일류 보충 완료)
총 결제 금액: $289.00`,
      },
      {
        label: '지문 3: Customer Feedback E-mail',
        docType: 'E-mail',
        title: 'Great Service on October 14 — Invoice #AC-3390',
        headerMeta: [
          'From: Marcus Lee <mlee@harbortech.com>',
          'To: Manager <manager@autocareexpress.com>',
          'Date: October 15',
          'Subject: Compliments for Technician Sam Rivera',
        ],
        paragraphs: [
          'Hello AutoCare Express Manager,',
          'I wanted to send a quick note praising Sam Rivera for his transparent service yesterday. He walked me through the winter inspection report and showed me that my battery still has plenty of life left, rather than trying to sell me an unnecessary replacement.',
          'Also, your complimentary shuttle dropped me off right at my office three miles away so I didn’t miss my 10:00 A.M. client call. I will definitely recommend AutoCare Express to my coworkers—just one small suggestion: adding more power outlets in the waiting lounge would be great for customers who stay on-site.',
          'Best regards, Marcus Lee',
        ],
        translation: `오토케어 익스프레스 점장님께,
어제 투명한 정비를 해주신 샘 리베라 기사님을 칭찬하고자 짧은 메일을 보냅니다. 불필요한 교체를 권하는 대신 겨울철 점검 보고서를 차근차근 설명해 주시며 배터리가 아직 수명이 많이 남았음을 보여주셨습니다.
또한 무료 셔틀이 3마일 떨어진 제 사무실 바로 앞까지 데려다주셔서 오전 10시 고객 전화를 놓치지 않을 수 있었습니다. 직장 동료들에게도 오토케어 익스프레스를 꼭 추천하겠습니다—작은 제안 하나만 드리자면, 현장에 머무는 고객들을 위해 대기실 라운지에 콘센트를 더 추가하면 좋겠습니다.
마커스 리 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t7-q1',
        number: 196,
        category: '삼중 지문 연계 (총 절감액 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'How much money did Mr. Lee save in total on October 14 by using the Autumn Maintenance Specials?',
        evidenceSnippets: [
          'Full Synthetic Oil Change & Filter: $79 (Regularly $99)',
          'Four-Wheel Tire Rotation & Balance: $45 (FREE when combined with Brake Pad Replacement)',
          'Full Synthetic Oil Change & Filter (Autumn Flyer): $79.00',
          'Four-Wheel Tire Rotation & Balance: $0.00 (Combo Promo)',
        ],
        paraphrases: [
          {
            passageText: 'Oil Change savings ($99 - $79 = $20) + Free Tire Rotation ($45) = $65 saved',
            choiceText: '$65.00',
            note: '990 킬러 절감액 합산! 오일 교체 할인($20) + 타이어 위치 교환 무료($45) = 총 $65 절감!',
          },
        ],
        choices: [
          { key: 'A', text: '$20.00', explanation: '오일 교체 할인만 계산한 함정!', isTrap: true },
          { key: 'B', text: '$45.00', explanation: '타이어 교환 무료만 계산한 함정!', isTrap: true },
          { key: 'C', text: '$65.00', explanation: '정답! 오일 교체 할인($20) + 타이어 위치 교환 무료($45) = 총 $65.00 절감!' },
          { key: 'D', text: '$79.00', explanation: '오일 교체 할인가.' },
        ],
        answer: 'C',
        formulaTitle: '할인 항목 2개 합산: 오일($20) + 타이어($45) = $65!',
        threeSecRule: '($99 - $79 = $20) + $45(무료) = $65.00(C)!',
        csatTrapNote: '절감액 문제에서는 할인된 항목을 빠짐없이 모두 찾아 더해야 합니다.',
      },
      {
        id: 'p7-t7-q2',
        number: 197,
        category: '삼중 지문 연계 (셔틀 자격)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why was Mr. Lee able to use AutoCare Express’s complimentary shuttle to his workplace?',
        evidenceSnippets: [
          'Free local shuttle rides within 5 miles while your car is serviced.',
          'dropped me off right at my office three miles away',
        ],
        paraphrases: [
          {
            passageText: 'office three miles away ≤ within 5 miles',
            choiceText: 'His office is located within the five-mile service radius.',
            note: '지문 1(반경 5마일 이내) + 지문 3(사무실 3마일 거리) 연계!',
          },
        ],
        choices: [
          { key: 'A', text: 'His office is located within the five-mile service radius.', explanation: '정답! 사무실이 3마일 거리에 있어 5마일 무료 셔틀 구역 이내.' },
          { key: 'B', text: 'He spent more than $300 on repairs.', explanation: '총 결제액 $289이며 금액 기준 없음.', isTrap: true },
          { key: 'C', text: 'He is a loyalty club member.', explanation: '쿠폰은 로열티 할인과 중복 불가.' },
          { key: 'D', text: 'Sam Rivera drove him personally.', explanation: '무료 셔틀 이용.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1 거리 기준(5 miles) + 지문 3 실제 거리(3 miles)',
        threeSecRule: '3 miles ≤ 5 miles → within the five-mile service radius(A)!',
        csatTrapNote: 'within 5 miles → within the five-mile service radius!',
      },
      {
        id: 'p7-t7-q3',
        number: 198,
        category: '세부 이유 파악',
        targetSeconds: 40,
        prompt: 'Why was Mr. Lee particularly impressed with Sam Rivera?',
        evidenceSnippets: [
          'showed me that my battery still has plenty of life left, rather than trying to sell me an unnecessary replacement.',
          'Battery health: 92%',
        ],
        paraphrases: [
          {
            passageText: 'rather than trying to sell me an unnecessary replacement',
            choiceText: 'He gave honest advice instead of pushing unneeded repairs.',
            note: 'transparent service + not selling unnecessary replacement → honest advice',
          },
        ],
        choices: [
          { key: 'A', text: 'He gave honest advice instead of pushing unneeded repairs.', explanation: '정답! 배터리 수명이 92% 남아 있음을 투명하게 설명하고 불필요한 교체를 권하지 않음.' },
          { key: 'B', text: 'He replaced the car battery free of charge.', explanation: '교체할 필요 없음.', isTrap: true },
          { key: 'C', text: 'He combined a loyalty discount with the autumn flyer.', explanation: '중복 불가.' },
          { key: 'D', text: 'He finished the brake job in under ten minutes.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'transparent service + not selling unnecessary replacement → honest advice',
        threeSecRule: '지문 3 첫 문단 "rather than trying to sell me an unnecessary replacement" → A!',
        csatTrapNote: 'transparent(투명한) = honest(정직한) 패러프레이징!',
      },
      {
        id: 'p7-t7-q4',
        number: 199,
        category: '세부 제안 파악',
        targetSeconds: 35,
        prompt: 'What improvement does Mr. Lee suggest for AutoCare Express?',
        evidenceSnippets: [
          'adding more power outlets in the waiting lounge would be great for customers who stay on-site.',
        ],
        paraphrases: [
          {
            passageText: 'adding more power outlets in the waiting lounge',
            choiceText: 'Installing additional electrical sockets in the customer lounge',
            note: 'power outlets = electrical sockets / waiting lounge = customer lounge',
          },
        ],
        choices: [
          { key: 'A', text: 'Installing additional electrical sockets in the customer lounge', explanation: '정답! 대기실 라운지에 콘센트(power outlets = electrical sockets) 추가 제안.' },
          { key: 'B', text: 'Extending the shuttle distance to ten miles', explanation: '언급 없음.' },
          { key: 'C', text: 'Lowering the price of front brake pads', explanation: '언급 없음.' },
          { key: 'D', text: 'Opening earlier than 10:00 A.M.', explanation: '10시는 마커스의 고객 통화 시간.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'power outlets = electrical sockets (시설 동의어)',
        threeSecRule: '지문 3 마지막 문장 "adding more power outlets in the waiting lounge" → A 10초 컷!',
        csatTrapNote: 'suggestion / recommend가 보이면 이메일 마지막 문장을 스캔하세요.',
      },
      {
        id: 'p7-t7-q5',
        number: 200,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'What is indicated about Mr. Lee’s vehicle during the October 14 inspection?',
        evidenceSnippets: [
          'Battery health: 92%, Fluids topped off',
        ],
        paraphrases: [
          {
            passageText: 'Battery health: 92%, Fluids topped off',
            choiceText: 'Its battery was in strong condition and its fluids were refilled.',
            note: 'topped off = refilled',
          },
        ],
        choices: [
          { key: 'A', text: 'Its battery was in strong condition and its fluids were refilled.', explanation: '정답! 배터리 상태 92%(양호) + 오일류 보충(topped off = refilled).' },
          { key: 'B', text: 'All four tires had to be replaced.', explanation: '위치 교환 및 밸런스(rotation & balance)만 진행.', isTrap: true },
          { key: 'C', text: 'It needed rear brake pads as well.', explanation: 'Front Brake Pad만 교체.' },
          { key: 'D', text: 'Its warranty had expired in October.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'topped off = refilled (자동차/음료 보충 필수 숙어!)',
        threeSecRule: '지문 2 "(Battery health: 92%, Fluids topped off)" → A 10초 컷!',
        csatTrapNote: 'top off(가득 채우다/보충하다) = refill은 토익 실생활 지문 단골 숙어입니다.',
      },
    ],
  },
];
