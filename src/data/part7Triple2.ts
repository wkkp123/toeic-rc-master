import { Part7PassageSet } from '../types/toeic';

export const PART7_TRIPLE_SETS_2: Part7PassageSet[] = [
  {
    id: 'p7-triple-4',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 4: IT 클라우드 요금표 + 기업 구독 청구서 + 요금제 변경·크레딧 문의 이메일',
    docs: [
      {
        label: '지문 1: Pricing Page',
        docType: 'Service Rate Sheet',
        title: 'DataPulse Analytics — Team Subscription Tiers',
        headerMeta: ['www.datapulse.io/pricing | 15% Discount on Annual Prepayment'],
        paragraphs: [
          '• Basic Team: $30/seat/month | Up to 15 seats | 500 GB storage | Standard email support.',
          '• Pro Team: $45/seat/month | Up to 50 seats | 2 TB storage | Priority live chat & API access.',
          '• Enterprise: $70/seat/month | Unlimited seats | 10 TB storage | Dedicated account engineer.',
          'Policy: Seat upgrades take effect immediately on a prorated basis. Referral Credit: Existing customers who refer another paying company receive a one-time $250 account credit.',
        ],
        translation: `• 베이직 팀: 좌석당 월 $30 | 최대 15석 | 500GB 스토리지 | 일반 이메일 지원.
• 프로 팀: 좌석당 월 $45 | 최대 50석 | 2TB 스토리지 | 우선 실시간 채팅 및 API 접근.
• 엔터프라이즈: 좌석당 월 $70 | 무제한 좌석 | 10TB 스토리지 | 전담 계정 엔지니어.
정책: 좌석 업그레이드는 일할 계산으로 즉시 적용됩니다. 추천 크레딧: 다른 유료 기업을 추천한 기존 고객은 1회성 $250 계정 크레딧을 받습니다.`,
      },
      {
        label: '지문 2: Monthly Invoice',
        docType: 'Invoice',
        title: 'DataPulse Analytics — Invoice #DP-6610 (April)',
        headerMeta: ['Billed To: Summit BioMed | Account #SB-310 | Billing Cycle: Monthly'],
        paragraphs: [
          '• Pro Team Plan (20 active seats @ $45/seat): $900.00',
          '• Extra Storage Add-On (500 GB): $60.00',
          '• Referral Credit Applied (Referred: Pacific Diagnostics): -$250.00',
          'Total Due April 15: $710.00',
        ],
        translation: `청구 대상: 서밋 바이오메드 | 계정 #SB-310 | 결제 주기: 월간
• 프로 팀 플랜 (20석 @ $45/석): $900.00
• 추가 스토리지 애드온 (500GB): $60.00
• 추천 크레딧 적용 (추천 기업: 퍼시픽 다이아그노스틱스): -$250.00
4월 15일 총 청구액: $710.00`,
      },
      {
        label: '지문 3: Customer E-mail',
        docType: 'E-mail',
        title: 'Seat Adjustment & Annual Billing — Account #SB-310',
        headerMeta: [
          'From: Maya Lin, IT Lead <mlin@summitbiomed.com>',
          'To: Billing Desk <billing@datapulse.io>',
          'Date: April 10',
          'Subject: Changes Starting May 1 for Account #SB-310',
        ],
        paragraphs: [
          'Hello DataPulse Billing,',
          'Thank you for applying the referral credit to our April invoice! Starting May 1, we will be onboarding 10 new clinical researchers, bringing our total Pro Team seat count to 30. We also no longer need the 500 GB storage add-on because our team archived older raw datasets offline last week.',
          'Since our usage is now stable, we would like to switch from monthly to annual prepayment starting May 1 to receive the yearly discount. Could you send a quote for 30 Pro Team seats on the annual plan?',
          'Best, Maya Lin',
        ],
        translation: `데이터펄스 청구팀께,
4월 청구서에 추천 크레딧을 적용해 주셔서 감사합니다! 5월 1일부터 신규 임상 연구원 10명이 합류하여 프로 팀 총 좌석 수가 30석으로 늘어납니다. 또한 지난주 팀에서 오래된 원본 데이터셋을 오프라인으로 보관했기 때문에 500GB 스토리지 애드온은 더 이상 필요하지 않습니다.
이제 사용량이 안정적이므로 연간 할인을 받기 위해 5월 1일부터 월간 결제에서 연간 선결제로 전환하고 싶습니다. 연간 플랜 기준 프로 팀 30석 견적서를 보내주시겠습니까?
마야 린 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t4-q1',
        number: 186,
        category: '삼중 지문 연계 (추천 크레딧)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why did Summit BioMed receive a $250 credit on its April invoice?',
        evidenceSnippets: [
          'Existing customers who refer another paying company receive a one-time $250 account credit.',
          'Referral Credit Applied (Referred: Pacific Diagnostics): -$250.00',
        ],
        paraphrases: [
          {
            passageText: 'refer another paying company (Pacific Diagnostics)',
            choiceText: 'It recommended DataPulse to another business that subscribed.',
            note: '지문 1(추천 정책) + 지문 2(Pacific Diagnostics 추천) 연계!',
          },
        ],
        choices: [
          { key: 'A', text: 'It recommended DataPulse to another business that subscribed.', explanation: '정답! Pacific Diagnostics를 유료 고객으로 추천해 $250 추천 크레딧 수령.' },
          { key: 'B', text: 'It switched to annual prepayment in April.', explanation: '연간 전환은 5월 1일부터 희망.', isTrap: true },
          { key: 'C', text: 'It experienced a storage outage in March.', explanation: '장애 언급 없음.' },
          { key: 'D', text: 'It upgraded from Basic Team to Enterprise.', explanation: 'Pro Team 이용 중.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1(Referral Credit 규정) + 지문 2(Referred: Pacific Diagnostics)',
        threeSecRule: '지문 1 추천 크레딧 + 지문 2 Pacific Diagnostics → recommended to another business(A)!',
        csatTrapNote: 'refer(추천하다) → recommend(추천하다) 패러프레이징!',
      },
      {
        id: 'p7-t4-q2',
        number: 187,
        category: '삼중 지문 연계 (신규 월 요금 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'Before applying the 15% annual prepayment discount, what is the standard monthly cost of Summit BioMed’s updated May 1 plan?',
        evidenceSnippets: [
          'Pro Team: $45/seat/month',
          'bringing our total Pro Team seat count to 30.',
          'We also no longer need the 500 GB storage add-on',
        ],
        paraphrases: [
          {
            passageText: '30 Pro Team seats × $45/seat = $1,350/month (Storage add-on $60 canceled)',
            choiceText: '$1,350',
            note: '30석 × $45 = $1,350 (스토리지 $60 애드온은 취소!).',
          },
        ],
        choices: [
          { key: 'A', text: '$900', explanation: '기존 20석 요금(함정!).', isTrap: true },
          { key: 'B', text: '$1,350', explanation: '정답! 30석 × $45/석 = $1,350 (500GB 애드온 $60 제거).' },
          { key: 'C', text: '$1,410', explanation: '취소한 스토리지 애드온($60)까지 더한 함정!', isTrap: true },
          { key: 'D', text: '$2,100', explanation: 'Enterprise 요율($70 × 30) 함정.' },
        ],
        answer: 'B',
        formulaTitle: '할인 전 기준 월 요금: 30석 × $45 = $1,350 (취소 애드온 제외!)',
        threeSecRule: '30 × $45 = $1,350(B)! 스토리지 애드온($60)은 no longer need이므로 제외!',
        csatTrapNote: '질문이 "Before applying the 15% discount(할인 적용 전)"이므로 15%를 빼지 말고 $1,350 그대로 고르세요!',
      },
      {
        id: 'p7-t4-q3',
        number: 188,
        category: '세부 이유 파악',
        targetSeconds: 40,
        prompt: 'Why is Summit BioMed canceling its 500 GB storage add-on?',
        evidenceSnippets: [
          'because our team archived older raw datasets offline last week.',
        ],
        paraphrases: [
          {
            passageText: 'archived older raw datasets offline',
            choiceText: 'Old files were moved to offline storage.',
            note: 'archived older raw datasets offline → moved old files to offline storage',
          },
        ],
        choices: [
          { key: 'A', text: 'Old files were moved to offline storage.', explanation: '정답! 오래된 원본 데이터셋을 오프라인 보관(archived offline)하여 추가 용량 불필요.' },
          { key: 'B', text: 'The add-on price increased to $70 per month.', explanation: '가격 인상 언급 없음.' },
          { key: 'C', text: 'The company is upgrading to Enterprise with 10 TB.', explanation: 'Pro Team 유지.', isTrap: true },
          { key: 'D', text: 'Ten researchers left the organization.', explanation: '10명이 새로 합류(onboarding).' },
        ],
        answer: 'A',
        formulaTitle: 'archived offline = moved to offline storage',
        threeSecRule: '지문 3 "because our team archived older raw datasets offline" → A 10초 컷!',
        csatTrapNote: 'onboarding(신규 입사/합류)을 퇴사로 착각하지 마세요.',
      },
      {
        id: 'p7-t4-q4',
        number: 189,
        category: '삼중 지문 연계 (플랜 한도·혜택)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Which feature is included in Summit BioMed’s Pro Team plan?',
        evidenceSnippets: [
          'Pro Team: $45/seat/month | Up to 50 seats | 2 TB storage | Priority live chat & API access.',
        ],
        paraphrases: [
          {
            passageText: 'Priority live chat & API access',
            choiceText: 'Access to the platform’s API',
            note: '지문 1 Pro Team 항목 확인!',
          },
        ],
        choices: [
          { key: 'A', text: 'A dedicated account engineer', explanation: 'Enterprise 전용 혜택(함정!).', isTrap: true },
          { key: 'B', text: 'Unlimited user seats', explanation: 'Pro Team은 최대 50석(Enterprise가 무제한).' },
          { key: 'C', text: 'Access to the platform’s API', explanation: '정답! Pro Team 포함 기능(Priority live chat & API access).' },
          { key: 'D', text: '10 TB of base cloud storage', explanation: 'Pro Team은 2 TB.' },
        ],
        answer: 'C',
        formulaTitle: 'Pro Team 줄 정확히 스캔 → API access(C)!',
        threeSecRule: '지문 1 Pro Team 항목 "Priority live chat & API access" → C 10초 컷!',
        csatTrapNote: '상위 등급(Enterprise) 혜택을 섞어 놓는 함정 A, B, D를 빠르게 걸러내세요.',
      },
      {
        id: 'p7-t4-q5',
        number: 190,
        category: '세부 사실 확인',
        targetSeconds: 40,
        prompt: 'What discount will Summit BioMed receive by switching to annual prepayment on May 1?',
        evidenceSnippets: [
          '15% Discount on Annual Prepayment',
          'switch from monthly to annual prepayment starting May 1 to receive the yearly discount.',
        ],
        paraphrases: [
          {
            passageText: '15% Discount on Annual Prepayment',
            choiceText: '15 percent off',
            note: '지문 1 헤더의 15% Discount on Annual Prepayment와 지문 3 연계!',
          },
        ],
        choices: [
          { key: 'A', text: '10 percent off', explanation: '언급 없음.' },
          { key: 'B', text: '15 percent off', explanation: '정답! 지문 1 헤더에 명시된 연간 선결제 15% 할인.' },
          { key: 'C', text: '20 percent off', explanation: '언급 없음.' },
          { key: 'D', text: 'A recurring $250 monthly credit', explanation: '추천 크레딧은 1회성(one-time).', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: '지문 1 헤더(15% Discount on Annual Prepayment) 1초 스캔!',
        threeSecRule: '지문 1 헤더 "15% Discount on Annual Prepayment" → B 5초 컷!',
        csatTrapNote: '지문 1 헤더 줄은 삼중 지문에서도 무조건 정답 단서입니다.',
      },
    ],
  },
  {
    id: 'p7-triple-5',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 5: 항공사 수하물 규정표 + 전자 항공권(e-Ticket) + 수하물 지연/보상 이메일',
    docs: [
      {
        label: '지문 1: Baggage Policy',
        docType: 'Airline Guide',
        title: 'PacificAir — Checked Baggage Allowance & Delayed Bag Rules',
        headerMeta: ['www.pacificair.com/baggage'],
        paragraphs: [
          '• Economy Saver: 1st checked bag $35 | 2nd checked bag $50 (Max 23 kg per bag).',
          '• Economy Flex & Gold Members: 1st checked bag FREE | 2nd checked bag $45 (Max 23 kg per bag).',
          '• Business Class: 2 checked bags FREE (Max 32 kg per bag).',
          'Delayed Baggage Reimbursement: If a checked bag arrives more than 12 hours after your flight lands, PacificAir reimburses up to $100 per day (max 3 days) for essential clothing and toiletries with itemized receipts.',
        ],
        translation: `• 이코노미 세이버: 첫 번째 위탁 수하물 $35 | 두 번째 $50 (개당 최대 23kg).
• 이코노미 플렉스 & 골드 회원: 첫 번째 위탁 수하물 무료 | 두 번째 $45 (개당 최대 23kg).
• 비즈니스 클래스: 위탁 수하물 2개 무료 (개당 최대 32kg).
지연 수하물 보상: 위탁 수하물이 항공편 착륙 후 12시간을 초과해 도착할 경우, 퍼시픽에어는 항목별 영수증이 있는 필수 의류 및 세면도구 비용을 하루 최대 $100(최대 3일)까지 환급해 드립니다.`,
      },
      {
        label: '지문 2: E-Ticket Confirmation',
        docType: 'Flight Itinerary',
        title: 'PacificAir Flight PA-412 — Booking #PA-9921',
        headerMeta: ['Passenger: Joonho Park (PacificAir Gold Member)'],
        paragraphs: [
          '• Route: Seoul (ICN) → Vancouver (YVR)',
          '• Fare Class: Economy Saver (Seat 24C)',
          '• Scheduled Arrival: November 11, 10:30 A.M. (Landed on time)',
          '• Checked Bags: 1 suitcase (Tag #PA-88412, 19 kg) — Baggage Fee: $0.00',
        ],
        translation: `승객: 박준호 (퍼시픽에어 골드 회원) | 예약 #PA-9921
• 노선: 서울(ICN) → 밴쿠버(YVR)
• 운임 등급: 이코노미 세이버 (좌석 24C)
• 도착 예정: 11월 11일 오전 10:30 (정시 착륙)
• 위탁 수하물: 여행가방 1개 (태그 #PA-88412, 19kg) — 수하물 요금: $0.00`,
      },
      {
        label: '지문 3: Baggage Resolution E-mail',
        docType: 'E-mail',
        title: 'Delivery Update — Delayed Bag Tag #PA-88412',
        headerMeta: [
          'From: PacificAir Baggage Services <baggage@pacificair.com>',
          'To: Joonho Park <jpark@seoulbio.co.kr>',
          'Date: November 12, 2:15 P.M.',
          'Subject: Suitcase #PA-88412 Delivered + Reimbursement Info',
        ],
        paragraphs: [
          'Dear Mr. Park,',
          'We are happy to confirm that your suitcase (Tag #PA-88412) arrived on today’s morning flight and was delivered to the front desk of the Fairmont Waterfront Hotel at 1:40 P.M. today, November 12—roughly 27 hours after your arrival.',
          'Because your bag was delayed overnight, you qualify for essential-item reimbursement under our Delayed Baggage policy. Please upload scanned receipts for any toiletries or business attire you purchased within 21 days to receive direct bank reimbursement.',
          'We sincerely apologize for the inconvenience and have also added 3,000 bonus miles to your Gold account.',
        ],
        translation: `박 님께,
귀하의 여행가방(태그 #PA-88412)이 오늘 오전 항공편으로 도착하여 오늘 11월 12일 오후 1시 40분 페어몬트 워터프론트 호텔 프런트 데스크로 배송 완료되었음을 알려드립니다(도착 후 약 27시간 경과).
수하물이 밤새 지연되었으므로 지연 수하물 규정에 따라 필수품 환급 대상이십니다. 구매하신 세면도구나 비즈니스 의류의 스캔 영수증을 21일 이내에 업로드하시면 계좌로 직접 환급해 드립니다.
불편을 드려 진심으로 사과드리며, 골드 계정에 3,000 보너스 마일리지도 적립해 드렸습니다.`,
      },
    ],
    questions: [
      {
        id: 'p7-t5-q1',
        number: 191,
        category: '삼중 지문 연계 (수하물 무료 이유)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'Why did Mr. Park pay $0.00 for his checked suitcase despite booking an Economy Saver ticket?',
        evidenceSnippets: [
          'Economy Flex & Gold Members: 1st checked bag FREE',
          'Passenger: Joonho Park (PacificAir Gold Member)',
          'Fare Class: Economy Saver',
        ],
        paraphrases: [
          {
            passageText: 'PacificAir Gold Member + Gold Members: 1st checked bag FREE',
            choiceText: 'He holds Gold status in PacificAir’s loyalty program.',
            note: 'Economy Saver는 원래 $35지만, 지문 2 헤더의 Gold Member 자격으로 1개 무료!',
          },
        ],
        choices: [
          { key: 'A', text: 'He holds Gold status in PacificAir’s loyalty program.', explanation: '정답! 퍼시픽에어 골드 회원은 1번째 위탁 수하물 무료 혜택.' },
          { key: 'B', text: 'His suitcase weighed less than 20 kilograms.', explanation: '23kg 이하는 기본 무게 제한일 뿐 무료 조건 아님.', isTrap: true },
          { key: 'C', text: 'He upgraded to Business Class at the gate.', explanation: 'Economy Saver 좌석 24C 탑승.' },
          { key: 'D', text: 'International flights to Canada include free bags for all fares.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: '지문 2 헤더(Gold Member) + 지문 1 규정(Gold Members: 1st bag FREE)!',
        threeSecRule: 'Economy Saver($35)인데 $0인 이유 = 지문 2 헤더 Gold Member(A)!',
        csatTrapNote: '이중/삼중 지문에서 괄호 속 회원 등급 `(Gold Member)`은 100% 연계 정답의 열쇠입니다.',
      },
      {
        id: 'p7-t5-q2',
        number: 192,
        category: '삼중 지문 연계 (지연 보상 조건)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'Why does Mr. Park qualify for essential-item reimbursement?',
        evidenceSnippets: [
          'If a checked bag arrives more than 12 hours after your flight lands',
          'roughly 27 hours after your arrival.',
        ],
        paraphrases: [
          {
            passageText: '27 hours after arrival > 12 hours threshold',
            choiceText: 'His luggage was delivered more than 12 hours after landing.',
            note: '지문 1(12시간 초과 기준) + 지문 3(27시간 지연) 연계!',
          },
        ],
        choices: [
          { key: 'A', text: 'His luggage was delivered more than 12 hours after landing.', explanation: '정답! 12시간 초과 기준인데 약 27시간 후에 배송됨.' },
          { key: 'B', text: 'His flight from Seoul landed three hours late.', explanation: '항공편은 정시 착륙(Landed on time).', isTrap: true },
          { key: 'C', text: 'His suitcase was permanently lost.', explanation: '11월 12일 오후 1시 40분 호텔로 배송 완료.' },
          { key: 'D', text: 'The hotel damaged his suitcase.', explanation: '파손 언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: '12시간 기준(지문 1) vs 27시간 실제 지연(지문 3)',
        threeSecRule: '지문 1(>12 hours) + 지문 3(27 hours) → A 10초 컷!',
        csatTrapNote: '항공편은 Landed on time(정시 착륙)이었으므로 B는 함정입니다.',
      },
      {
        id: 'p7-t5-q3',
        number: 193,
        category: '삼중 지문 연계 (최대 일일 보상액)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'What is the maximum daily amount PacificAir will reimburse for Mr. Park’s essential purchases?',
        evidenceSnippets: [
          'reimburses up to $100 per day (max 3 days) for essential clothing and toiletries',
        ],
        paraphrases: [
          {
            passageText: 'up to $100 per day',
            choiceText: '$100',
            note: '하루 최대 $100!',
          },
        ],
        choices: [
          { key: 'A', text: '$35', explanation: 'Economy Saver 1번째 수하물 요금.' },
          { key: 'B', text: '$45', explanation: '2번째 수하물 요금.' },
          { key: 'C', text: '$100', explanation: '정답! 하루 최대 $100(up to $100 per day).' },
          { key: 'D', text: '$300', explanation: '3일 총 최대액이지 일일(daily) 최대액이 아님!', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: 'maximum daily amount → up to $100 per day (3일 총액 $300 함정 주의!)',
        threeSecRule: '질문 "daily amount" → 지문 1 "$100 per day" → C 10초 컷!',
        csatTrapNote: 'daily($100) vs 3-day total($300) 단위 구분!',
      },
      {
        id: 'p7-t5-q4',
        number: 194,
        category: '세부 절차 확인',
        targetSeconds: 40,
        prompt: 'What must Mr. Park do to receive his reimbursement?',
        evidenceSnippets: [
          'Please upload scanned receipts for any toiletries or business attire you purchased within 21 days',
        ],
        paraphrases: [
          {
            passageText: 'upload scanned receipts ... within 21 days',
            choiceText: 'Submit digital copies of his receipts within three weeks',
            note: '21 days = three weeks / scanned receipts = digital copies of receipts',
          },
        ],
        choices: [
          { key: 'A', text: 'Submit digital copies of his receipts within three weeks', explanation: '정답! 21일(= three weeks) 이내에 스캔 영수증 업로드.' },
          { key: 'B', text: 'Mail paper receipts to Seoul headquarters', explanation: '스캔본 업로드.' },
          { key: 'C', text: 'Pick up cash at the Vancouver airport counter', explanation: '계좌 직접 환급(direct bank reimbursement).', isTrap: true },
          { key: 'D', text: 'Redeem 3,000 bonus miles online', explanation: '3,000마일은 별도 사과 보상 적립.' },
        ],
        answer: 'A',
        formulaTitle: '21 days = three weeks / scanned receipts = digital copies',
        threeSecRule: '지문 3 "upload scanned receipts ... within 21 days" → within three weeks(A)!',
        csatTrapNote: '21 days → three weeks 날짜 단위 변환은 Part 7 단골 치환입니다.',
      },
      {
        id: 'p7-t5-q5',
        number: 195,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'Where was Mr. Park’s suitcase delivered on November 12?',
        evidenceSnippets: [
          'delivered to the front desk of the Fairmont Waterfront Hotel at 1:40 P.M.',
        ],
        paraphrases: [
          {
            passageText: 'front desk of the Fairmont Waterfront Hotel',
            choiceText: 'To his hotel in Vancouver',
            note: 'Fairmont Waterfront Hotel → his hotel in Vancouver',
          },
        ],
        choices: [
          { key: 'A', text: 'To his hotel in Vancouver', explanation: '정답! 밴쿠버 페어몬트 워터프론트 호텔 프런트 데스크로 배송.' },
          { key: 'B', text: 'To his office in Seoul', explanation: '밴쿠버 도착지 호텔.' },
          { key: 'C', text: 'To the Vancouver airport baggage carousel', explanation: '호텔로 직접 배송.', isTrap: true },
          { key: 'D', text: 'To PacificAir’s Gold Lounge', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: '지문 2(도착지 Vancouver) + 지문 3(Fairmont Waterfront Hotel)',
        threeSecRule: '지문 3 "Fairmont Waterfront Hotel" → his hotel in Vancouver(A)!',
        csatTrapNote: '특정 호텔명을 보기에서 his hotel in Vancouver로 일반화했습니다.',
      },
    ],
  },
];
