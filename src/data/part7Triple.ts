import { Part7PassageSet } from '../types/toeic';

export const PART7_TRIPLE_SETS: Part7PassageSet[] = [
  {
    id: 'p7-triple-1',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 1: 가구 쇼핑몰 상품 페이지 + 주문 확인서 + 고객 불만/교환 이메일',
    docs: [
      {
        label: '지문 1: Product Web Page',
        docType: 'Online Catalog',
        title: 'Oak & Steel Studio — Ergonomic Standing Desks',
        headerMeta: ['www.oakandsteel.com/desks | Free Shipping on Orders Over $600'],
        paragraphs: [
          '• Model OS-100 (Compact 48"): $480 | Available finishes: Natural Oak, Matte White | Weight capacity: 180 lbs.',
          '• Model OS-200 (Executive 60"): $640 | Available finishes: Walnut, Matte Black, Natural Oak | Dual-motor lift | Weight capacity: 260 lbs.',
          '• Optional Cable Management Tray: $45 (included free with any OS-200 order).',
          'Return & Exchange Policy: Items with manufacturing defects or shipping damage may be exchanged free of charge within 30 days of delivery. Finish changes requested after delivery incur a $60 return freight fee.',
        ],
        translation: `• 모델 OS-100 (컴팩트 48인치): $480 | 마감 색상: 내추럴 오크, 매트 화이트 | 하중: 180파운드.
• 모델 OS-200 (이그제큐티브 60인치): $640 | 마감 색상: 월넛, 매트 블랙, 내추럴 오크 | 듀얼 모터 리프트 | 하중: 260파운드.
• 선택 옵션 케이블 정리 트레이: $45 (OS-200 주문 시 무료 포함).
반품 및 교환 정책: 제조 결함이나 배송 파손이 있는 상품은 배송일로부터 30일 이내 무료 교환 가능합니다. 배송 후 색상(마감) 변경 요청 시 $60 반품 화물비가 부과됩니다.`,
      },
      {
        label: '지문 2: Order Confirmation',
        docType: 'Receipt',
        title: 'Oak & Steel Studio — Order #OS-9184',
        headerMeta: [
          'Customer: Hannah Lim <hlim@vervecreative.com>',
          'Order Date: May 2 | Delivered: May 9',
        ],
        paragraphs: [
          '1 × Model OS-200 Standing Desk (Walnut Finish): $640.00',
          '1 × Cable Management Tray: $0.00 (Promotional Bundle)',
          '1 × Anti-Fatigue Standing Mat: $55.00',
          'Shipping: $0.00 | Total Paid: $695.00',
        ],
        translation: `고객: 한나 림 | 주문일: 5월 2일 | 배송 완료일: 5월 9일
1 × 모델 OS-200 스탠딩 데스크 (월넛 마감): $640.00
1 × 케이블 정리 트레이: $0.00 (프로모션 번들)
1 × 피로 방지 스탠딩 매트: $55.00
배송비: $0.00 | 총 결제 금액: $695.00`,
      },
      {
        label: '지문 3: Customer E-mail',
        docType: 'E-mail',
        title: 'Issue with Order #OS-9184',
        headerMeta: [
          'From: Hannah Lim <hlim@vervecreative.com>',
          'To: Support <support@oakandsteel.com>',
          'Date: May 14',
          'Subject: Exchange Request for Order #OS-9184',
        ],
        paragraphs: [
          'Hello Oak & Steel Support Team,',
          'My desk and accessories arrived last week, and the dual-motor frame works smoothly. Unfortunately, when we unpacked the desktop surface, we found a deep four-inch scratch across the right corner of the walnut tabletop. Also, the complimentary cable tray was missing from the box.',
          'Because the scratch occurred during transit, could you arrange a replacement tabletop? If possible, I would actually prefer to switch the replacement top from Walnut to Matte Black since it matches our office chairs better. Please let me know if any fee applies to this request.',
          'Thank you, Hannah Lim',
        ],
        translation: `오크 앤 스틸 고객지원팀께,
제 책상과 액세서리가 지난주에 도착했고 듀얼 모터 프레임은 부드럽게 작동합니다. 유감스럽게도 상판 포장을 뜯어보니 월넛 상판 오른쪽 모서리에 4인치 길이의 깊은 긁힘이 있었습니다. 또한 무료 케이블 트레이가 상자에 빠져 있었습니다.
긁힘이 운송 중에 발생했으므로 교체용 상판을 보내주실 수 있을까요? 가능하다면 사무실 의자와 더 잘 어울리는 매트 블랙으로 월넛 상판을 변경해서 교체받고 싶습니다. 이 요청에 수수료가 적용되는지 알려주십시오.
감사합니다, 한나 림`,
      },
    ],
    questions: [
      {
        id: 'p7-t1-q1',
        number: 186,
        category: '삼중 지문 연계 (가격·무료배송)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'Why was Ms. Lim not charged a shipping fee on Order #OS-9184?',
        evidenceSnippets: [
          'Free Shipping on Orders Over $600',
          'Total Paid: $695.00',
        ],
        paraphrases: [
          {
            passageText: 'Orders Over $600 + Total Paid: $695.00',
            choiceText: 'Her order exceeded the minimum purchase amount for free delivery.',
            note: '지문 1 헤더($600 초과 무료배송) + 지문 2 총액($695) 연계!',
          },
        ],
        choices: [
          { key: 'A', text: 'She picked up the desk at the warehouse.', explanation: '5월 9일 배송 완료(Delivered: May 9).' },
          { key: 'B', text: 'Her order exceeded the minimum purchase amount for free delivery.', explanation: '정답! $600 초과 무료배송 조건에 $695 주문으로 충족.' },
          { key: 'C', text: 'She used a corporate discount coupon.', explanation: '쿠폰 언급 없음.' },
          { key: 'D', text: 'All standing mats qualify for free shipping.', explanation: '매트 무료배송 규정 없음.', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: '삼중 지문 1순위: 지문 1 헤더($600+) + 지문 2 영수증($695)!',
        threeSecRule: '지문 1 헤더 "Free Shipping on Orders Over $600" + 지문 2 "$695.00" → B 15초 컷!',
        csatTrapNote: '삼중 지문에서도 첫 문제는 보통 지문 1과 지문 2만 연결하면 풀립니다.',
      },
      {
        id: 'p7-t1-q2',
        number: 187,
        category: '삼중 지문 연계 (교환 기한)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'What is indicated about the timing of Ms. Lim’s exchange request?',
        evidenceSnippets: [
          'exchanged free of charge within 30 days of delivery.',
          'Delivered: May 9',
          'Date: May 14',
        ],
        paraphrases: [
          {
            passageText: 'Delivered May 9 → E-mail May 14 (5 days later) ≤ 30 days',
            choiceText: 'It was submitted well within the 30-day return window.',
            note: '지문 1(30일 이내) + 지문 2(배송일 5/9) + 지문 3(이메일 5/14) = 완벽한 3중 연계!',
          },
        ],
        choices: [
          { key: 'A', text: 'It was submitted well within the 30-day return window.', explanation: '정답! 5월 9일 배송 후 5일 만인 5월 14일에 요청 → 30일 기한 내!' },
          { key: 'B', text: 'It arrived too late for a free replacement.', explanation: '30일 이내이므로 기한 내.', isTrap: true },
          { key: 'C', text: 'It was sent before the desk was delivered.', explanation: '5/9 배송 후 5/14 발송.' },
          { key: 'D', text: 'It was sent on the same day she placed the order.', explanation: '주문일은 5월 2일.' },
        ],
        answer: 'A',
        formulaTitle: '3중 날짜 크로스체크: 지문 1(30일) + 지문 2(5/9 배송) + 지문 3(5/14 발송)',
        threeSecRule: '5/9 배송 → 5/14 문의(5일 경과) → 30일 이내(A)!',
        csatTrapNote: '주문일(May 2)이 아니라 배송일(May 9) 기준 30일임을 정확히 확인하세요.',
      },
      {
        id: 'p7-t1-q3',
        number: 188,
        category: '삼중 지문 연계 (수수료 규정)',
        isCrossReference: true,
        targetSeconds: 55,
        prompt: 'Why might Ms. Lim have to pay a $60 fee?',
        evidenceSnippets: [
          'Finish changes requested after delivery incur a $60 return freight fee.',
          'switch the replacement top from Walnut to Matte Black',
        ],
        paraphrases: [
          {
            passageText: 'switch from Walnut to Matte Black + Finish changes after delivery incur $60',
            choiceText: 'She is asking to change the desk finish to a different color.',
            note: '파손 교환 자체는 무료지만, 배송 후 색상(Walnut → Matte Black) 변경 요청은 $60 화물비 대상!',
          },
        ],
        choices: [
          { key: 'A', text: 'She is asking to change the desk finish to a different color.', explanation: '정답! 배송 후 마감 색상(Walnut → Matte Black) 변경은 $60 반품 화물비 부과 규정.' },
          { key: 'B', text: 'She lost the Anti-Fatigue Standing Mat.', explanation: '매트 분실 언급 없음.' },
          { key: 'C', text: 'She wants to upgrade from OS-100 to OS-200.', explanation: '이미 OS-200 주문함.', isTrap: true },
          { key: 'D', text: 'Matte Black is not available for Model OS-200.', explanation: '지문 1에 OS-200은 Matte Black 가능 명시.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1 정책(Finish changes → $60) + 지문 3 요청(Walnut → Matte Black)',
        threeSecRule: '$60 스캔 → Finish changes requested after delivery → 색상 변경(A) 15초 컷!',
        csatTrapNote: 'D(Matte Black 불가)는 OS-100 색상 목록과 OS-200 색상 목록을 헷갈리게 만든 함정입니다.',
      },
      {
        id: 'p7-t1-q4',
        number: 189,
        category: '삼중 지문 연계 (누락 품목 가치)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'What is the regular retail price of the item that was missing from Ms. Lim’s box?',
        evidenceSnippets: [
          'Optional Cable Management Tray: $45 (included free with any OS-200 order).',
          'the complimentary cable tray was missing from the box.',
        ],
        paraphrases: [
          {
            passageText: 'missing: complimentary cable tray → regular price $45',
            choiceText: '$45',
            note: '지문 3(누락 = 케이블 트레이) + 지문 1(케이블 트레이 정가 $45)!',
          },
        ],
        choices: [
          { key: 'A', text: '$0', explanation: 'OS-200 번들 할인가이지 정가(regular retail price)가 아님!', isTrap: true },
          { key: 'B', text: '$45', explanation: '정답! 누락된 케이블 정리 트레이의 정가는 $45.' },
          { key: 'C', text: '$55', explanation: '스탠딩 매트 가격(함정!).', isTrap: true },
          { key: 'D', text: '$60', explanation: '색상 변경 화물비.' },
        ],
        answer: 'B',
        formulaTitle: '지문 3(누락 품목) → 지문 1(정가 확인) 2단 점프!',
        threeSecRule: '지문 3 missing = cable tray → 지문 1 Cable Management Tray: $45(B)!',
        csatTrapNote: '영수증의 $0.00만 보고 A를 고르면 함정! 질문은 "regular retail price(정가)"입니다.',
      },
      {
        id: 'p7-t1-q5',
        number: 190,
        category: '세부 사양 확인',
        targetSeconds: 40,
        prompt: 'What feature of Ms. Lim’s desk is she satisfied with?',
        evidenceSnippets: [
          'the dual-motor frame works smoothly.',
        ],
        paraphrases: [
          {
            passageText: 'the dual-motor frame works smoothly',
            choiceText: 'The motorized height-adjustment frame',
            note: 'dual-motor frame works smoothly → motorized height-adjustment frame',
          },
        ],
        choices: [
          { key: 'A', text: 'The motorized height-adjustment frame', explanation: '정답! 듀얼 모터 프레임이 부드럽게 작동(works smoothly)한다고 언급.' },
          { key: 'B', text: 'The walnut tabletop condition', explanation: '4인치 깊은 긁힘이 있음.', isTrap: true },
          { key: 'C', text: 'The cable management tray design', explanation: '상자에서 누락되어 못 받음.' },
          { key: 'D', text: 'The delivery packaging thickness', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'works smoothly = satisfied with',
        threeSecRule: '지문 3 첫 문장 "dual-motor frame works smoothly" → A 10초 컷!',
        csatTrapNote: '지문 1의 Dual-motor lift와 지문 3의 dual-motor frame을 연결해 height-adjustment로 패러프레이징했습니다.',
      },
    ],
  },
  {
    id: 'p7-triple-2',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 2: 출장 경비 규정 + 항공권 예약 확인서 + 경비 정산 반려 이메일',
    docs: [
      {
        label: '지문 1: Company Travel Policy',
        docType: 'HR Policy Excerpt',
        title: 'Apex Global — Business Travel Reimbursement Guidelines',
        headerMeta: ['Effective: January 1 | Finance & HR Division'],
        paragraphs: [
          '1. Airfare: Economy-class tickets are standard for flights under 6 hours. Business-class upgrades are reimbursed only for nonstop flights exceeding 6 hours with prior vice-president approval.',
          '2. Lodging: Maximum nightly hotel allowance is $220 in Tier-1 cities (New York, London, Tokyo, San Francisco) and $160 in all other cities.',
          '3. Meals: Daily meal cap is $75 per traveler. Alcohol purchases are not eligible for reimbursement.',
          '4. Deadlines: Expense reports with itemized digital receipts must be submitted within 14 days of trip completion.',
        ],
        translation: `1. 항공료: 6시간 미만 비행은 이코노미석이 기본입니다. 비즈니스석 업그레이드는 부사장 사전 승인을 받은 6시간 초과 직항편에 한해 환급됩니다.
2. 숙박: 1등급 도시(뉴욕, 런던, 도쿄, 샌프란시스코)는 1박 최대 $220, 기타 모든 도시는 $160 한도입니다.
3. 식비: 1일 출장자당 $75 한도입니다. 주류 구매는 환급 대상에서 제외됩니다.
4. 마감 기한: 항목별 디지털 영수증을 첨부한 경비 보고서는 출장 종료 후 14일 이내에 제출해야 합니다.`,
      },
      {
        label: '지문 2: Expense Report Summary',
        docType: 'Expense Form',
        title: 'Expense Claim #EX-4052 — Submitted June 18',
        headerMeta: [
          'Employee: Ryan Cho (Senior Consultant)',
          'Trip: Chicago Client Audit (June 8 – June 10, 2 nights)',
        ],
        paragraphs: [
          '• Round-trip Airfare (Boston ↔ Chicago, 2.5 hrs each way, Economy): $340.00',
          '• Hotel — Riverfront Suites Chicago (2 nights @ $195/night): $390.00',
          '• Meals (3 days total, itemized receipts attached, no alcohol): $185.00',
          '• Airport Taxi Transfers (round-trip): $92.00',
          'Total Claimed: $1,007.00',
        ],
        translation: `직원: 라이언 조 (시니어 컨설턴트) | 출장: 시카고 고객 감사 (6월 8일~6월 10일, 2박) | 제출일: 6월 18일
• 왕복 항공권 (보스턴 ↔ 시카고, 편도 2.5시간, 이코노미): $340.00
• 호텔 — 리버프론트 스위트 시카고 (2박 @ $195/박): $390.00
• 식비 (총 3일, 항목별 영수증 첨부, 주류 없음): $185.00
• 공항 택시 이동 (왕복): $92.00
총 청구액: $1,007.00`,
      },
      {
        label: '지문 3: Finance Review E-mail',
        docType: 'E-mail',
        title: 'Action Needed: Expense Claim #EX-4052',
        headerMeta: [
          'From: Carla Mendes, Accounting <cmendes@apexglobal.com>',
          'To: Ryan Cho <rcho@apexglobal.com>',
          'Date: June 20',
          'Subject: Partial Adjustment Required on Claim #EX-4052',
        ],
        paragraphs: [
          'Hi Ryan,',
          'Thank you for submitting your Chicago audit expenses promptly along with clean itemized receipts. Your airfare, meals, and taxi transfers are all approved in full.',
          'However, because Chicago is not classified as a Tier-1 city under our current travel policy, your hotel rate exceeded the nightly allowance. Unless you attach written exception approval from your managing partner by June 25, Finance can only reimburse up to the standard nightly cap for your two-night stay.',
          'Please reply with the exception approval or confirm that we should process the adjusted amount.',
          'Best, Carla Mendes',
        ],
        translation: `라이언 님께,
시카고 감사 출장 경비를 깔끔한 항목별 영수증과 함께 신속히 제출해 주셔서 감사합니다. 항공료, 식비, 택시비는 모두 전액 승인되었습니다.
하지만 현재 출장 규정상 시카고는 1등급 도시로 분류되지 않기 때문에 호텔 요금이 1박 한도를 초과했습니다. 6월 25일까지 담당 파트너의 서면 예외 승인서를 첨부하지 않으시면, 재무팀은 2박 숙박에 대해 기본 1박 한도까지만 환급해 드릴 수 있습니다.
예외 승인서를 회신하시거나 조정된 금액으로 처리해도 되는지 확인해 주십시오.
칼라 멘데스 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t2-q1',
        number: 191,
        category: '삼중 지문 연계 (조정 환급액 계산)',
        isCrossReference: true,
        targetSeconds: 65,
        prompt: 'If Mr. Cho does NOT submit a written exception approval, how much will he be reimbursed for his hotel stay?',
        evidenceSnippets: [
          'Maximum nightly hotel allowance is $220 in Tier-1 cities (New York, London, Tokyo, San Francisco) and $160 in all other cities.',
          'Hotel — Riverfront Suites Chicago (2 nights @ $195/night): $390.00',
          'Finance can only reimburse up to the standard nightly cap for your two-night stay.',
        ],
        paraphrases: [
          {
            passageText: 'Chicago (other city = $160/night) × 2 nights = $320',
            choiceText: '$320.00',
            note: '990 킬러 삼중 계산! 지문 3(시카고는 비-1등급) + 지문 1($160/박) + 지문 2(2박) = $320!',
          },
        ],
        choices: [
          { key: 'A', text: '$160.00', explanation: '1박 한도만 계산한 함정(2박임)!', isTrap: true },
          { key: 'B', text: '$320.00', explanation: '정답! 기타 도시 1박 한도($160) × 2박 = $320.00!' },
          { key: 'C', text: '$390.00', explanation: '실제 청구액(예외 승인 없으면 초과분 $70 삭감).' },
          { key: 'D', text: '$440.00', explanation: '1등급 도시 한도($220 × 2) 함정!', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: '삼중 연계 계산: 지문 3(시카고=기타도시) × 지문 1($160) × 지문 2(2박) = $320!',
        threeSecRule: '$160/박 × 2박 = $320.00(B)!',
        csatTrapNote: '1박($160)과 2박($320)을 헷갈리지 않도록 2 nights를 꼭 체크하세요.',
      },
      {
        id: 'p7-t2-q2',
        number: 192,
        category: '삼중 지문 연계 (총 환급액 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'What would Mr. Cho’s total adjusted reimbursement be without exception approval?',
        evidenceSnippets: [
          'Total Claimed: $1,007.00',
          'Hotel — Riverfront Suites Chicago (2 nights @ $195/night): $390.00',
          'Your airfare, meals, and taxi transfers are all approved in full.',
        ],
        paraphrases: [
          {
            passageText: 'Total $1,007 - excess hotel ($390 - $320 = $70) = $937',
            choiceText: '$937.00',
            note: '총 청구액 $1,007에서 호텔 초과분 $70($390 - $320)만 차감하면 $937.00!',
          },
        ],
        choices: [
          { key: 'A', text: '$847.00', explanation: '계산 오류.' },
          { key: 'B', text: '$937.00', explanation: '정답! $1,007 - $70(호텔 초과분: $390 - $320) = $937.00!' },
          { key: 'C', text: '$972.00', explanation: '1박 초과분($35)만 뺀 함정!', isTrap: true },
          { key: 'D', text: '$1,007.00', explanation: '조정 전 원 청구액.' },
        ],
        answer: 'B',
        formulaTitle: '빠른 암산: 총액($1,007) - 초과분($35 × 2박 = $70) = $937!',
        threeSecRule: '1박당 $195 - $160 = $35 초과 → 2박 $70 초과 → $1,007 - $70 = $937(B)!',
        csatTrapNote: '전체 항목을 다 다시 더하는 대신, 총액에서 초과분($70)만 빼면 5초 만에 정확히 계산됩니다!',
      },
      {
        id: 'p7-t2-q3',
        number: 193,
        category: '삼중 지문 연계 (제출 기한 준수)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'What is indicated about when Mr. Cho filed Expense Claim #EX-4052?',
        evidenceSnippets: [
          'submitted within 14 days of trip completion.',
          'Submitted June 18',
          'Chicago Client Audit (June 8 – June 10, 2 nights)',
        ],
        paraphrases: [
          {
            passageText: 'Trip ended June 10 → Submitted June 18 (8 days later) ≤ 14 days',
            choiceText: 'He met the 14-day submission deadline.',
            note: '지문 2(6/10 종료, 6/18 제출 = 8일 후) + 지문 1(14일 이내) → 기한 준수!',
          },
        ],
        choices: [
          { key: 'A', text: 'He met the 14-day submission deadline.', explanation: '정답! 출장 종료(6/10) 후 8일 만인 6/18에 제출해 14일 기한 준수.' },
          { key: 'B', text: 'He submitted it after June 25.', explanation: '6월 25일은 예외 승인서 마감일.', isTrap: true },
          { key: 'C', text: 'He forgot to attach itemized receipts.', explanation: '깔끔한 항목별 영수증 첨부 명시.' },
          { key: 'D', text: 'He filed it before departing for Chicago.', explanation: '출장 종료 후 제출.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1(14일 이내) + 지문 2(6/10 종료, 6/18 제출) + 지문 3(promptly)',
        threeSecRule: '지문 3 "submitting your Chicago audit expenses promptly" + 8일 만에 제출 → A 확정!',
        csatTrapNote: 'promptly(신속히)라는 지문 3의 부사 하나만 봐도 기한 준수(A)를 확신할 수 있습니다.',
      },
      {
        id: 'p7-t2-q4',
        number: 194,
        category: '세부 규정 대조',
        targetSeconds: 40,
        prompt: 'Why were Mr. Cho’s meal expenses approved without reduction?',
        evidenceSnippets: [
          'Daily meal cap is $75 per traveler. Alcohol purchases are not eligible for reimbursement.',
          'Meals (3 days total, itemized receipts attached, no alcohol): $185.00',
        ],
        paraphrases: [
          {
            passageText: '3 days × $75 cap = $225 max; spent $185 with no alcohol',
            choiceText: 'They stayed under the three-day limit and excluded alcohol.',
            note: '3일 한도 $225 이하($185) + 주류 없음!',
          },
        ],
        choices: [
          { key: 'A', text: 'They stayed under the three-day limit and excluded alcohol.', explanation: '정답! 3일 한도($225) 이내($185)이며 주류(no alcohol)가 포함되지 않음.' },
          { key: 'B', text: 'A vice president pre-approved all restaurant bills.', explanation: '부사장 승인은 6시간 초과 비즈니스석 조건.', isTrap: true },
          { key: 'C', text: 'The client paid for half of the dinners.', explanation: '언급 없음.' },
          { key: 'D', text: 'Chicago has a higher daily meal cap.', explanation: '식비 한도는 도시 무관 $75.' },
        ],
        answer: 'A',
        formulaTitle: '규정 체크: 3일 × $75 = $225 ≥ $185 + no alcohol',
        threeSecRule: '지문 1(식비 일 $75, 주류 불가) + 지문 2($185, no alcohol) → A!',
        csatTrapNote: '부사장 승인(B)은 항공료 조항에만 있는 내용을 식비로 섞어 놓은 전형적 오답 함정입니다.',
      },
      {
        id: 'p7-t2-q5',
        number: 195,
        category: '세부 사실 확인',
        targetSeconds: 40,
        prompt: 'According to the policy, which city qualifies for the $220 nightly hotel allowance?',
        evidenceSnippets: [
          'Maximum nightly hotel allowance is $220 in Tier-1 cities (New York, London, Tokyo, San Francisco)',
        ],
        paraphrases: [
          {
            passageText: 'Tier-1 cities (New York, London, Tokyo, San Francisco)',
            choiceText: 'Tokyo',
            note: '지문 1 괄호 안 4개 도시 중 Tokyo 매칭!',
          },
        ],
        choices: [
          { key: 'A', text: 'Chicago', explanation: '지문 3에서 비-1등급 명시.', isTrap: true },
          { key: 'B', text: 'Boston', explanation: '출발지일 뿐 1등급 목록에 없음.' },
          { key: 'C', text: 'Tokyo', explanation: '정답! 지문 1에 명시된 Tier-1 도시 4곳 중 하나.' },
          { key: 'D', text: 'Seattle', explanation: '목록에 없음.' },
        ],
        answer: 'C',
        formulaTitle: '괄호 목록 스캐닝: Tier-1 cities → Tokyo 5초 컷!',
        threeSecRule: '지문 1 2번 항목 "(New York, London, Tokyo, San Francisco)" → Tokyo(C)!',
        csatTrapNote: 'Chicago와 Boston이 지문 2에 자주 등장해 헷갈릴 수 있지만, 1등급 목록은 지문 1의 4개 도시뿐입니다.',
      },
    ],
  },
  {
    id: 'p7-triple-3',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 3: 지역 음악 페스티벌 안내 + 푸드트럭 신청서 + 주최측 승인/배치 이메일',
    docs: [
      {
        label: '지문 1: Vendor Guidelines',
        docType: 'Event Brochure',
        title: 'Harbor Summer Music Festival — Food Vendor Rules',
        headerMeta: ['Event Dates: July 18–19 | Harborfront Park'],
        paragraphs: [
          '• Zone A (Main Stage Lawn — High Traffic): $550 weekend booth fee | Includes 30-amp power hookup.',
          '• Zone B (Riverside Promenade — Family Area): $380 weekend booth fee | Includes 20-amp power hookup.',
          '• Compostable Packaging Credit: Vendors who commit exclusively to certified compostable cups and plates receive a $50 rebate on their booth fee.',
          'Setup Hours: Vendors must park and complete health inspection between 7:00 A.M. and 9:30 A.M. on Saturday, July 18. Gates open to the public at 11:00 A.M.',
        ],
        translation: `• A구역 (메인 스테이지 잔디광장 — 유동인구 최다): 주말 부스비 $550 | 30암페어 전력 연결 포함.
• B구역 (강변 산책로 — 가족 구역): 주말 부스비 $380 | 20암페어 전력 연결 포함.
• 친환경 퇴비화 포장 크레딧: 인증된 퇴비화 가능 컵과 접시만 전적으로 사용하는 업체는 부스비에서 $50 리베이트를 받습니다.
설치 시간: 업체는 7월 18일 토요일 오전 7시부터 9시 30분 사이에 주차 및 위생 검사를 완료해야 합니다. 일반 관람객 입장은 오전 11시입니다.`,
      },
      {
        label: '지문 2: Vendor Application',
        docType: 'Application Form',
        title: 'Food Truck Application — Submitted May 29',
        headerMeta: ['Business Name: Seoul Street Tacos | Owner: Minho Seo'],
        paragraphs: [
          '• Preferred Location: Zone A (Main Stage Lawn)',
          '• Electrical Requirement: 30-amp hookup (commercial grill & fryer)',
          '• Eco-Packaging Commitment: Yes — 100% certified compostable bowls and napkins (Supplier certificate attached)',
          '• Special Request: Space for a 22-foot truck plus one 6-foot prep table.',
        ],
        translation: `업체명: 서울 스트리트 타코 | 대표: 서민호 | 신청일: 5월 29일
• 희망 구역: A구역 (메인 스테이지 잔디광장)
• 전력 요구사항: 30암페어 연결 (상업용 그릴 및 튀김기)
• 친환경 포장 약정: 예 — 100% 인증 퇴비화 가능 그릇 및 냅킨 (공급업체 인증서 첨부)
• 특별 요청: 22피트 트럭 1대 및 6피트 조리 테이블 1개 공간.`,
      },
      {
        label: '지문 3: Approval E-mail',
        docType: 'E-mail',
        title: 'Vendor Approval & Spot Assignment — Spot #A-12',
        headerMeta: [
          'From: Festival Vendor Desk <vendors@harbormusicfest.org>',
          'To: Minho Seo <mseo@seoulstreettacos.com>',
          'Date: June 5',
          'Subject: Welcome to Harbor Summer Music Festival!',
        ],
        paragraphs: [
          'Dear Mr. Seo,',
          'Congratulations! Seoul Street Tacos has been approved for our July festival and assigned to Spot #A-12 near the Main Stage east entrance, which easily fits your 22-foot truck and prep table.',
          'We have verified your compostable packaging certificate and applied the eco-rebate to your invoice. Please submit your final booth payment online by June 19 to secure Spot #A-12.',
          'Note that because the city health inspector visits Zone A spots first, we kindly ask all Zone A trucks to arrive by 7:30 A.M. on July 18 rather than waiting until the general 9:30 A.M. cutoff.',
          'See you in July, Harbor Festival Team',
        ],
        translation: `서 대표님께,
축하합니다! 서울 스트리트 타코가 7월 페스티벌 참가 승인을 받아 메인 스테이지 동쪽 입구 인근 A-12 자리에 배정되었습니다. 22피트 트럭과 조리 테이블을 넉넉히 수용할 수 있습니다.
친환경 포장 인증서를 확인하여 청구서에 친환경 리베이트를 적용했습니다. A-12 자리를 확정하시려면 6월 19일까지 온라인으로 최종 부스비를 결제해 주십시오.
시 위생 검사관이 A구역 자리부터 먼저 방문하므로, 모든 A구역 트럭은 일반 마감인 9시 30분까지 기다리지 마시고 7월 18일 오전 7시 30분까지 도착해 주시기를 부탁드립니다.
7월에 뵙겠습니다, 하버 페스티벌 팀`,
      },
    ],
    questions: [
      {
        id: 'p7-t3-q1',
        number: 196,
        category: '삼중 지문 연계 (최종 결제액 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'How much must Mr. Seo pay by June 19 to secure Spot #A-12?',
        evidenceSnippets: [
          'Zone A (Main Stage Lawn — High Traffic): $550 weekend booth fee',
          'receive a $50 rebate on their booth fee.',
          'applied the eco-rebate to your invoice.',
        ],
        paraphrases: [
          {
            passageText: 'Zone A ($550) - Compostable Packaging Credit ($50) = $500',
            choiceText: '$500',
            note: '지문 1(A구역 $550, 리베이트 -$50) + 지문 3(A-12 배정, 리베이트 적용) = $500!',
          },
        ],
        choices: [
          { key: 'A', text: '$330', explanation: 'Zone B 할인 적용 금액($380 - $50) 함정!', isTrap: true },
          { key: 'B', text: '$380', explanation: 'Zone B 정가.' },
          { key: 'C', text: '$500', explanation: '정답! Zone A 부스비($550) - 친환경 포장 리베이트($50) = $500!' },
          { key: 'D', text: '$550', explanation: '리베이트 미적용 정가 함정!', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: '삼중 금액 계산: Zone A($550) - Eco-rebate($50) = $500!',
        threeSecRule: '지문 3(Spot #A-12, eco-rebate applied) + 지문 1($550 - $50) → $500(C)!',
        csatTrapNote: '친환경 인증서가 지문 2에서 첨부되고 지문 3에서 승인되었으므로 $50을 반드시 차감해야 합니다.',
      },
      {
        id: 'p7-t3-q2',
        number: 197,
        category: '삼중 지문 연계 (전력 사양)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why would Zone B have been unsuitable for Seoul Street Tacos?',
        evidenceSnippets: [
          'Zone B (Riverside Promenade — Family Area): $380 weekend booth fee | Includes 20-amp power hookup.',
          'Electrical Requirement: 30-amp hookup (commercial grill & fryer)',
        ],
        paraphrases: [
          {
            passageText: 'Zone B offers 20-amp vs Truck requires 30-amp',
            choiceText: 'It does not supply enough electrical power for the truck’s equipment.',
            note: '20-amp < 30-amp → 전력 공급 부족!',
          },
        ],
        choices: [
          { key: 'A', text: 'It does not supply enough electrical power for the truck’s equipment.', explanation: '정답! 트럭은 30암페어가 필요한데 B구역은 20암페어만 제공.' },
          { key: 'B', text: 'It prohibits trucks longer than 20 feet.', explanation: '길이 제한 언급 없음.', isTrap: true },
          { key: 'C', text: 'It does not allow compostable packaging.', explanation: '언급 없음.' },
          { key: 'D', text: 'It is more expensive than Zone A.', explanation: 'Zone B($380)가 Zone A($550)보다 저렴함.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1 사양(Zone B = 20-amp) vs 지문 2 요구(30-amp) 대조!',
        threeSecRule: '20-amp(Zone B) < 30-amp(Seoul Street Tacos) → 전력 부족(A)!',
        csatTrapNote: '단위 숫자(20-amp vs 30-amp) 비교는 삼중 지문 단골 추론 문제입니다.',
      },
      {
        id: 'p7-t3-q3',
        number: 198,
        category: '삼중 지문 연계 (도착 시간 변경)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'By what time is Mr. Seo asked to arrive at Harborfront Park on July 18?',
        evidenceSnippets: [
          'we kindly ask all Zone A trucks to arrive by 7:30 A.M. on July 18 rather than waiting until the general 9:30 A.M. cutoff.',
        ],
        paraphrases: [
          {
            passageText: 'arrive by 7:30 A.M. on July 18',
            choiceText: '7:30 A.M.',
            note: '일반 마감은 9:30이지만 Zone A는 위생 검사 순서 때문에 7:30 A.M. 도착 요청!',
          },
        ],
        choices: [
          { key: 'A', text: '7:00 A.M.', explanation: '설치 시작 시각.' },
          { key: 'B', text: '7:30 A.M.', explanation: '정답! Zone A 위생 검사 우선 방문으로 7:30 A.M.까지 도착 요청.' },
          { key: 'C', text: '9:30 A.M.', explanation: '일반 구역 마감 시각 함정!', isTrap: true },
          { key: 'D', text: '11:00 A.M.', explanation: '일반 관람객 입장 시각.' },
        ],
        answer: 'B',
        formulaTitle: '일반 규정(지문 1: 9:30)보다 개별 안내(지문 3: 7:30)가 우선!',
        threeSecRule: '지문 3 마지막 문단 "Zone A trucks to arrive by 7:30 A.M." → B 10초 컷!',
        csatTrapNote: '삼중 지문에서는 마지막 문서(지문 3)의 예외/변경 조건이 항상 지문 1의 일반 규정을 덮어씁니다.',
      },
      {
        id: 'p7-t3-q4',
        number: 199,
        category: '세부 이유 파악',
        targetSeconds: 40,
        prompt: 'Why should Zone A food trucks arrive earlier than the general cutoff?',
        evidenceSnippets: [
          'because the city health inspector visits Zone A spots first',
        ],
        paraphrases: [
          {
            passageText: 'the city health inspector visits Zone A spots first',
            choiceText: 'Safety and sanitation checks begin in Zone A.',
            note: 'health inspector visits first → sanitation checks begin in Zone A',
          },
        ],
        choices: [
          { key: 'A', text: 'The main stage concerts start at 8:00 A.M.', explanation: '관람객 입장 11:00 A.M.' },
          { key: 'B', text: 'Safety and sanitation checks begin in Zone A.', explanation: '정답! 시 위생 검사관(city health inspector)이 A구역부터 먼저 방문.' },
          { key: 'C', text: 'The east entrance road closes at 8:00 A.M.', explanation: '도로 폐쇄 언급 없음.' },
          { key: 'D', text: 'Zone A has fewer power hookups than Zone B.', explanation: '전력 부족 언급 없음.', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: 'health inspector = sanitation checks (위생 검사 동의어)',
        threeSecRule: '지문 3 "because the city health inspector visits Zone A spots first" → B!',
        csatTrapNote: 'health inspection → sanitation checks는 음식점·페스티벌 지문 단골 패러프레이징입니다.',
      },
      {
        id: 'p7-t3-q5',
        number: 200,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'What document did Mr. Seo include with his May 29 application?',
        evidenceSnippets: [
          '100% certified compostable bowls and napkins (Supplier certificate attached)',
          'verified your compostable packaging certificate',
        ],
        paraphrases: [
          {
            passageText: 'Supplier certificate attached / compostable packaging certificate',
            choiceText: 'Proof that his serving supplies are certified compostable',
            note: 'certificate = proof / bowls and napkins = serving supplies',
          },
        ],
        choices: [
          { key: 'A', text: 'Proof that his serving supplies are certified compostable', explanation: '정답! 친환경 퇴비화 가능 용기 공급업체 인증서 첨부.' },
          { key: 'B', text: 'A photo of his 22-foot truck’s license plate', explanation: '사진 첨부 언급 없음.' },
          { key: 'C', text: 'A receipt for the $550 booth fee', explanation: '결제는 6월 19일까지 향후 진행.', isTrap: true },
          { key: 'D', text: 'A list of previous music festivals he attended', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'certificate = proof / bowls & napkins = serving supplies',
        threeSecRule: '지문 2 "(Supplier certificate attached)" + 지문 3 "verified your compostable packaging certificate" → A!',
        csatTrapNote: '괄호 안 정보(Supplier certificate attached)는 언제나 출제 1순위입니다.',
      },
    ],
  },
];
