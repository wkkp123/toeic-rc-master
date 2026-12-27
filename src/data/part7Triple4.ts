import { Part7PassageSet } from '../types/toeic';

export const PART7_TRIPLE_SETS_4: Part7PassageSet[] = [
  {
    id: 'p7-triple-8',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 8: 호텔 연회 패키지 브로슈어 + 예약 확인서 + 행사 변경 요청 이메일',
    docs: [
      {
        label: '지문 1: Banquet Brochure',
        docType: 'Venue Rate Sheet',
        title: 'Bayview Grand Hotel — Corporate Banquet Packages',
        headerMeta: ['www.bayviewgrand.com/events | 20% Service Charge Applies to Food & Beverage'],
        paragraphs: [
          '• Silver Plated Dinner ($68/guest): 3-course seasonal menu + coffee & tea service.',
          '• Gold Gala Dinner ($92/guest): 4-course gourmet menu + welcome sparkling wine + floral centerpieces.',
          '• Ballroom Rental: Harbor Ballroom (up to 180 guests) $1,500 — WAIVED when food & beverage spending exceeds $8,000.',
          'Policy: Final guest counts must be confirmed at least 7 business days before the banquet date.',
        ],
        translation: `• 실버 코스 디너 (1인 $68): 3코스 시즌 메뉴 + 커피 및 차 서비스.
• 골드 갈라 디너 (1인 $92): 4코스 고메 메뉴 + 웰컴 스파클링 와인 + 플로럴 센터피스.
• 볼룸 대관료: 하버 볼룸 (최대 180명) $1,500 — 식음료 지출이 $8,000를 초과하면 면제.
정책: 최종 참석 인원은 연회일 최소 7영업일 전까지 확정해야 합니다.`,
      },
      {
        label: '지문 2: Booking Summary',
        docType: 'Confirmation',
        title: 'Event Booking #BG-5012 — Horizon BioLabs',
        headerMeta: ['Event Date: Friday, December 4 | Venue: Harbor Ballroom'],
        paragraphs: [
          '• Selected Package: Gold Gala Dinner — Initial Estimate: 80 guests ($7,360 food & beverage)',
          '• Harbor Ballroom Rental: $1,500',
          '• Audio-Visual Stage Package: $450',
          'Deposit Paid: $2,500 on October 15',
        ],
        translation: `행사일: 12월 4일 금요일 | 장소: 하버 볼룸 | 예약 #BG-5012 (호라이즌 바이오랩스)
• 선택 패키지: 골드 갈라 디너 — 초기 예상 80명 (식음료 $7,360)
• 하버 볼룸 대관료: $1,500
• 시청각 무대 패키지: $450
선납 계약금: 10월 15일 $2,500 결제 완료`,
      },
      {
        label: '지문 3: Update E-mail',
        docType: 'E-mail',
        title: 'Final Headcount — Booking #BG-5012',
        headerMeta: [
          'From: Rachel Seo <rseo@horizonbiolabs.com>',
          'To: Events Team <events@bayviewgrand.com>',
          'Date: November 18',
          'Subject: Updated Guest Count for December 4 Gala',
        ],
        paragraphs: [
          'Dear Bayview Events Team,',
          'RSVP responses for our December 4 year-end awards gala came in stronger than expected! Our final confirmed headcount is now 95 guests on the Gold Gala Dinner package (including 12 vegetarian entrees).',
          'Since our food and beverage total now surpasses the threshold for complimentary ballroom rental, please confirm that the $1,500 room fee will be removed from our updated invoice. We still require the Audio-Visual Stage Package.',
          'Best regards, Rachel Seo',
        ],
        translation: `베이뷰 이벤트팀께,
12월 4일 연말 시상식 갈라 참석 회신이 예상보다 많이 들어왔습니다! 골드 갈라 디너 패키지 최종 확정 인원은 이제 95명입니다(채식 메인 요리 12명 포함).
이제 식음료 합계가 무료 볼룸 대관 기준을 넘었으므로 수정된 청구서에서 $1,500 대관료가 삭제되는지 확인해 주십시오. 시청각 무대 패키지는 계속 필요합니다.
레이첼 서 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t8-q1',
        number: 186,
        category: '삼중 지문 연계 (식음료 총액 계산)',
        isCrossReference: true,
        targetSeconds: 60,
        prompt: 'What is Horizon BioLabs’ updated food and beverage subtotal (before the 20% service charge)?',
        evidenceSnippets: [
          'Gold Gala Dinner ($92/guest)',
          'final confirmed headcount is now 95 guests on the Gold Gala Dinner package',
        ],
        paraphrases: [
          {
            passageText: '95 guests × $92/guest = $8,740',
            choiceText: '$8,740',
            note: '95 × $92 = 95 × 90($8,550) + 95 × 2($190) = $8,740 (> $8,000 무료 대관 기준 초과)!',
          },
        ],
        choices: [
          { key: 'A', text: '$6,460', explanation: 'Silver($68 × 95) 가격 함정!', isTrap: true },
          { key: 'B', text: '$7,360', explanation: '초기 80명($92 × 80) 금액.' },
          { key: 'C', text: '$8,740', explanation: '정답! 골드 갈라($92) × 95명 = $8,740!' },
          { key: 'D', text: '$9,190', explanation: 'AV 패키지($450)까지 더한 함정!', isTrap: true },
        ],
        answer: 'C',
        formulaTitle: '95 × $92 = (80×92=$7,360) + (15×92=$1,380) = $8,740!',
        threeSecRule: '기존 80명($7,360) + 추가 15명(15×$92=$1,380) = $8,740(C)!',
        csatTrapNote: '기존 금액($7,360)에 추가 15명분($1,380)만 더하면 암산이 훨씬 빠릅니다!',
      },
      {
        id: 'p7-t8-q2',
        number: 187,
        category: '삼중 지문 연계 (대관료 면제 확인)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why will the $1,500 Harbor Ballroom rental fee be waived?',
        evidenceSnippets: [
          'Harbor Ballroom (up to 180 guests) $1,500 — WAIVED when food & beverage spending exceeds $8,000.',
          'food and beverage total now surpasses the threshold for complimentary ballroom rental',
        ],
        paraphrases: [
          {
            passageText: '$8,740 > $8,000 threshold → WAIVED',
            choiceText: 'Updated food and beverage spending exceeds $8,000.',
            note: '95명 × $92 = $8,740 > $8,000 → $1,500 볼룸 대관료 면제!',
          },
        ],
        choices: [
          { key: 'A', text: 'Updated food and beverage spending exceeds $8,000.', explanation: '정답! 식음료 합계가 $8,740로 $8,000 기준을 초과해 대관료 면제.' },
          { key: 'B', text: 'They paid a $2,500 deposit in October.', explanation: '선납 계약금은 면제 조건 아님.', isTrap: true },
          { key: 'C', text: 'They ordered 12 vegetarian entrees.', explanation: '채식 메뉴는 면제 조건 아님.' },
          { key: 'D', text: 'They canceled the Audio-Visual Stage Package.', explanation: 'AV 패키지는 계속 유지.' },
        ],
        answer: 'A',
        formulaTitle: 'WAIVED when F&B > $8,000 + $8,740 → 무료 대관!',
        threeSecRule: '지문 1 "$8,000 초과 시 면제" + $8,740 → A 10초 컷!',
        csatTrapNote: 'surpasses the threshold = exceeds $8,000!',
      },
      {
        id: 'p7-t8-q3',
        number: 188,
        category: '삼중 지문 연계 (마감 준수)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'What is indicated about the timing of Ms. Seo’s headcount update?',
        evidenceSnippets: [
          'Final guest counts must be confirmed at least 7 business days before the banquet date.',
          'Event Date: Friday, December 4',
          'Date: November 18',
        ],
        paraphrases: [
          {
            passageText: 'November 18 to December 4 (12+ business days before) ≥ 7 business days',
            choiceText: 'It was submitted ahead of the seven-business-day deadline.',
            note: '12/4 행사에 11/18 확정(2주 이상 전) → 7영업일 전 마감 준수!',
          },
        ],
        choices: [
          { key: 'A', text: 'It was submitted ahead of the seven-business-day deadline.', explanation: '정답! 12월 4일 행사로부터 2주 이상 전인 11월 18일에 제출.' },
          { key: 'B', text: 'It arrived too late to request vegetarian meals.', explanation: '기한 내 제출.', isTrap: true },
          { key: 'C', text: 'It was sent on the same day the deposit was paid.', explanation: '계약금은 10월 15일.' },
          { key: 'D', text: 'It exceeds the Harbor Ballroom’s 180-guest capacity.', explanation: '95명 ≤ 180명.' },
        ],
        answer: 'A',
        formulaTitle: '3중 날짜 확인: 11/18 제출 vs 12/4 행사 (≥ 7 business days)!',
        threeSecRule: '11/18 → 12/4 (16일 전) → 7영업일 마감 준수(A)!',
        csatTrapNote: '날짜 연계는 항상 3문서의 날짜 3개를 짝지어 확인하세요.',
      },
      {
        id: 'p7-t8-q4',
        number: 189,
        category: '세부 포함 내역 확인',
        targetSeconds: 40,
        prompt: 'What is automatically included in Horizon BioLabs’ chosen dinner package?',
        evidenceSnippets: [
          'Gold Gala Dinner ($92/guest): 4-course gourmet menu + welcome sparkling wine + floral centerpieces.',
        ],
        paraphrases: [
          {
            passageText: 'welcome sparkling wine + floral centerpieces',
            choiceText: 'Table flower arrangements and sparkling wine',
            note: 'floral centerpieces → table flower arrangements',
          },
        ],
        choices: [
          { key: 'A', text: 'Table flower arrangements and sparkling wine', explanation: '정답! Gold Gala Dinner에 welcome sparkling wine + floral centerpieces 포함.' },
          { key: 'B', text: 'Complimentary audio-visual stage lighting', explanation: 'AV 패키지는 별도 $450.', isTrap: true },
          { key: 'C', text: 'A three-course seasonal menu', explanation: '3코스는 Silver 패키지(Gold는 4코스).' },
          { key: 'D', text: 'Waived 20% service charge', explanation: '20% 봉사료 별도 부과.' },
        ],
        answer: 'A',
        formulaTitle: 'floral centerpieces = table flower arrangements',
        threeSecRule: '지문 1 Gold Gala Dinner 줄 확인 → A 10초 컷!',
        csatTrapNote: 'floral centerpieces(테이블 꽃 장식)는 연회 지문 필수 표현입니다.',
      },
      {
        id: 'p7-t8-q5',
        number: 190,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'What special dietary request does Ms. Seo mention in her e-mail?',
        evidenceSnippets: [
          'including 12 vegetarian entrees',
        ],
        paraphrases: [
          {
            passageText: '12 vegetarian entrees',
            choiceText: 'Twelve meatless main dishes',
            note: 'vegetarian entrees = meatless main dishes',
          },
        ],
        choices: [
          { key: 'A', text: 'Twelve meatless main dishes', explanation: '정답! 채식 메인 요리(vegetarian entrees = meatless main dishes) 12인분.' },
          { key: 'B', text: 'Gluten-free desserts for all 95 guests', explanation: '언급 없음.' },
          { key: 'C', text: 'Non-alcoholic sparkling cider instead of wine', explanation: '언급 없음.' },
          { key: 'D', text: 'An extra coffee station for late arrivals', explanation: '언급 없음.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'vegetarian entrees = meatless main dishes',
        threeSecRule: '지문 3 "(including 12 vegetarian entrees)" → A 5초 컷!',
        csatTrapNote: 'entree(미국식 메인 요리) = main dish!',
      },
    ],
  },
  {
    id: 'p7-triple-9',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 9: 기업 건강검진 클리닉 안내 + 예약 확인 문자 + 검진 결과 후속 이메일',
    docs: [
      {
        label: '지문 1: Clinic Brochure',
        docType: 'Medical Guide',
        title: 'MedCore Executive Health — Annual Screening Packages',
        headerMeta: ['Location: Suite 500, Harbor Medical Plaza | Open Mon–Sat 7:00 A.M.–4:00 P.M.'],
        paragraphs: [
          '• Essential Panel ($190): Complete blood count, lipid/cholesterol panel, blood pressure & BMI check (45 mins).',
          '• Comprehensive Executive Panel ($340): All Essential tests + cardiac stress ECG, thyroid panel & 20-min physician consultation (90 mins).',
          'Preparation Instructions: Fast (no food or sweetened beverages) for at least 10 hours prior to your blood draw. Plain water is permitted. Parking in Harbor Medical Garage is validated for 2 hours.',
        ],
        translation: `위치: 하버 메디컬 플라자 500호 | 운영: 월~토 오전 7시~오후 4시
• 기본 패널 ($190): 전혈구 검사, 지질/콜레스테롤 검사, 혈압 및 BMI 측정 (45분).
• 종합 임원 패널 ($340): 기본 전체 항목 + 심장 부하 심전도(ECG), 갑상선 검사 & 의사 20분 상담 (90분).
준비 안내: 채혈 최소 10시간 전부터 금식(음식 및 가당 음료 금지)하십시오. 생수는 허용됩니다. 하버 메디컬 주차장 2시간 무료 주차 인증 제공.`,
      },
      {
        label: '지문 2: Appointment SMS',
        docType: 'Text Message',
        title: 'MedCore Appointment Reminder',
        headerMeta: ['Sent: May 11, 2:00 P.M. | Patient: Kevin Park'],
        paragraphs: [
          'MedCore Reminder: Hi Kevin! Your Comprehensive Executive Panel is confirmed for tomorrow, Tuesday, May 12, at 8:00 A.M. in Suite 500 with Dr. Elena Lin. Please remember to begin fasting by 10:00 P.M. tonight and bring your employer wellness voucher (#WC-209) so your company covers $250 of the package fee.',
        ],
        translation: `메드코어 알림: 케빈 님! 종합 임원 패널 검진이 내일 5월 12일 화요일 오전 8시 500호 엘레나 린 박사님과 확정되었습니다. 오늘 밤 10시까지 금식을 시작하시고 회사에서 패키지 요금 중 $250를 지원받을 수 있도록 직장 웰니스 바우처(#WC-209)를 지참해 주십시오.`,
      },
      {
        label: '지문 3: Follow-Up E-mail',
        docType: 'E-mail',
        title: 'Your May 12 Screening Results Are Ready',
        headerMeta: [
          'From: Dr. Elena Lin <elin@medcorehealth.org>',
          'To: Kevin Park <kpark@crestline.com>',
          'Date: May 15',
          'Subject: Summary & Optional Nutrition Follow-Up',
        ],
        paragraphs: [
          'Dear Mr. Park,',
          'All lab results from your Tuesday morning executive screening have been posted to your secure MedCore patient portal. I am pleased to report that your cardiac ECG and thyroid levels are completely normal.',
          'Your LDL cholesterol is slightly elevated at 138 mg/dL, which is easily manageable through minor dietary adjustments and regular aerobic exercise. I recommend scheduling a complimentary 30-minute video session with our staff dietitian, Maya Chen, within the next month to build a heart-healthy meal plan.',
          'Warm regards, Dr. Elena Lin',
        ],
        translation: `박 님께,
화요일 오전 종합 검진의 모든 검사 결과가 보안 메드코어 환자 포털에 게시되었습니다. 심전도(ECG)와 갑상선 수치가 완전히 정상임을 기쁘게 알려드립니다.
LDL 콜레스테롤이 138 mg/dL로 약간 높은 편이나, 가벼운 식단 조절과 규칙적인 유산소 운동으로 충분히 관리 가능합니다. 심장 건강 식단을 짜기 위해 한 달 이내에 저희 소속 영양사 마야 첸과 무료 30분 화상 상담을 예약하시길 권장합니다.
엘레나 린 박사 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t9-q1',
        number: 191,
        category: '삼중 지문 연계 (본인 부담금 계산)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'How much did Mr. Park pay out of pocket for his May 12 screening after using his employer voucher?',
        evidenceSnippets: [
          'Comprehensive Executive Panel ($340)',
          'Comprehensive Executive Panel is confirmed',
          'employer wellness voucher (#WC-209) so your company covers $250 of the package fee.',
        ],
        paraphrases: [
          {
            passageText: '$340 (Comprehensive Panel) - $250 (Employer Voucher) = $90 out of pocket',
            choiceText: '$90',
            note: '지문 1($340) - 지문 2(회사 바우처 $250 지원) = 본인 부담금 $90!',
          },
        ],
        choices: [
          { key: 'A', text: '$0', explanation: '전액 지원이 아니라 $250 지원.', isTrap: true },
          { key: 'B', text: '$90', explanation: '정답! 종합 임원 패널($340) - 회사 지원($250) = 본인 부담 $90!' },
          { key: 'C', text: '$190', explanation: '기본 패널 정가.' },
          { key: 'D', text: '$250', explanation: '회사 지원액이지 본인 부담금(out of pocket)이 아님!', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: 'out of pocket(본인 부담금) = 총액($340) - 회사 지원($250) = $90!',
        threeSecRule: '$340 - $250 = $90(B)!',
        csatTrapNote: 'out of pocket(자비 부담/본인 부담)은 의료·출장 지문 필수 관용구입니다.',
      },
      {
        id: 'p7-t9-q2',
        number: 192,
        category: '삼중 지문 연계 (종료 시간/주차)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'What is indicated about Mr. Park’s parking at Harbor Medical Garage on May 12?',
        evidenceSnippets: [
          'Comprehensive Executive Panel ($340):',
          '(90 mins).',
          'Parking in Harbor Medical Garage is validated for 2 hours.',
          'Tuesday, May 12, at 8:00 A.M.',
        ],
        paraphrases: [
          {
            passageText: '90-minute appointment ≤ 2-hour validated parking',
            choiceText: 'The two-hour parking validation was long enough to cover his 90-minute appointment.',
            note: '검진 소요시간 90분(1시간 30분) ≤ 2시간 무료 주차 인증!',
          },
        ],
        choices: [
          { key: 'A', text: 'The two-hour parking validation was long enough to cover his 90-minute appointment.', explanation: '정답! 90분 검진은 2시간 무료 주차 인증 범위 내에 충분히 포함됨.' },
          { key: 'B', text: 'He had to pay extra because his exam lasted three hours.', explanation: '90분 소요.', isTrap: true },
          { key: 'C', text: 'Harbor Medical Garage is closed on Tuesdays.', explanation: '월~토 운영.' },
          { key: 'D', text: 'Parking validation is only for Essential Panel patients.', explanation: '전 환자 대상.' },
        ],
        answer: 'A',
        formulaTitle: '90 mins(1.5시간) ≤ 2 hours validated parking!',
        threeSecRule: '90 mins ≤ 2 hours → A 10초 컷!',
        csatTrapNote: 'parking validation(무료 주차 인증)은 병원·쇼핑몰 지문의 단골 표현입니다.',
      },
      {
        id: 'p7-t9-q3',
        number: 193,
        category: '세부 준비 사항 확인',
        targetSeconds: 40,
        prompt: 'What was Mr. Park allowed to consume after 10:00 P.M. on May 11?',
        evidenceSnippets: [
          'Fast (no food or sweetened beverages) for at least 10 hours prior to your blood draw. Plain water is permitted.',
        ],
        paraphrases: [
          {
            passageText: 'Plain water is permitted.',
            choiceText: 'Plain water only',
            note: '음식·가당 음료 금지, 생수(Plain water)만 허용!',
          },
        ],
        choices: [
          { key: 'A', text: 'Plain water only', explanation: '정답! 생수(Plain water)만 허용됨.' },
          { key: 'B', text: 'Sweetened herbal tea', explanation: '가당 음료 금지.', isTrap: true },
          { key: 'C', text: 'Light fruit snacks', explanation: '음식 금지.' },
          { key: 'D', text: 'Nothing at all, including water', explanation: '생수는 허용(Plain water is permitted).' },
        ],
        answer: 'A',
        formulaTitle: 'Fast(금식) + Plain water is permitted → Plain water only(A)!',
        threeSecRule: '지문 1 "Plain water is permitted." → A 5초 컷!',
        csatTrapNote: 'fast가 동사로 쓰이면 "금식하다"라는 뜻입니다.',
      },
      {
        id: 'p7-t9-q4',
        number: 194,
        category: '세부 결과 파악',
        targetSeconds: 40,
        prompt: 'Which test result prompted Dr. Lin to recommend a follow-up session?',
        evidenceSnippets: [
          'Your LDL cholesterol is slightly elevated at 138 mg/dL',
        ],
        paraphrases: [
          {
            passageText: 'LDL cholesterol is slightly elevated',
            choiceText: 'His cholesterol reading was slightly high.',
            note: 'elevated = high',
          },
        ],
        choices: [
          { key: 'A', text: 'His cholesterol reading was slightly high.', explanation: '정답! LDL 콜레스테롤이 약간 높음(slightly elevated).' },
          { key: 'B', text: 'His cardiac ECG showed an irregular rhythm.', explanation: '심전도 완전 정상(completely normal).', isTrap: true },
          { key: 'C', text: 'His thyroid panel was below normal.', explanation: '갑상선 완전 정상.' },
          { key: 'D', text: 'His blood draw had to be repeated.', explanation: '언급 없음.' },
        ],
        answer: 'A',
        formulaTitle: 'slightly elevated = slightly high (의료 지문 동의어)',
        threeSecRule: '지문 3 "LDL cholesterol is slightly elevated" → A 10초 컷!',
        csatTrapNote: 'elevated(높아진/상승한) = high!',
      },
      {
        id: 'p7-t9-q5',
        number: 195,
        category: '세부 인물 파악',
        targetSeconds: 35,
        prompt: 'Who is Maya Chen?',
        evidenceSnippets: [
          'our staff dietitian, Maya Chen',
        ],
        paraphrases: [
          {
            passageText: 'staff dietitian, Maya Chen',
            choiceText: 'A nutrition specialist at MedCore',
            note: 'dietitian = nutrition specialist',
          },
        ],
        choices: [
          { key: 'A', text: 'A nutrition specialist at MedCore', explanation: '정답! 메드코어 소속 영양사(staff dietitian = nutrition specialist).' },
          { key: 'B', text: 'Mr. Park’s supervisor at Crestline', explanation: '메드코어 소속.', isTrap: true },
          { key: 'C', text: 'The receptionist in Suite 500', explanation: '영양사.' },
          { key: 'D', text: 'A cardiologist at another hospital', explanation: '영양사.' },
        ],
        answer: 'A',
        formulaTitle: 'dietitian = nutrition specialist / nutritionist',
        threeSecRule: '지문 3 "staff dietitian, Maya Chen" → A 5초 컷!',
        csatTrapNote: 'dietitian(영양사) = nutrition specialist!',
      },
    ],
  },
  {
    id: 'p7-triple-10',
    part: 'part7',
    setType: '삼중 지문',
    topic: '삼중 지문 10: 사무용 가구 렌탈 카탈로그 + 주문서 + 연장/매입 문의 이메일',
    docs: [
      {
        label: '지문 1: Rental Catalog',
        docType: 'Pricing Sheet',
        title: 'FlexOffice Furniture Rentals — Short-Term Startup Packages',
        headerMeta: ['www.flexoffice-rentals.com | Minimum 3-Month Rental Term'],
        paragraphs: [
          '• Team Pod (4 Desks + 4 Ergonomic Chairs + 1 Storage Credenza): $360/month',
          '• Conference Bundle (10-Person Table + 10 Chairs + Whiteboard): $240/month',
          '• Delivery & Pickup Fee: $150 flat fee (waived on rentals of 6 months or longer).',
          'Rent-to-Own Option: Clients who rent for at least 6 consecutive months may purchase their rented furniture at 50% off the original retail value.',
        ],
        translation: `최소 3개월 대여 약정
• 팀 포드 (책상 4개 + 인체공학 의자 4개 + 수납장 1개): 월 $360
• 회의실 번들 (10인 테이블 + 의자 10개 + 화이트보드): 월 $240
• 배송 및 수거비: $150 정액 (6개월 이상 대여 시 면제).
렌트 후 매입 옵션: 최소 6개월 연속 대여한 고객은 대여 중인 가구를 원래 소매가의 50% 할인가에 매입할 수 있습니다.`,
      },
      {
        label: '지문 2: Rental Agreement',
        docType: 'Contract Summary',
        title: 'Rental Contract #FO-714 — NovaAI Labs',
        headerMeta: ['Start Date: March 1 | Initial Term: 3 Months (March 1 – May 31)'],
        paragraphs: [
          '• 2 × Team Pod ($360/mo each): $720/month',
          '• 1 × Conference Bundle: $240/month',
          '• Monthly Subtotal: $960/month',
          '• One-Time Delivery & Pickup Fee: $150 (Billed on Month 1)',
        ],
        translation: `계약 #FO-714 (노바AI 랩스) | 시작일: 3월 1일 | 초기 약정: 3개월 (3월 1일~5월 31일)
• 팀 포드 2세트 (세트당 월 $360): 월 $720
• 회의실 번들 1세트: 월 $240
• 월 소계: 월 $960
• 1회성 배송 및 수거비: $150 (1개월차 청구)`,
      },
      {
        label: '지문 3: Extension E-mail',
        docType: 'E-mail',
        title: 'Extending Contract #FO-714 — NovaAI Labs',
        headerMeta: [
          'From: Leo Choi, Operations Lead <lchoi@novaailabs.com>',
          'To: Accounts <accounts@flexoffice-rentals.com>',
          'Date: May 15',
          'Subject: 3-Month Extension & Rent-to-Own Question',
        ],
        paragraphs: [
          'Hello FlexOffice Team,',
          'Our seed funding round just closed, and we will be staying in our current incubator suite through the end of August rather than moving out on May 31. We would like to extend Contract #FO-714 for an additional three months (June 1 – August 31) with the exact same furniture.',
          'Because extending brings our continuous rental period to six months, could you confirm whether we will qualify for the 50% buyout option at the end of August—and whether the $150 delivery fee we paid in March can be credited toward our June bill?',
          'Thanks, Leo Choi',
        ],
        translation: `플렉스오피스 팀께,
시드 투자 라운드가 방금 마무리되어 5월 31일에 퇴실하는 대신 8월 말까지 현재 인큐베이터 사무실에 계속 머물기로 했습니다. 계약 #FO-714를 동일한 가구로 3개월(6월 1일~8월 31일) 추가 연장하고자 합니다.
연장하면 연속 대여 기간이 6개월이 되므로, 8월 말에 50% 매입 옵션 자격을 얻게 되는지와 3월에 납부한 $150 배송비를 6월 청구서에서 크레딧으로 차감받을 수 있는지 확인해 주시겠습니까?
레오 최 드림`,
      },
    ],
    questions: [
      {
        id: 'p7-t10-q1',
        number: 196,
        category: '삼중 지문 연계 (매입 자격 충족)',
        isCrossReference: true,
        targetSeconds: 45,
        prompt: 'Why will NovaAI Labs qualify for the Rent-to-Own buyout option at the end of August?',
        evidenceSnippets: [
          'Clients who rent for at least 6 consecutive months may purchase their rented furniture at 50% off',
          'Initial Term: 3 Months (March 1 – May 31)',
          'extend Contract #FO-714 for an additional three months (June 1 – August 31)',
        ],
        paraphrases: [
          {
            passageText: '3 months (Mar–May) + 3 months extension (Jun–Aug) = 6 consecutive months',
            choiceText: 'Its total continuous rental period will reach six months.',
            note: '초기 3개월 + 연장 3개월 = 6개월 연속 대여 조건 충족!',
          },
        ],
        choices: [
          { key: 'A', text: 'Its total continuous rental period will reach six months.', explanation: '정답! 초기 3개월 + 3개월 연장 = 연속 6개월 조건 충족.' },
          { key: 'B', text: 'It rented more than five Team Pods.', explanation: '2세트 대여.' },
          { key: 'C', text: 'It paid a $500 buyout deposit in March.', explanation: '언급 없음.', isTrap: true },
          { key: 'D', text: 'It recently signed a five-year office lease.', explanation: '8월 말까지 연장.' },
        ],
        answer: 'A',
        formulaTitle: '3개월(지문 2) + 3개월 연장(지문 3) = 6개월 연속(지문 1 기준 충족)!',
        threeSecRule: '3 + 3 = 6 consecutive months → A 10초 컷!',
        csatTrapNote: 'buyout option = Rent-to-Own Option!',
      },
      {
        id: 'p7-t10-q2',
        number: 197,
        category: '삼중 지문 연계 (보유 의자 개수)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'How many total chairs is NovaAI Labs currently renting under Contract #FO-714?',
        evidenceSnippets: [
          'Team Pod (4 Desks + 4 Ergonomic Chairs + 1 Storage Credenza)',
          'Conference Bundle (10-Person Table + 10 Chairs + Whiteboard)',
          '2 × Team Pod',
          '1 × Conference Bundle',
        ],
        paraphrases: [
          {
            passageText: '(2 Team Pods × 4 chairs = 8) + (1 Conference Bundle × 10 chairs = 10) = 18 chairs',
            choiceText: '18',
            note: '990 킬러 개수 합산! 팀 포드 2세트(8개) + 회의실 번들 1세트(10개) = 총 18개!',
          },
        ],
        choices: [
          { key: 'A', text: '8', explanation: 'Team Pod 의자만 센 함정!', isTrap: true },
          { key: 'B', text: '14', explanation: 'Team Pod 1세트(4) + Conference(10)로 계산한 함정!', isTrap: true },
          { key: 'C', text: '18', explanation: '정답! (2 × 4 = 8개) + 10개 = 총 18개!' },
          { key: 'D', text: '20', explanation: '계산 오류.' },
        ],
        answer: 'C',
        formulaTitle: '2×Team Pod(2×4=8) + 1×Conference(10) = 18개!',
        threeSecRule: '8 + 10 = 18(C)!',
        csatTrapNote: '2 × Team Pod의 `2 ×`를 놓치면 함정 B(14)에 걸립니다!',
      },
      {
        id: 'p7-t10-q3',
        number: 198,
        category: '삼중 지문 연계 (크레딧 요청 금액)',
        isCrossReference: true,
        targetSeconds: 50,
        prompt: 'If FlexOffice approves Mr. Choi’s credit request for the delivery fee, how much will NovaAI Labs owe for June?',
        evidenceSnippets: [
          'Monthly Subtotal: $960/month',
          'One-Time Delivery & Pickup Fee: $150',
          'whether the $150 delivery fee we paid in March can be credited toward our June bill?',
        ],
        paraphrases: [
          {
            passageText: '$960 (June rent) - $150 (delivery fee credit) = $810',
            choiceText: '$810',
            note: '6월 월 렌탈료($960) - 배송비 크레딧($150) = $810!',
          },
        ],
        choices: [
          { key: 'A', text: '$720', explanation: 'Team Pod 2세트만의 월 렌탈료.' },
          { key: 'B', text: '$810', explanation: '정답! 월 렌탈료($960) - 배송비 크레딧($150) = $810!' },
          { key: 'C', text: '$960', explanation: '크레딧 차감 전 월 렌탈료.', isTrap: true },
          { key: 'D', text: '$1,110', explanation: '차감이 아니라 더한 함정($960 + $150)!', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: '6월 청구액 = $960 - $150(크레딧 차감) = $810!',
        threeSecRule: '$960 - $150 = $810(B)!',
        csatTrapNote: 'credited toward a bill = 청구서에서 차감(뺄셈)!',
      },
      {
        id: 'p7-t10-q4',
        number: 199,
        category: '세부 이유 파악',
        targetSeconds: 40,
        prompt: 'Why is NovaAI Labs extending its stay in the incubator suite?',
        evidenceSnippets: [
          'Our seed funding round just closed, and we will be staying in our current incubator suite through the end of August',
        ],
        paraphrases: [
          {
            passageText: 'seed funding round just closed',
            choiceText: 'The startup recently finished raising investment capital.',
            note: 'seed funding round closed → finished raising investment capital',
          },
        ],
        choices: [
          { key: 'A', text: 'The startup recently finished raising investment capital.', explanation: '정답! 시드 투자 유치가 방금 마무리됨.' },
          { key: 'B', text: 'Its new headquarters is still under construction.', explanation: '언급 없음.', isTrap: true },
          { key: 'C', text: 'FlexOffice offered a 50% discount on monthly rent.', explanation: '50% 할인은 매입가(buyout) 기준.' },
          { key: 'D', text: 'Its team doubled in size in May.', explanation: '동일 가구 유지.' },
        ],
        answer: 'A',
        formulaTitle: 'seed funding round closed = finished raising investment capital',
        threeSecRule: '지문 3 첫 문장 "seed funding round just closed" → A 10초 컷!',
        csatTrapNote: 'funding round closed(투자 유치 완료)!',
      },
      {
        id: 'p7-t10-q5',
        number: 200,
        category: '세부 사실 확인',
        targetSeconds: 35,
        prompt: 'Why did NovaAI Labs have to pay the $150 delivery fee back in March?',
        evidenceSnippets: [
          'Delivery & Pickup Fee: $150 flat fee (waived on rentals of 6 months or longer).',
          'Initial Term: 3 Months (March 1 – May 31)',
        ],
        paraphrases: [
          {
            passageText: 'Initial Term: 3 Months < 6 months minimum for waived fee',
            choiceText: 'Its original rental contract was shorter than six months.',
            note: '초기 계약이 3개월(< 6개월)이어서 면제 대상이 아니었음!',
          },
        ],
        choices: [
          { key: 'A', text: 'Its original rental contract was shorter than six months.', explanation: '정답! 초기 약정이 3개월이라 6개월 이상 무료 배송 조건 미달.' },
          { key: 'B', text: 'It ordered furniture from two different catalogs.', explanation: '언급 없음.' },
          { key: 'C', text: 'It requested weekend delivery.', explanation: '언급 없음.', isTrap: true },
          { key: 'D', text: 'It rented fewer than 10 chairs.', explanation: '18개 대여.' },
        ],
        answer: 'A',
        formulaTitle: '지문 1(6개월 이상 면제) + 지문 2(초기 3개월 약정) → A!',
        threeSecRule: '3 months < 6 months → A 10초 컷!',
        csatTrapNote: '과거에 왜 수수료를 냈는지 묻는 역추적 연계 문제입니다.',
      },
    ],
  },
];
