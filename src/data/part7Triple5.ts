import { Part7PassageSet } from '../types/toeic';

export const PART7_TRIPLE_SETS_5: Part7PassageSet[] = [
  {
    id: 'p7-triple-11',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 11: 코워킹 스페이스 멤버십 표 + 이용자 청구서 + 회의실 크레딧 문의 이메일',
    docs: [
      {
        label: '지문 1: Membership Plans',
        docType: 'Rate Card',
        title: 'HiveSpace Coworking — Monthly Membership Tiers',
        headerMeta: ['www.hivespace.co | All Plans Include High-Speed Fiber & Unlimited Coffee'],
        paragraphs: [
          '• Hot Desk ($220/month): Open lounge seating | 4 hours/month of free meeting-room credits.',
          '• Dedicated Desk ($380/month): Reserved desk + locking cabinet | 10 hours/month of free meeting-room credits | 24/7 building access.',
          '• Private Office ($950/month): Enclosed suite for up to 4 people | 20 hours/month of free meeting-room credits | 24/7 access.',
          'Additional Meeting Room Hours: $30/hour for members. Unused meeting-room credits do not roll over to the next month.',
        ],
        translation: `모든 플랜에 초고속 광랜 및 무제한 커피 포함
• 핫 데스크 (월 $220): 오픈 라운지 좌석 | 월 4시간 무료 회의실 크레딧.
• 지정석 (월 $380): 전용 책상 + 잠금 캐비닛 | 월 10시간 무료 회의실 크레딧 | 24시간 건물 출입.
• 프라이빗 오피스 (월 $950): 최대 4인 독립 사무실 | 월 20시간 무료 회의실 크레딧 | 24시간 출입.
추가 회의실 이용: 회원 시간당 $30. 미사용 회의실 크레딧은 다음 달로 이월되지 않습니다.`,
      },
      {
        label: '지문 2: Monthly Statement',
        docType: 'Statement',
        title: 'HiveSpace Statement — August (Member: Priya Das)',
        headerMeta: ['Plan: Dedicated Desk | Account #HS-2190'],
        paragraphs: [
          '• Monthly Membership (Dedicated Desk): $380.00',
          '• Meeting Room Usage: 13 hours total (10 free credits applied, 3 overage hours @ $30/hr): $90.00',
          '• Color Printing (40 pages @ $0.25): $10.00',
          'Total Billed: $480.00',
        ],
        translation: `회원: 프리야 다스 | 플랜: 지정석(Dedicated Desk) | 8월 명세서
• 월 멤버십 (지정석): $380.00
• 회의실 이용: 총 13시간 (무료 10시간 적용, 초과 3시간 @ $30/시): $90.00
• 컬러 인쇄 (40장 @ $0.25): $10.00
총 청구액: $480.00`,
      },
      {
        label: '지문 3: Member E-mail',
        docType: 'E-mail',
        title: 'Question on August Statement #HS-2190',
        headerMeta: [
          'From: Priya Das <pdas@vervecapital.com>',
          'To: Community Desk <billing@hivespace.co>',
          'Date: September 2',
          'Subject: Meeting Room Overage & Upgrade Inquiry',
        ],
        paragraphs: [
          'Hi HiveSpace Team,',
          'I noticed a $90 overage fee on my August statement for 3 extra meeting-room hours. I only used 6 hours in July, so I had assumed my 4 unused July hours would carry over into August—could you clarify your policy on unused credits?',
          'Also, two colleagues are joining my venture-research team on October 1, so I will need an enclosed workspace for three people starting next month. Please let me know if any Private Office suites are open for October 1.',
          'Thanks, Priya Das',
        ],
        translation: `하이브스페이스 팀께,
8월 명세서에 추가 회의실 3시간에 대한 $90 초과 요금이 청구된 것을 보았습니다. 7월에 6시간밖에 쓰지 않아서 7월 미사용 4시간이 8월로 이월될 줄 알았는데, 미사용 크레딧 규정을 확인해 주시겠습니까?
또한 10월 1일에 동료 두 명이 제 벤처 리서치 팀에 합류하므로 다음 달부터 3명이 쓸 수 있는 독립 사무 공간이 필요합니다. 10월 1일 입주 가능한 프라이빗 오피스가 있는지 알려주십시오.
프리야 다스 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t11-q1',
        number: 186,
        category: '삼중 지문 연계 (규정 오해 파악)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why was Ms. Das charged $90 for meeting rooms in August despite using only 6 hours in July?',
        evidenceSnippets: [
          'Unused meeting-room credits do not roll over to the next month.',
          'assumed my 4 unused July hours would carry over into August',
        ],
        paraphrases: [
          {
            passageText: 'do not roll over = do not carry over',
            choiceText: 'Unused monthly meeting-room credits expire at the end of each month.',
            note: 'roll over(이월되다) = carry over! 미사용 크레딧은 이월 불가!',
          },
        ],
        choices: [
          { key: 'A', text: 'Unused monthly meeting-room credits expire at the end of each month.', explanation: '정답! 미사용 회의실 크레딧은 다음 달로 이월되지 않음(do not roll over).' },
          { key: 'B', text: 'Dedicated Desk plans only include 6 free hours per month.', explanation: '10시간 포함.', isTrap: true },
          { key: 'C', text: 'She booked a room for non-members.', explanation: '언급 없음.' },
          { key: 'D', text: 'There was a billing error on her August statement.', explanation: '규정상 정상 청구(13 - 10 = 3시간 × $30 = $90).' },
        ],
        answer: 'A',
        formulaTitle: 'do not roll over(지문 1) ↔ carry over(지문 3) 1:1 매칭!',
        threeSecRule: '지문 1 "Unused meeting-room credits do not roll over" → A 10초 컷!',
        csatTrapNote: 'roll over = carry over(이월되다)는 통신·구독 지문 필수 동의어입니다.',
      },
      {
        id: 'p7-t11-q2',
        number: 187,
        category: '삼중 지문 연계 (신규 플랜 요금)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'How much will Ms. Das’s base monthly membership cost if she switches to a Private Office on October 1?',
        evidenceSnippets: [
          'Private Office ($950/month): Enclosed suite for up to 4 people',
          'need an enclosed workspace for three people',
          'Private Office suites',
        ],
        paraphrases: [
          {
            passageText: 'Private Office ($950/month)',
            choiceText: '$950',
            note: '3인 독립 공간 = Private Office(월 $950)!',
          },
        ],
        choices: [
          { key: 'A', text: '$380', explanation: '기존 Dedicated Desk 요금.' },
          { key: 'B', text: '$480', explanation: '8월 총 청구액.' },
          { key: 'C', text: '$950', explanation: '정답! Private Office 월 기본 요금 $950.' },
          { key: 'D', text: '$1,140', explanation: 'Dedicated Desk 3인분($380 × 3) 함정!', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: 'Private Office ($950/month, 최대 4인 수용) → $950(C)!',
        threeSecRule: '지문 1 "Private Office ($950/month)" → C 5초 컷!',
        csatTrapNote: 'Private Office는 인당 요금이 아니라 최대 4인 통합 월 $950입니다.',
      },
      {
        id: 'p7-t11-q3',
        number: 188,
        category: '삼중 지문 연계 (신규 회의실 크레딧)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'If Ms. Das had been on the Private Office plan in August, how much would she have paid for her 13 hours of meeting-room usage?',
        evidenceSnippets: [
          'Private Office ($950/month):',
          '20 hours/month of free meeting-room credits',
          'Meeting Room Usage: 13 hours total',
        ],
        paraphrases: [
          {
            passageText: '13 hours used ≤ 20 free hours included → $0 overage',
            choiceText: '$0',
            note: 'Private Office는 월 20시간 무료이므로 13시간 사용 시 초과 요금 $0!',
          },
        ],
        choices: [
          { key: 'A', text: '$0', explanation: '정답! Private Office는 월 20시간 무료 크레딧 포함이므로 13시간은 전액 무료($0)!' },
          { key: 'B', text: '$30', explanation: '1시간 초과 요금.' },
          { key: 'C', text: '$90', explanation: 'Dedicated Desk 기준 초과 요금 함정!', isTrap: true },
          { key: 'D', text: '$390', explanation: '13 × $30 함정.' },
        ],
        answer: 'A',
        formulaTitle: 'Private Office 무료 20시간 ≥ 실제 사용 13시간 → 초과 요금 $0!',
        threeSecRule: '13 ≤ 20 → $0(A) 10초 컷!',
        csatTrapNote: '가정형 연계 질문(If she had been on ~)도 조건 비교만 하면 10초 컷입니다.',
      },
      {
        id: 'p7-t11-q4',
        number: 189,
        category: '세부 이유 파악',
        targetSeconds: 35,
        prompt: 'Why does Ms. Das need a larger workspace starting October 1?',
        evidenceSnippets: [
          'two colleagues are joining my venture-research team on October 1, so I will need an enclosed workspace for three people',
        ],
        paraphrases: [
          {
            passageText: 'two colleagues are joining my venture-research team',
            choiceText: 'Her team is expanding from one person to three.',
            note: 'two colleagues joining → expanding to three people',
          },
        ],
        choices: [
          { key: 'A', text: 'Her team is expanding from one person to three.', explanation: '정답! 동료 2명이 합류해 3명 팀으로 확장.' },
          { key: 'B', text: 'She wants 24/7 building access for the first time.', explanation: 'Dedicated Desk에도 이미 24/7 출입 포함!', isTrap: true },
          { key: 'C', text: 'She needs unlimited free color printing.', explanation: '인쇄는 장당 $0.25.' },
          { key: 'D', text: 'Her current locking cabinet is broken.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'two colleagues joining = expanding to three!',
        threeSecRule: '지문 3 "two colleagues are joining ... for three people" → A!',
        csatTrapNote: 'B처럼 기존 플랜(Dedicated Desk)에도 이미 포함된 혜택을 함정으로 자주 씁니다.',
      },
      {
        id: 'p7-t11-q5',
        number: 190,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'What else besides membership and meeting rooms was billed on Ms. Das’s August statement?',
        evidenceSnippets: [
          'Color Printing (40 pages @ $0.25): $10.00',
        ],
        paraphrases: [
          {
            passageText: 'Color Printing (40 pages): $10.00',
            choiceText: 'Color document printing',
            note: '컬러 인쇄 40장($10)!',
          },
        ],
        choices: [
          { key: 'A', text: 'Color document printing', explanation: '정답! 컬러 인쇄 40장($10.00).' },
          { key: 'B', text: 'Unlimited coffee bar access', explanation: '전 플랜 무료 포함.' },
          { key: 'C', text: 'High-speed fiber internet', explanation: '전 플랜 무료 포함.' },
          { key: 'D', text: 'A locking storage cabinet', explanation: 'Dedicated Desk 기본 포함.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: '지문 2 명세서 3번째 항목 → Color Printing(A)!',
        threeSecRule: '지문 2 "Color Printing: $10.00" → A 5초 컷!',
        csatTrapNote: '무료 포함 항목(커피·인터넷·캐비닛)을 빠르게 소거하세요.',
      },
    ],
  },
  {
    id: 'p7-triple-12',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 12: 해외 번역 에이전시 요금표 + 프로젝트 견적서 + 긴급 수정 요청 이메일',
    docs: [
      {
        label: '지문 1: Rate Sheet',
        docType: 'Service Pricing',
        title: 'LinguaBridge Translations — Technical & Legal Rates',
        headerMeta: ['www.linguabridge.com | ISO-17100 Certified'],
        paragraphs: [
          '• Standard Technical Translation (5 business days): $0.14 per source word.',
          '• Legal / Patent Certified Translation (5 business days): $0.20 per source word.',
          '• Express 48-Hour Rush Surcharge: +25% on base translation cost.',
          '• Desktop Publishing (DTP) Layout Formatting: $75 flat fee per document (FREE on orders over 5,000 words).',
        ],
        translation: `• 일반 기술 번역 (5영업일): 원문 단어당 $0.14.
• 법률/특허 공인 번역 (5영업일): 원문 단어당 $0.20.
• 48시간 특급 긴급 할증: 기본 번역비의 +25%.
• DTP 레이아웃 편집: 문서당 $75 정액 (5,000단어 초과 주문 시 무료).`,
      },
      {
        label: '지문 2: Project Quote',
        docType: 'Estimate',
        title: 'Quote #LB-802 — SolarTech User Manual (English → German)',
        headerMeta: ['Client: SolarTech GmbH | Source Word Count: 4,000 words'],
        paragraphs: [
          '• Standard Technical Translation (4,000 words @ $0.14): $560.00',
          '• DTP Layout Formatting (1 manual): $75.00',
          '• Turnaround: 5 business days (Delivery: June 12)',
          'Total Estimate: $635.00',
        ],
        translation: `견적 #LB-802 — 솔라테크 사용자 매뉴얼 (영어 → 독일어) | 원문 4,000단어
• 일반 기술 번역 (4,000단어 @ $0.14): $560.00
• DTP 레이아웃 편집 (매뉴얼 1건): $75.00
• 소요 기간: 5영업일 (납품: 6월 12일)
총 견적액: $635.00`,
      },
      {
        label: '지문 3: Client E-mail',
        docType: 'E-mail',
        title: 'Urgent Update — Quote #LB-802',
        headerMeta: [
          'From: Lukas Weber <lweber@solartech.de>',
          'To: Project Desk <projects@linguabridge.com>',
          'Date: June 5',
          'Subject: Upgrading to Express Rush + Adding Safety Appendix',
        ],
        paragraphs: [
          'Hello LinguaBridge Team,',
          'Our Berlin trade show was moved up by three days, so we can no longer wait until June 12 for the German user manual. Please upgrade Quote #LB-802 to the Express 48-Hour Rush service so we have the finished PDF by early next week.',
          'In addition, our compliance engineers just finalized a 1,500-word technical safety appendix that needs to be translated as part of the same manual, bringing the total document to 5,500 words. Could you send an updated quote reflecting both changes?',
          'Best, Lukas Weber',
        ],
        translation: `링구아브리지 팀께,
베를린 무역 박람회가 3일 앞당겨져서 독일어 사용자 매뉴얼을 6월 12일까지 기다릴 수 없게 되었습니다. 다음 주 초까지 완성된 PDF를 받을 수 있도록 견적 #LB-802를 48시간 특급 긴급 서비스로 업그레이드해 주십시오.
또한 준법 엔지니어들이 같은 매뉴얼의 일부로 번역되어야 할 1,500단어 분량의 기술 안전 부록을 방금 확정하여 전체 문서가 5,500단어가 되었습니다. 두 가지 변경 사항을 모두 반영한 수정 견적서를 보내주시겠습니까?
루카스 베버 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t12-q1',
        number: 191,
        category: '삼중 지문 연계 (DTP 무료 조건)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'How will adding the 1,500-word safety appendix affect the $75 DTP layout formatting fee?',
        evidenceSnippets: [
          'Desktop Publishing (DTP) Layout Formatting: $75 flat fee per document (FREE on orders over 5,000 words).',
          'bringing the total document to 5,500 words.',
        ],
        paraphrases: [
          {
            passageText: '5,500 words > 5,000 words → DTP fee ($75) becomes FREE',
            choiceText: 'The $75 formatting fee will be waived.',
            note: '4,000단어 → 5,500단어(> 5,000단어)로 늘어나 $75 DTP 편집비 면제!',
          },
        ],
        choices: [
          { key: 'A', text: 'The $75 formatting fee will be waived.', explanation: '정답! 전체 단어 수가 5,500단어(5,000단어 초과)가 되어 $75 DTP 수수료 무료!' },
          { key: 'B', text: 'The formatting fee will double to $150.', explanation: '문서당 $75이고 5,000단어 초과 시 무료.', isTrap: true },
          { key: 'C', text: 'A 25% surcharge will be added to the $75 fee.', explanation: '25% 할증은 기본 번역비(base translation cost)에만 적용.' },
          { key: 'D', text: 'DTP formatting is no longer available on rush orders.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: '5,500단어 > 5,000단어 → DTP $75 면제(waived)!',
        threeSecRule: '지문 1(5,000단어 초과 시 무료) + 지문 3(5,500단어) → A 10초 컷!',
        csatTrapNote: '할인/면제 기준선(5,000단어)을 넘는 순간 수수료가 사라지는 전형적 990 연계 패턴입니다.',
      },
      {
        id: 'p7-t12-q2',
        number: 192,
        category: '삼중 지문 연계 (기본 번역비 계산)',
        isCrossReference: true,
        targetSeconds: 55,
        prompt: 'What is the new base translation cost (before the 25% rush surcharge) for the 5,500-word manual?',
        evidenceSnippets: [
          'Standard Technical Translation (5 business days): $0.14 per source word.',
          'total document to 5,500 words.',
        ],
        paraphrases: [
          {
            passageText: '5,500 words × $0.14 = $770.00',
            choiceText: '$770.00',
            note: '기존 4,000단어($560) + 추가 1,500단어(1,500×$0.14=$210) = $770.00!',
          },
        ],
        choices: [
          { key: 'A', text: '$560.00', explanation: '기존 4,000단어 비용.' },
          { key: 'B', text: '$770.00', explanation: '정답! 5,500단어 × $0.14 = $770.00 ($560 + $210)!' },
          { key: 'C', text: '$962.50', explanation: '25% 긴급 할증까지 포함한 금액(질문은 before surcharge)!', isTrap: true },
          { key: 'D', text: '$1,100.00', explanation: '법률 번역 요율($0.20 × 5,500) 함정!' },
        ],
        answer: 'B',
        formulaTitle: '기존 $560 + 추가 1,500×$0.14($210) = $770!',
        threeSecRule: '$560 + $210 = $770.00(B)!',
        csatTrapNote: '기존 견적($560)에 추가분(1,500×0.14=$210)만 더하면 3초 암산!',
      },
      {
        id: 'p7-t12-q3',
        number: 193,
        category: '세부 이유 파악',
        targetSeconds: 35,
        prompt: 'Why does Mr. Weber need the Express 48-Hour Rush service?',
        evidenceSnippets: [
          'Our Berlin trade show was moved up by three days, so we can no longer wait until June 12',
        ],
        paraphrases: [
          {
            passageText: 'Berlin trade show was moved up by three days',
            choiceText: 'An upcoming industry event was rescheduled to an earlier date.',
            note: 'moved up = rescheduled to an earlier date',
          },
        ],
        choices: [
          { key: 'A', text: 'An upcoming industry event was rescheduled to an earlier date.', explanation: '정답! 베를린 무역 박람회가 3일 앞당겨짐(moved up).' },
          { key: 'B', text: 'The German printing press broke down.', explanation: '언급 없음.' },
          { key: 'C', text: 'His compliance engineers missed their deadline.', explanation: '언급 없음.', isTrap: true },
          { key: 'D', text: 'LinguaBridge delayed the original delivery date.', explanation: '박람회 일정이 앞당겨진 것.' },
        ],
        answer: 'A',
        formulaTitle: 'moved up = rescheduled to an earlier date (일정 앞당김 숙어!)',
        threeSecRule: '지문 3 첫 문장 "moved up by three days" → earlier date(A)!',
        csatTrapNote: 'move up(앞당기다) ↔ push back(미루다) 반의어 쌍!',
      },
      {
        id: 'p7-t12-q4',
        number: 194,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'Into what language is SolarTech’s user manual being translated?',
        evidenceSnippets: [
          'SolarTech User Manual (English → German)',
          'for the German user manual',
        ],
        paraphrases: [
          {
            passageText: 'English → German',
            choiceText: 'German',
            note: '영어 → 독일어 번역!',
          },
        ],
        choices: [
          { key: 'A', text: 'English', explanation: '원문 언어(source language) 함정!', isTrap: true },
          { key: 'B', text: 'German', explanation: '정답! 독일어(German)로 번역.' },
          { key: 'C', text: 'French', explanation: '언급 없음.' },
          { key: 'D', text: 'Japanese', explanation: '언급 없음.' },
        ],
        answer: 'B',
        formulaTitle: 'English → German (원문 vs 목표 언어 구분!)',
        threeSecRule: '지문 2 제목 "(English → German)" → German(B) 5초 컷!',
        csatTrapNote: 'Into what language(어떤 언어로)이므로 목표 언어 German을 고르세요.',
      },
      {
        id: 'p7-t12-q5',
        number: 195,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'What kind of certification does LinguaBridge Translations hold?',
        evidenceSnippets: [
          'ISO-17100 Certified',
        ],
        paraphrases: [
          {
            passageText: 'ISO-17100 Certified',
            choiceText: 'ISO-17100 certification',
            note: '지문 1 헤더 확인!',
          },
        ],
        choices: [
          { key: 'A', text: 'ISO-17100 certification', explanation: '정답! 지문 1 헤더에 명시된 ISO-17100 인증.' },
          { key: 'B', text: 'German legal bar accreditation', explanation: '언급 없음.' },
          { key: 'C', text: 'Berlin Trade Show Gold Partner', explanation: '언급 없음.', isTrap: true },
          { key: 'D', text: 'SolarTech Safety Compliance', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1 헤더(ISO-17100 Certified) 5초 스캔!',
        threeSecRule: 'ISO-17100 Certified → A 5초 컷!',
        csatTrapNote: '헤더 한 줄을 놓치지 않으면 5초 만에 1문제를 법니다.',
      },
    ],
  },
  {
    id: 'p7-triple-13',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 13: 지역 마라톤 대회 안내 + 참가 등록 영수증 + 종목 변경·환불 이메일',
    docs: [
      {
        label: '지문 1: Race Information',
        docType: 'Event Web Page',
        title: 'Harbor Bridge Annual Charity Run — October 18',
        headerMeta: ['www.harborbridgerun.org | Proceeds Benefit City Youth Athletics'],
        paragraphs: [
          '• 5K Fun Run (Start 8:30 A.M.): $35 registration fee',
          '• 10K Timed Race (Start 8:00 A.M.): $50 registration fee',
          '• Half Marathon (Start 7:15 A.M.): $80 registration fee',
          'Policy: Registration fees are nonrefundable, but runners may switch to a shorter race distance free of charge until October 5 (price differences are not refunded). Race packet pickup is held Friday, October 16, and Saturday, October 17, at Pier 4.',
        ],
        translation: `수익금은 시 청소년 체육 지원에 사용됩니다 (10월 18일)
• 5K 펀 런 (오전 8:30 출발): 참가비 $35
• 10K 기록 레이스 (오전 8:00 출발): 참가비 $50
• 하프 마라톤 (오전 7:15 출발): 참가비 $80
정책: 참가비는 환불 불가이나, 10월 5일까지 무료로 더 짧은 거리 종목으로 변경 가능합니다(차액은 환불되지 않음). 대회 물품 수령은 10월 16일 금요일과 17일 토요일 4번 부두에서 진행됩니다.`,
      },
      {
        label: '지문 2: Registration Receipt',
        docType: 'Receipt',
        title: 'Harbor Bridge Run — Confirmation #HB-4410',
        headerMeta: ['Runner: Daniel Morales | Registered: August 20'],
        paragraphs: [
          '• Selected Event: Half Marathon ($80.00)',
          '• Official Dri-Fit Race T-Shirt (Size L): Included',
          '• Optional Finisher Photo Package: $20.00',
          'Total Paid: $100.00',
        ],
        translation: `참가자: 다니엘 모랄레스 | 등록일: 8월 20일 | 확인번호 #HB-4410
• 선택 종목: 하프 마라톤 ($80.00)
• 공식 드라이핏 대회 티셔츠 (L 사이즈): 포함
• 선택 옵션 완주 사진 패키지: $20.00
총 결제 금액: $100.00`,
      },
      {
        label: '지문 3: Runner E-mail',
        docType: 'E-mail',
        title: 'Distance Change Request — Confirmation #HB-4410',
        headerMeta: [
          'From: Daniel Morales <dmorales@gmail.com>',
          'To: Race Desk <info@harborbridgerun.org>',
          'Date: October 1',
          'Subject: Switching from Half Marathon to 10K',
        ],
        paragraphs: [
          'Hello Harbor Bridge Run Team,',
          'I registered for the Half Marathon back in August, but I sprained my ankle during a training run two weeks ago. My physical therapist cleared me to run a shorter distance, so I would like to switch my entry to the 10K Timed Race.',
          'I understand from your website that the $30 difference is nonrefundable—please consider it an extra donation to City Youth Athletics! Also, will my prepaid Finisher Photo Package automatically transfer to my new 10K bib number?',
          'Thanks, Daniel Morales',
        ],
        translation: `하버 브리지 런 팀께,
8월에 하프 마라톤을 등록했지만 2주 전 훈련 중 발목을 삐었습니다. 물리치료사가 더 짧은 거리는 달려도 된다고 허락해 주어서 10K 기록 레이스로 종목을 변경하고자 합니다.
웹사이트에서 $30 차액은 환불되지 않는다는 점을 확인했습니다—시 청소년 체육을 위한 추가 기부금으로 생각해 주십시오! 또한 선결제한 완주 사진 패키지가 새 10K 배번호로 자동 이전되는지 궁금합니다.
다니엘 모랄레스 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t13-q1',
        number: 196,
        category: '삼중 지문 연계 (새 출발 시각)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'At what time will Mr. Morales start his race on October 18 after switching distances?',
        evidenceSnippets: [
          '10K Timed Race (Start 8:00 A.M.)',
          'switch my entry to the 10K Timed Race.',
        ],
        paraphrases: [
          {
            passageText: '10K Timed Race → Start 8:00 A.M.',
            choiceText: '8:00 A.M.',
            note: 'Half Marathon(7:15) → 10K(8:00 A.M.)로 변경!',
          },
        ],
        choices: [
          { key: 'A', text: '7:15 A.M.', explanation: '원래 Half Marathon 출발 시각 함정!', isTrap: true },
          { key: 'B', text: '8:00 A.M.', explanation: '정답! 변경된 10K Timed Race 출발 시각 오전 8시.' },
          { key: 'C', text: '8:30 A.M.', explanation: '5K 출발 시각.' },
          { key: 'D', text: '9:00 A.M.', explanation: '언급 없음.' },
        ],
        answer: 'B',
        formulaTitle: '종목 변경(Half → 10K) → 10K 출발 시각(8:00 A.M.)!',
        threeSecRule: '지문 3(10K) + 지문 1(10K Start 8:00 A.M.) → B 10초 컷!',
        csatTrapNote: '원래 종목 시각(7:15)을 함정 A로 배치하는 단골 연계 문제입니다.',
      },
      {
        id: 'p7-t13-q2',
        number: 197,
        category: '삼중 지문 연계 (변경 기한 준수)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'What is indicated about Mr. Morales’s distance switch request?',
        evidenceSnippets: [
          'switch to a shorter race distance free of charge until October 5',
          'Date: October 1',
        ],
        paraphrases: [
          {
            passageText: 'October 1 ≤ October 5 deadline → free of charge',
            choiceText: 'It meets the October 5 deadline for a free distance downgrade.',
            note: '10월 1일 요청(10월 5일 마감 전) → 무료 변경 가능!',
          },
        ],
        choices: [
          { key: 'A', text: 'It meets the October 5 deadline for a free distance downgrade.', explanation: '정답! 10월 5일 마감 전인 10월 1일에 요청해 무료 변경 대상.' },
          { key: 'B', text: 'He will receive a $30 refund to his credit card.', explanation: '차액 환불 불가(nonrefundable).', isTrap: true },
          { key: 'C', text: 'He must pay a $50 new registration fee.', explanation: '무료 변경 가능.' },
          { key: 'D', text: 'He must pick up his packet on October 18.', explanation: '물품 수령은 10월 16~17일 Pier 4.' },
        ],
        answer: 'A',
        formulaTitle: 'Date: October 1 ≤ October 5 → 무료 변경 가능(A)!',
        threeSecRule: 'October 1 ≤ October 5 → A 10초 컷!',
        csatTrapNote: 'distance downgrade = switch to a shorter race distance!',
      },
      {
        id: 'p7-t13-q3',
        number: 198,
        category: '세부 이유 파악',
        targetSeconds: 35,
        prompt: 'Why is Mr. Morales switching to a shorter race?',
        evidenceSnippets: [
          'I sprained my ankle during a training run two weeks ago.',
        ],
        paraphrases: [
          {
            passageText: 'sprained my ankle during a training run',
            choiceText: 'He suffered a recent running injury.',
            note: 'sprained ankle = running injury',
          },
        ],
        choices: [
          { key: 'A', text: 'He suffered a recent running injury.', explanation: '정답! 2주 전 훈련 중 발목 염좌(sprained ankle = injury).' },
          { key: 'B', text: 'He cannot arrive at Pier 4 by 7:15 A.M.', explanation: '언급 없음.' },
          { key: 'C', text: 'His coworkers are all running the 10K.', explanation: '언급 없음.', isTrap: true },
          { key: 'D', text: 'He wants a $30 partial refund.', explanation: '환불 불가 알고 있음.' },
        ],
        answer: 'A',
        formulaTitle: 'sprained ankle = recent injury',
        threeSecRule: '지문 3 "sprained my ankle" → running injury(A) 5초 컷!',
        csatTrapNote: 'sprain(삐다) → injury(부상)!',
      },
      {
        id: 'p7-t13-q4',
        number: 199,
        category: '세부 금액 확인',
        targetSeconds: 35,
        prompt: 'How much did Mr. Morales pay for the Finisher Photo Package?',
        evidenceSnippets: [
          'Optional Finisher Photo Package: $20.00',
        ],
        paraphrases: [
          {
            passageText: 'Optional Finisher Photo Package: $20.00',
            choiceText: '$20.00',
            note: '지문 2 영수증 확인!',
          },
        ],
        choices: [
          { key: 'A', text: '$20.00', explanation: '정답! 완주 사진 패키지 $20.00.' },
          { key: 'B', text: '$30.00', explanation: 'Half vs 10K 참가비 차액($80 - $50) 함정!', isTrap: true },
          { key: 'C', text: '$80.00', explanation: 'Half Marathon 참가비.' },
          { key: 'D', text: '$100.00', explanation: '총 결제액.' },
        ],
        answer: 'A',
        formulaTitle: '영수증 항목 스캔 → $20.00(A)!',
        threeSecRule: '지문 2 "Finisher Photo Package: $20.00" → A 5초 컷!',
        csatTrapNote: '차액($30)과 사진 패키지($20)를 혼동하지 마세요.',
      },
      {
        id: 'p7-t13-q5',
        number: 200,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'Where can runners pick up their race packets on October 16 and 17?',
        evidenceSnippets: [
          'Race packet pickup is held Friday, October 16, and Saturday, October 17, at Pier 4.',
        ],
        paraphrases: [
          {
            passageText: 'at Pier 4',
            choiceText: 'At Pier 4',
            note: '4번 부두(Pier 4)!',
          },
        ],
        choices: [
          { key: 'A', text: 'At Pier 4', explanation: '정답! 4번 부두(Pier 4).' },
          { key: 'B', text: 'At City Youth Athletics headquarters', explanation: '수익금 수혜 기관일 뿐.', isTrap: true },
          { key: 'C', text: 'At Harbor Bridge West Gate', explanation: '언급 없음.' },
          { key: 'D', text: 'By mail only', explanation: '현장 수령.' },
        ],
        answer: 'A',
        formulaTitle: '장소 스캔(packet pickup) → Pier 4(A)!',
        threeSecRule: '지문 1 마지막 문장 "at Pier 4" → A 5초 컷!',
        csatTrapNote: '삼중 지문 13세트 완주 축하합니다!',
      },
    ],
  },
];
