import { Part6Passage } from '../types/toeic';

export const PART6_BATCH_5: Part6Passage[] = [
  {
    id: 'p6-set-15',
    part: 'part6',
    docType: 'E-mail',
    title: '기업 연례 워크숍 숙박 예약 확정 안내',
    headerMeta: [
      'To: David Kim <dkim@apexanalytics.com>',
      'From: Group Bookings <groups@lakeviewresort.com>',
      'Date: August 19',
      'Subject: Room Block Confirmation — Group #LV-708',
    ],
    body: `Dear Mr. Kim,

Thank you for selecting Lakeview Resort & Spa as the venue for Apex Analytics’ upcoming autumn retreat from October 8 through October 10. We are pleased to confirm that 35 deluxe guest rooms have been reserved under your corporate group block at the [131] rate of $185 per night.

[132]. Individual attendees may book their rooms online using promo code APEX26 or by calling our reservations desk directly no later than September 22.

Please note that any unbooked rooms remaining in your block after September 22 will be released back to the general public. Should your team require additional conference rooms or evening banquet catering, please let me know [133] I can coordinate with our culinary director right away. We look forward to hosting a truly [134] retreat for your colleagues.`,
    translation: `김 님께,
10월 8일부터 10월 10일까지 열리는 에이펙스 애널리틱스의 가을 리트릿 장소로 레이크뷰 리조트 & 스파를 선택해 주셔서 감사합니다. 기업 단체 객실 블록으로 디럭스 객실 35실이 1박 $185의 할인된 요율로 예약 확정되었음을 알려드립니다.
[132] (이 단체 요금에는 매일 아침 조식 뷔페와 피트니스·스파 시설 무료 이용이 포함됩니다.) 개별 참석자는 9월 22일까지 프로모션 코드 APEX26으로 온라인 예약하거나 예약 데스크로 직접 전화해 객실을 예약할 수 있습니다.
9월 22일 이후 블록에 남아 있는 미예약 객실은 일반 고객에게 다시 풀립니다. 추가 회의실이나 저녁 연회 케이터링이 필요하시면 제가 조리 이사와 즉시 조율할 수 있도록 알려주십시오. 동료 여러분께 진정으로 기억에 남는 리트릿을 제공해 드리기를 기대합니다.`,
    questions: [
      {
        id: 'p6-15-131',
        blankNumber: 131,
        category: '분사형 형용사',
        targetSeconds: 12,
        cluePhrases: ['at the', 'rate of $185 per night'],
        choices: [
          { key: 'A', text: 'discount', explanation: '명사/동사.' },
          { key: 'B', text: 'discounted', explanation: '정답! [the discounted rate] = 할인된 요율. 호텔·단체 예약 최빈출 과거분사!' },
          { key: 'C', text: 'discounting', explanation: '요율이 할인하는 주체가 아님.', isTrap: true },
          { key: 'D', text: 'discounts', explanation: '복수 명사.' },
        ],
        answer: 'B',
        formulaTitle: 'at a discounted / reduced / preferential rate',
        threeSecRule: 'at the ___ rate → discounted rate 2초 컷!',
        csatTrapNote: 'discounted rate / reduced price는 예약·견적 지문의 고정 짝꿍입니다.',
      },
      {
        id: 'p6-15-132',
        blankNumber: 132,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['at the [131] rate of $185 per night'],
        choices: [
          {
            key: 'A',
            text: 'This group rate includes daily breakfast buffets and complimentary access to our fitness and spa facilities.',
            explanation: '정답! 앞 문장의 단체 요율($185/박)을 This group rate로 받아 포함 혜택을 설명합니다.',
          },
          {
            key: 'B',
            text: 'Our outdoor tennis courts are closed during winter snowstorms.',
            explanation: '겨울 폭설 테니스장 폐쇄는 10월 리트릿과 무관.',
          },
          {
            key: 'C',
            text: 'All 35 rooms have already been canceled by your accounting office.',
            explanation: '예약 확정 안내와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'The resort was originally built in 1964 by a local architect.',
            explanation: '건립 연도는 객실 예약 절차와 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '지시어(This group rate) ↔ 앞 문장(rate of $185 per night)',
        threeSecRule: '앞 문장($185/night) → This group rate(A)로 직결!',
        csatTrapNote: '지시어 This + 앞 문장 명사(rate)는 문장 삽입의 1초 단서입니다.',
      },
      {
        id: 'p6-15-133',
        blankNumber: 133,
        category: '목적 접속사',
        targetSeconds: 10,
        cluePhrases: ['please let me know', 'I can coordinate with our culinary director'],
        choices: [
          { key: 'A', text: 'so that', explanation: '정답! [so that + S + can + V] = ~할 수 있도록.' },
          { key: 'B', text: 'in order to', explanation: '뒤에 절(I can coordinate) 불가!', isTrap: true },
          { key: 'C', text: 'despite', explanation: '전치사.' },
          { key: 'D', text: 'unless', explanation: '~하지 않는 한.' },
        ],
        answer: 'A',
        formulaTitle: 'let me know + [so that] + I can ~',
        threeSecRule: '빈칸 뒤 [I can coordinate] → so that 2초 컷!',
        csatTrapNote: 'Part 6 이메일 후반부 `let me know so that I can ~` 공식입니다.',
      },
      {
        id: 'p6-15-134',
        blankNumber: 134,
        category: '형용사 어휘',
        targetSeconds: 12,
        cluePhrases: ['hosting a truly', 'retreat for your colleagues'],
        choices: [
          { key: 'A', text: 'memorable', explanation: '정답! [a truly memorable retreat/stay/event] = 진정으로 기억에 남는 리트릿!' },
          { key: 'B', text: 'expired', explanation: '만료된.' },
          { key: 'C', text: 'urgent', explanation: '긴급한.' },
          { key: 'D', text: 'vacant', explanation: '비어 있는.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'a memorable / enjoyable / productive + retreat / stay / event',
        threeSecRule: '리조트 행사 마무리 인사 + a truly ___ retreat → memorable 2초 컷!',
        csatTrapNote: 'memorable(기억에 남는)은 호텔·이벤트 감사/초대 메일 단골 형용사입니다.',
      },
    ],
  },
  {
    id: 'p6-set-16',
    part: 'part6',
    docType: 'Notice',
    title: '사내 사원증 분실 및 재발급 정책 개정 공지',
    headerMeta: ['SECURITY POLICY UPDATE — ORION CAMPUS', 'Effective: June 1'],
    body: `To maintain strict access control across our research laboratories, Orion BioTech is updating its security badge replacement procedure starting June 1. Any employee who misplaces their access card must report the loss to Campus Security [135] 24 hours so the missing badge can be deactivated immediately.

Replacement cards are issued at the North Gate Security Office Monday through Friday. While the first replacement card is provided free of charge, subsequent replacements within the same calendar year will [136] a $20 administrative fee.

[137]. Employees who temporarily forget their badge at home may borrow a single-day visitor pass from the lobby reception desk upon [138] a valid government-issued photo ID.`,
    translation: `연구실 전반의 엄격한 출입 통제를 유지하기 위해 오리온 바이오텍은 6월 1일부터 보안 배지 재발급 절차를 개정합니다. 출입 카드를 분실한 직원은 분실된 배지를 즉시 비활성화할 수 있도록 24시간 이내에 캠퍼스 보안실에 신고해야 합니다.
교체 카드는 월요일부터 금요일까지 북문 보안 사무소에서 발급됩니다. 첫 번째 재발급은 무료로 제공되지만, 같은 연도 내 추가 재발급 시에는 $20의 행정 수수료가 부과됩니다.
[137] (이 수수료는 분실 신고가 승인되면 다음 급여에서 자동으로 공제됩니다.) 배지를 집에 일시적으로 두고 온 직원은 유효한 정부 발급 신분증을 제시하면 로비 안내 데스크에서 1일 방문자 패스를 대여할 수 있습니다.`,
    questions: [
      {
        id: 'p6-16-135',
        blankNumber: 135,
        category: '기간 전치사',
        targetSeconds: 10,
        cluePhrases: ['report the loss to Campus Security', '24 hours'],
        choices: [
          { key: 'A', text: 'within', explanation: '정답! [within 24 hours] = 24시간 이내에!' },
          { key: 'B', text: 'until', explanation: '시점 앞(숫자 기간 불가)!', isTrap: true },
          { key: 'C', text: 'during', explanation: '숫자 기간 앞 불가.' },
          { key: 'D', text: 'since', explanation: '완료시제.' },
        ],
        answer: 'A',
        formulaTitle: 'within + 24 hours / 7 days / 30 days',
        threeSecRule: '숫자 기간(24 hours) 앞 → within 2초 컷!',
        csatTrapNote: 'report ~ within 24 hours는 보안/사고 공지문 고정 표현입니다.',
      },
      {
        id: 'p6-16-136',
        blankNumber: 136,
        category: '비즈니스 동사 어휘',
        targetSeconds: 12,
        cluePhrases: ['subsequent replacements', 'a $20 administrative fee'],
        choices: [
          { key: 'A', text: 'incur', explanation: '정답! [incur a $20 administrative fee] = $20의 행정 수수료를 발생시키다(부과되다)!' },
          { key: 'B', text: 'reside', explanation: '거주하다.' },
          { key: 'C', text: 'comply', explanation: '준수하다.' },
          { key: 'D', text: 'attend', explanation: '참석하다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'incur + a $20 administrative fee / charge',
        threeSecRule: '목적어(a $20 administrative fee) → incur 2초 컷!',
        csatTrapNote: 'incur + fee는 단어장에 정리해 둔 990 최빈출 조합입니다.',
      },
      {
        id: 'p6-16-137',
        blankNumber: 137,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['a $20 administrative fee.'],
        choices: [
          {
            key: 'A',
            text: 'This fee will be deducted automatically from your next paycheck once the replacement is issued.',
            explanation: '정답! 앞 문장의 "$20 administrative fee"를 지시어 "This fee"로 정확히 받아 결제 방식을 안내합니다!',
          },
          {
            key: 'B',
            text: 'The cafeteria will serve vegetarian chili every Wednesday.',
            explanation: '구내식당 메뉴는 보안 배지와 무관.',
          },
          {
            key: 'C',
            text: 'All security gates will remain unlocked on weekends.',
            explanation: '엄격한 출입 통제 목적과 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Annual flu shots are offered in the third-floor clinic.',
            explanation: '독감 접종은 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '지시어(This fee) ↔ 앞 문장(a $20 administrative fee)',
        threeSecRule: '앞 문장 끝($20 administrative fee) → This fee(A) 10초 컷!',
        csatTrapNote: '지시어 This fee처럼 앞 문장의 마지막 명사를 그대로 받는 보기가 90% 정답입니다.',
      },
      {
        id: 'p6-16-138',
        blankNumber: 138,
        category: '전치사 + 동명사 어휘',
        targetSeconds: 15,
        cluePhrases: ['upon', 'a valid government-issued photo ID'],
        choices: [
          { key: 'A', text: 'presenting', explanation: '정답! [upon presenting + 신분증/영수증] = 유효한 신분증을 제시하면!' },
          { key: 'B', text: 'present', explanation: '전치사 upon 뒤에는 동명사(-ing) 필수!', isTrap: true },
          { key: 'C', text: 'presented', explanation: '뒤에 목적어(a valid photo ID)가 있으므로 능동 동명사 presenting 필수!' },
          { key: 'D', text: 'presentation', explanation: '뒤에 명사 목적어(a valid ID)를 바로 못 받음(of 필요).' },
        ],
        answer: 'A',
        formulaTitle: 'upon + [동명사 -ing(presenting / showing / receiving)] + 명사 목적어',
        threeSecRule: '전치사 upon + 빈칸 + 목적어(a valid photo ID) → 동명사 presenting 3초 컷!',
        csatTrapNote: '전치사 뒤 명사 목적어가 이어지면 순수명사(D)가 아니라 동명사(A)가 정답입니다!',
      },
    ],
  },
  {
    id: 'p6-set-17',
    part: 'part6',
    docType: 'Advertisement',
    title: '프리미엄 무선 진공청소기 신제품 출시 광고',
    headerMeta: ['AEROFLOW HOME APPLIANCES', 'Introducing the AeroFlow X7 Cordless Vacuum'],
    body: `Say goodbye to heavy cords and weak suction. The all-new AeroFlow X7 combines a featherlight aluminum frame with a next-generation brushless motor that delivers twice the cleaning power of conventional stick vacuums. Its swappable lithium battery provides up to 75 minutes of uninterrupted runtime on a single [139].

Engineered with a five-stage HEPA filtration system, the X7 captures 99.97 percent of microscopic dust and pet dander, making it an ideal choice for households with allergy sufferers. [140].

To celebrate our spring launch, customers who order directly from www.aeroflowhome.com before May 15 will receive a complimentary motorized upholstery brush [141] a three-year extended motor warranty. Try the AeroFlow X7 risk-free for 45 days; if you are not completely [142], return it for a full refund with prepaid shipping.`,
    translation: `무거운 전선과 약한 흡입력에 작별을 고하세요. 완전히 새로워진 에어로플로우 X7은 초경량 알루미늄 프레임과 기존 스틱 청소기의 두 배 흡입력을 제공하는 차세대 브러시리스 모터를 결합했습니다. 교체형 리튬 배터리는 1회 충전으로 최대 75분간 중단 없는 작동 시간을 제공합니다.
5단계 헤파 필터 시스템으로 설계된 X7은 초미세먼지와 반려동물 비듬을 99.97% 포집하여 알레르기 환자가 있는 가정에 이상적인 선택입니다. [140] (게다가 원터치 먼지통 비우기 설계 덕분에 먼지에 손을 대지 않고도 몇 초 만에 비울 수 있습니다.)
봄 출시를 기념해 5월 15일 전에 공식 웹사이트에서 직접 주문하는 고객께는 3년 연장 모터 보증뿐만 아니라 무료 전동 침구 브러시도 드립니다. 에어로플로우 X7을 45일간 부담 없이 체험해 보시고, 완전히 만족하지 못하시면 선불 반품 배송으로 전액 환불받으십시오.`,
    questions: [
      {
        id: 'p6-17-139',
        blankNumber: 139,
        category: '가전 필수 콜로케이션',
        targetSeconds: 12,
        cluePhrases: ['75 minutes of uninterrupted runtime on a single'],
        choices: [
          { key: 'A', text: 'charge', explanation: '정답! [on a single charge] = 1회 충전으로! 무선 전자기기 지문 고정 표현!' },
          { key: 'B', text: 'invoice', explanation: '청구서.' },
          { key: 'C', text: 'refund', explanation: '환불.' },
          { key: 'D', text: 'receipt', explanation: '영수증.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'on a single charge (1회 충전으로 — 배터리/무선기기 고정 표현)',
        threeSecRule: 'battery + 75 minutes + on a single ___ → charge 2초 컷!',
        csatTrapNote: 'charge는 "요금" 외에 배터리 문맥에서 "충전"으로 Part 7 제품 광고에 자주 나옵니다.',
      },
      {
        id: 'p6-17-140',
        blankNumber: 140,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['captures 99.97 percent of microscopic dust and pet dander'],
        choices: [
          {
            key: 'A',
            text: 'In addition, its one-touch dustbin lets you empty collected debris in seconds without ever touching dirt.',
            explanation: '정답! 앞 문장의 HEPA 필터 먼지 포집 기능에 In addition으로 위생적인 먼지통 비우기 기능을 추가합니다.',
          },
          {
            key: 'B',
            text: 'Our regional service center in Dallas is hiring certified electricians.',
            explanation: '채용 안내는 제품 광고와 무관.',
          },
          {
            key: 'C',
            text: 'However, the vacuum cannot be used on hardwood floors or carpets.',
            explanation: '제품 홍보 광고와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Quarterly shareholder dividends will be distributed in June.',
            explanation: '배당금 안내는 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '제품 장점1(HEPA 필터) + In addition + 제품 장점2(원터치 먼지통)!',
        threeSecRule: '제품 장점 나열 문맥 → In addition으로 위생 기능 추가(A) 10초 컷!',
        csatTrapNote: '제품 광고 문장 삽입은 긍정적 기능 추가(In addition / Moreover) 보기가 정답입니다.',
      },
      {
        id: 'p6-17-141',
        blankNumber: 141,
        category: '등위/추가 전치사구',
        targetSeconds: 12,
        cluePhrases: ['a complimentary motorized upholstery brush', 'a three-year extended motor warranty'],
        choices: [
          { key: 'A', text: 'as well as', explanation: '정답! [A as well as B] = B뿐만 아니라 A도 (혜택 2가지 병렬 연결)!' },
          { key: 'B', text: 'instead of', explanation: '대신에(혜택 중 하나를 포기하는 문맥 아님).', isTrap: true },
          { key: 'C', text: 'despite', explanation: '~에도 불구하고.' },
          { key: 'D', text: 'unless', explanation: '접속사.' },
        ],
        answer: 'A',
        formulaTitle: '혜택 A + [as well as] + 혜택 B',
        threeSecRule: '무료 브러시 + 3년 보증(혜택 2개 나열) → as well as 2초 컷!',
        csatTrapNote: 'as well as는 명사구와 명사구를 잇는 토익 최빈출 연결 표현입니다.',
      },
      {
        id: 'p6-17-142',
        blankNumber: 142,
        category: '감정 과거분사',
        targetSeconds: 10,
        cluePhrases: ['if you are not completely', ', return it for a full refund'],
        choices: [
          { key: 'A', text: 'satisfy', explanation: '동사.' },
          { key: 'B', text: 'satisfied', explanation: '정답! [if you are not completely satisfied] = 완전히 만족하지 못하시면(사람 주어 you)!' },
          { key: 'C', text: 'satisfying', explanation: '사물 수식(a satisfying result). 사람 주어 you 불가!', isTrap: true },
          { key: 'D', text: 'satisfaction', explanation: '명사.' },
        ],
        answer: 'B',
        formulaTitle: 'if you are not completely [satisfied] (환불 보장 광고 고정 표현)',
        threeSecRule: '주어가 you(사람) + 환불 보장 → satisfied 2초 컷!',
        csatTrapNote: 'satisfy 4형제(satisfied 사람 / satisfying 사물 / satisfactory 만족스러운) 구분!',
      },
    ],
  },
];
