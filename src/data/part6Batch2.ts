import { Part6Passage } from '../types/toeic';

export const PART6_BATCH_2: Part6Passage[] = [
  {
    id: 'p6-set-3',
    part: 'part6',
    docType: 'Memo',
    title: '사내 하이브리드 근무제 개편 안내',
    headerMeta: [
      'TO: All Headquarters Staff',
      'FROM: Executive Leadership Team',
      'DATE: January 12',
      'SUBJECT: Updated Hybrid Work Policy',
    ],
    body: `Starting February 1, Solis Analytics will transition to a revised hybrid work schedule designed to balance team collaboration with individual flexibility. Under the new framework, full-time employees will be required to work on-site [131] Tuesday through Thursday, while Mondays and Fridays will remain optional remote days.

[132]. Department heads will coordinate shared desk reservations through the internal booking app to guarantee that every team has adequate workspace on peak attendance days.

In addition, the company will provide a one-time $400 stipend to help staff upgrade their home-office setups. Employees who wish to claim this allowance must upload itemized receipts to the HR portal [133] March 31. Any questions regarding eligibility or desk assignments should be directed [134] your respective division manager.`,
    translation: `2월 1일부터 솔리스 애널리틱스는 팀 협업과 개인 유연성의 균형을 맞추기 위해 개정된 하이브리드 근무 일정으로 전환합니다. 새 체계에서는 정규직 직원이 화요일부터 목요일까지 사무실에 출근해야 하며, 월요일과 금요일은 선택적 재택근무일로 유지됩니다.
[132] (이러한 변화는 지난해 직원 설문조사에서 대면 브레인스토밍 시간이 더 필요하다는 의견을 반영한 것입니다.) 부서장들은 피크 출근일에 모든 팀이 충분한 업무 공간을 확보할 수 있도록 사내 예약 앱으로 공유 좌석 예약을 조율할 것입니다.
또한 회사는 직원들의 재택근무 환경 개선을 돕기 위해 1회성 400달러 지원금을 제공합니다. 이 수당을 신청하려는 직원은 3월 31일까지 항목별 영수증을 HR 포털에 업로드해야 합니다. 자격 요건이나 좌석 배정에 관한 문의는 각 부서장에게 전달해 주십시오.`,
    questions: [
      {
        id: 'p6-3-131',
        blankNumber: 131,
        category: '전치사/부사 자리',
        targetSeconds: 15,
        cluePhrases: ['work on-site', 'Tuesday through Thursday'],
        choices: [
          { key: 'A', text: 'from', explanation: '정답! [from A through B] = A부터 B까지(포함). 화요일부터 목요일까지!' },
          { key: 'B', text: 'between', explanation: 'between A and B 구조여야 하는데 through가 왔으므로 탈락.', isTrap: true },
          { key: 'C', text: 'within', explanation: '기간 이내에. 요일 범위(Tuesday through Thursday)와 결합 불가.' },
          { key: 'D', text: 'since', explanation: '~이래로. 미래 일정과 불일치.' },
        ],
        answer: 'A',
        formulaTitle: 'from A through/to B vs between A and B',
        threeSecRule: '뒤에 through가 왔습니다! between은 반드시 and와 짝을 이루므로 from 2초 컷!',
        csatTrapNote: 'from A to B뿐 아니라 미국식 토익에서는 from A through B(B 포함)가 매우 자주 나옵니다.',
      },
      {
        id: 'p6-3-132',
        blankNumber: 132,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['revised hybrid work schedule', 'Department heads will coordinate shared desk reservations'],
        choices: [
          {
            key: 'A',
            text: 'This adjustment reflects feedback from last year’s survey requesting more in-person collaboration.',
            explanation: '정답! 앞 문단의 새 하이브리드 정책(This adjustment)의 배경을 설명하며 자연스럽게 문단을 엽니다.',
          },
          {
            key: 'B',
            text: 'The cafeteria will discontinue its breakfast menu beginning next Friday.',
            explanation: '구내식당 메뉴 중단은 하이브리드 근무 정책과 무관.',
          },
          {
            key: 'C',
            text: 'Therefore, all remote work privileges have been permanently revoked.',
            explanation: '월·금은 재택 가능이라고 했으므로 영구 폐지는 모순.',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Annual parking permits can be renewed at the security booth.',
            explanation: '주차권 갱신은 책상 예약 흐름과 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '지시어(This adjustment)로 앞 문단 정책을 정확히 받기',
        threeSecRule: '앞 문단(새 하이브리드 일정) → This adjustment(A)로 배경 연결! C는 앞 내용과 정면 모순.',
        csatTrapNote: '지시어 This + 명사(adjustment, change, policy)가 보이면 앞 문단의 핵심 소재와 1:1 매칭되는지 확인하세요.',
      },
      {
        id: 'p6-3-133',
        blankNumber: 133,
        category: '마감 시간 전치사',
        targetSeconds: 12,
        cluePhrases: ['must upload itemized receipts', 'March 31'],
        choices: [
          { key: 'A', text: 'by', explanation: '정답! 영수증 업로드 완료 마감 기한(March 31) 앞에는 by!' },
          { key: 'B', text: 'until', explanation: '상태 지속. 업로드 완료 동작과 결합 불가.', isTrap: true },
          { key: 'C', text: 'during', explanation: '특정 날짜 앞 불가.' },
          { key: 'D', text: 'at', explanation: '시각 앞.' },
        ],
        answer: 'A',
        formulaTitle: 'upload / submit + by + 마감 날짜',
        threeSecRule: 'upload(완료 동작) + March 31(날짜) → 마감 전치사 by 2초 컷!',
        csatTrapNote: 'Part 5에서 익힌 by vs until 공식이 Part 6에서도 똑같이 적용됩니다.',
      },
      {
        id: 'p6-3-134',
        blankNumber: 134,
        category: '동사+전치사 짝꿍',
        targetSeconds: 15,
        cluePhrases: ['should be directed', 'your respective division manager'],
        choices: [
          { key: 'A', text: 'to', explanation: '정답! [be directed to + 담당자/부서] = ~에게 전달되다(문의하다).' },
          { key: 'B', text: 'with', explanation: 'direct A to B 구조.' },
          { key: 'C', text: 'for', explanation: '전치사 불일치.', isTrap: true },
          { key: 'D', text: 'from', explanation: '문의가 부서장"에게" 가야 하므로 from은 반대.' },
        ],
        answer: 'A',
        formulaTitle: 'Questions should be directed to + 담당자 (이메일 끝맺음 공식)',
        threeSecRule: 'be directed + to + 사람/부서 → 토익 공지문 마지막 문장 고정 패턴!',
        csatTrapNote: 'direct A to B의 수동태 [be directed to B]는 이메일/메모 끝부분에 단골 출제됩니다.',
      },
    ],
  },
  {
    id: 'p6-set-4',
    part: 'part6',
    docType: 'Letter',
    title: '호텔 리워드 멤버십 등급 승급 축하 서신',
    headerMeta: ['GRAND HARBOR HOTELS & RESORTS', 'April 5', 'Dear Mr. Alvarez,'],
    body: `Congratulations on reaching Platinum status in the Grand Harbor Rewards program! Your loyalty over the past twelve months has earned you our highest tier of membership, along with an [135] suite of travel privileges.

As a Platinum member, you will automatically receive complimentary room upgrades whenever available, guaranteed 4:00 P.M. late checkout, and access to our private executive lounges at all 45 international properties. [136].

Your new digital membership card is already active in the Grand Harbor mobile app. Simply [137] your member ID when booking directly through our website or reservation hotline to ensure your benefits are applied. We look forward to [138] you on your next stay.`,
    translation: `알바레즈 님께,
그랜드 하버 리워드 프로그램에서 플래티넘 등급을 달성하신 것을 축하드립니다! 지난 12개월간의 성원에 힘입어 최고 등급 멤버십과 함께 독점적인 여행 혜택을 누리시게 되었습니다.
플래티넘 회원께서는 객실 가능 시 무료 업그레이드, 오후 4시 레이트 체크아웃 보장, 전 세계 45개 지점의 이그제큐티브 라운지 이용 혜택이 자동 적용됩니다. [136] (또한 숙박 1달러당 포인트 적립률이 기존보다 50% 추가로 제공됩니다.)
새 디지털 멤버십 카드는 그랜드 하버 모바일 앱에서 이미 활성화되어 있습니다. 웹사이트나 예약 전용 회선으로 직접 예약하실 때 회원 ID를 입력하시기만 하면 혜택이 적용됩니다. 다음 투숙 때 다시 뵙기를 고대하겠습니다.`,
    questions: [
      {
        id: 'p6-4-135',
        blankNumber: 135,
        category: '형용사 어휘',
        targetSeconds: 15,
        cluePhrases: ['highest tier of membership, along with an', 'suite of travel privileges'],
        choices: [
          { key: 'A', text: 'exclusive', explanation: '정답! 최고 등급 회원에게 주어지는 "독점적인(exclusive)" 혜택 모음.' },
          { key: 'B', text: 'expired', explanation: '만료된. 부정적 문맥.' },
          { key: 'C', text: 'urgent', explanation: '긴급한. 여행 혜택과 무관.' },
          { key: 'D', text: 'identical', explanation: '동일한. 최고 등급만의 차별화된 혜택 문맥과 반대.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: '최고 등급/VIP 문맥 + an ___ suite of privileges → exclusive',
        threeSecRule: '관사 an + 모음 시작 형용사 + VIP 혜택 문맥 → exclusive(독점적인) 3초 컷!',
        csatTrapNote: 'exclusive를 "배타적인"으로만 알면 부정적으로 느껴지지만, 토익 비즈니스 영어에서는 "고급의/독점적인/회원 전용의"라는 최고의 칭찬 형용사입니다.',
      },
      {
        id: 'p6-4-136',
        blankNumber: 136,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['complimentary room upgrades', 'access to our private executive lounges'],
        choices: [
          {
            key: 'A',
            text: 'Furthermore, you will earn 50 percent bonus points on every eligible stay.',
            explanation: '정답! 앞 문장의 플래티넘 혜택 3가지에 Furthermore로 4번째 혜택(50% 보너스 포인트)을 자연스럽게 추가합니다.',
          },
          {
            key: 'B',
            text: 'Please return your room key to the front desk before noon.',
            explanation: '오후 4시 레이트 체크아웃 보장과 모순.',
            isTrap: true,
          },
          {
            key: 'C',
            text: 'Our downtown branch is currently hiring front-desk receptionists.',
            explanation: '직원 채용은 고객 멤버십 승급 편지와 무관.',
          },
          {
            key: 'D',
            text: 'Membership points cannot be redeemed during national holidays.',
            explanation: '긍정적 축하 편지 흐름에 갑작스러운 제한 조건 부적합.',
          },
        ],
        answer: 'A',
        formulaTitle: '혜택 나열 뒤 빈칸 = Furthermore / In addition + 추가 혜택',
        threeSecRule: '앞 문장이 플래티넘 혜택 나열 → Furthermore로 보너스 포인트 혜택을 이어주는 A가 정답!',
        csatTrapNote: 'B처럼 앞 문장의 수치(4:00 P.M. checkout)와 슬쩍 충돌하는 모순 보기를 빠르게 걸러내세요.',
      },
      {
        id: 'p6-4-137',
        blankNumber: 137,
        category: '명령문 동사 어휘',
        targetSeconds: 15,
        cluePhrases: ['Simply', 'your member ID when booking'],
        choices: [
          { key: 'A', text: 'enter', explanation: '정답! 예약 시 회원 ID를 "입력하다(enter)" — 웹사이트/전화 예약 문맥 최빈출.' },
          { key: 'B', text: 'cancel', explanation: '취소하다.' },
          { key: 'C', text: 'depart', explanation: '자동사.' },
          { key: 'D', text: 'postpone', explanation: '연기하다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'Simply + 동사원형(enter / provide / present) + ID/code',
        threeSecRule: '명령문 + 목적어(your member ID) + when booking → enter(입력하다) 3초 컷!',
        csatTrapNote: 'Simply 뒤에는 명령문 동사원형이 옵니다. enter / provide / mention your ID는 토익 단골 표현입니다.',
      },
      {
        id: 'p6-4-138',
        blankNumber: 138,
        category: '전치사 to + 동명사',
        targetSeconds: 12,
        cluePhrases: ['We look forward to', 'you on your next stay'],
        choices: [
          { key: 'A', text: 'welcome', explanation: 'to부정사 착각 함정! look forward to의 to는 전치사입니다!', isTrap: true },
          { key: 'B', text: 'welcoming', explanation: '정답! [look forward to + 동명사(-ing)] = ~하기를 고대하다.' },
          { key: 'C', text: 'welcomed', explanation: '과거분사 불가.' },
          { key: 'D', text: 'welcomes', explanation: '동사 불가.' },
        ],
        answer: 'B',
        formulaTitle: 'look forward to / be committed to / contribute to + 동명사(-ing)',
        threeSecRule: 'look forward to 발견 → 무조건 -ing(welcoming) 2초 컷!',
        csatTrapNote: '전치사 to 뒤 동명사 공식(look forward to -ing, object to -ing, be dedicated to -ing)은 1초 반사신경으로 만드세요.',
      },
    ],
  },
  {
    id: 'p6-set-5',
    part: 'part6',
    docType: 'Article',
    title: '지역 유기농 베이커리 해외 수출 성공 기사',
    headerMeta: ['LOCAL BUSINESS SPOTLIGHT — PORTLAND CHRONICLE', 'July 19'],
    body: `What began seven years ago as a single neighborhood bakery has grown into one of the Pacific Northwest’s fastest-expanding specialty food brands. Hearthstone Artisan Bakery announced yesterday that its line of gluten-free crackers will soon be [139] in more than 600 supermarkets across Japan and South Korea.

Founder Maya Lindqvist attributes the company’s rapid growth to its insistence on locally sourced grains and transparent ingredient labeling. "[140]," she explained during a press briefing at the firm’s newly opened packaging plant.

To handle the surge in overseas orders, Hearthstone recently invested $1.8 million in automated baking ovens that double daily output without [141] texture or flavor. The expansion is expected to create 45 full-time production jobs in the Portland area [142] the end of the year.`,
    translation: `7년 전 작은 동네 빵집으로 시작했던 곳이 태평양 북서부에서 가장 빠르게 성장하는 스페셜티 식품 브랜드 중 하나로 성장했습니다. 하스스톤 아티잔 베이커리는 자사의 글루텐 프리 크래커 제품군이 곧 일본과 한국의 600개 이상 슈퍼마켓에서 판매될 예정이라고 어제 발표했습니다.
창립자 마야 린드크비스트는 회사의 빠른 성장 비결로 지역 조달 곡물과 투명한 성분 표시를 꼽았습니다. "[140] (오늘날 소비자들은 자신의 음식이 정확히 어디서 왔는지 알고 싶어 합니다.)"라고 그녀는 새로 문을 연 포장 공장의 기자회견에서 설명했습니다.
해외 주문 급증을 처리하기 위해 하스스톤은 식감이나 풍미를 해치지 않으면서 일일 생산량을 두 배로 늘리는 자동화 베이킹 오븐에 최근 180만 달러를 투자했습니다. 이번 확장으로 연말 이전에 포틀랜드 지역에 45개의 정규 생산직 일자리가 창출될 것으로 예상됩니다.`,
    questions: [
      {
        id: 'p6-5-139',
        blankNumber: 139,
        category: '수동태 어휘',
        targetSeconds: 15,
        cluePhrases: ['its line of gluten-free crackers will soon be', 'in more than 600 supermarkets'],
        choices: [
          { key: 'A', text: 'stocked', explanation: '정답! [be stocked in + 매장/슈퍼마켓] = 매장에 진열·판매되다(입고되다).' },
          { key: 'B', text: 'attended', explanation: '참석되다.' },
          { key: 'C', text: 'retired', explanation: '은퇴하다.' },
          { key: 'D', text: 'hired', explanation: '고용되다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'be stocked / carried / sold + in supermarkets/stores',
        threeSecRule: '주어가 크래커 제품군(crackers) + in 600 supermarkets → 입고·판매되다(stocked) 3초 컷!',
        csatTrapNote: 'stock은 명사(주식/재고)뿐 아니라 동사로 "(매장에 상품을) 구비하다/입고하다"로 토익 유통 지문에 자주 나옵니다.',
      },
      {
        id: 'p6-5-140',
        blankNumber: 140,
        category: '문장 삽입 (인용문)',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['insistence on locally sourced grains and transparent ingredient labeling'],
        choices: [
          {
            key: 'A',
            text: 'Today’s shoppers want to know exactly where their food comes from.',
            explanation: '정답! 앞 문장의 "지역 조달 곡물과 투명한 성분 표시"를 창립자 인터뷰 인용문으로 정확히 부연 설명합니다.',
          },
          {
            key: 'B',
            text: 'Unfortunately, wheat harvests declined sharply last autumn.',
            explanation: '급성장 축하 기사 흐름과 맞지 않는 부정적 내용.',
            isTrap: true,
          },
          {
            key: 'C',
            text: 'Our downtown cafe will be closed every Monday for repainting.',
            explanation: '해외 수출·투명한 성분 표시와 무관.',
          },
          {
            key: 'D',
            text: 'Shipping containers must be inspected by customs officers.',
            explanation: '앞 문장의 성분 표시(ingredient labeling)와 단절.',
          },
        ],
        answer: 'A',
        formulaTitle: '따옴표 인용문 삽입 = 바로 앞 문장 핵심 키워드의 패러프레이징!',
        threeSecRule: '앞 문장(locally sourced grains + transparent labeling) ↔ 인용문(where their food comes from, A) 완벽 호응!',
        csatTrapNote: '기사 지문의 인용문 빈칸은 100% 바로 앞 문장 주장을 인터뷰어 말투로 바꿔 쓴 것입니다.',
      },
      {
        id: 'p6-5-141',
        blankNumber: 141,
        category: '전치사 + 동명사 어휘',
        targetSeconds: 18,
        cluePhrases: ['double daily output without', 'texture or flavor'],
        choices: [
          { key: 'A', text: 'compromising', explanation: '정답! [without compromising quality/flavor/safety] = 품질/풍미를 해치지 않고. 토익 최빈출 표현!' },
          { key: 'B', text: 'complying', explanation: '자동사(comply with).' },
          { key: 'C', text: 'resembling', explanation: '닮다.' },
          { key: 'D', text: 'celebrating', explanation: '축하하다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'without compromising + quality / safety / flavor (품질 저하 없이)',
        threeSecRule: 'without + ___ + texture or flavor → 토익 고정 콜로케이션 without compromising 3초 컷!',
        csatTrapNote: 'compromise가 "타협하다" 외에 타동사로 "(품질·안전을) 손상시키다/훼손하다"로 쓰이는 것을 꼭 기억하세요.',
      },
      {
        id: 'p6-5-142',
        blankNumber: 142,
        category: '시간 전치사',
        targetSeconds: 15,
        cluePhrases: ['create 45 full-time production jobs', 'the end of the year'],
        choices: [
          { key: 'A', text: 'before', explanation: '정답! 연말 이전에(before the end of the year) 45개 일자리 창출 예상.' },
          { key: 'B', text: 'while', explanation: '접속사. 명사구(the end of the year) 앞 불가.', isTrap: true },
          { key: 'C', text: 'among', explanation: '셋 이상 사이에.' },
          { key: 'D', text: 'across', explanation: '공간 가로질러.' },
        ],
        answer: 'A',
        formulaTitle: 'before / by + the end of the year (명사구 앞 전치사)',
        threeSecRule: '명사구(the end of the year) 앞 시간 전치사 → before 2초 컷!',
        csatTrapNote: 'while은 접속사라 명사구 앞에 절대 못 온다는 것만 기억해도 오답을 바로 지울 수 있습니다.',
      },
    ],
  },
  {
    id: 'p6-set-6',
    part: 'part6',
    docType: 'Advertisement',
    title: '비즈니스 영어 프레젠테이션 워크숍 홍보',
    headerMeta: ['APEX EXECUTIVE COMMUNICATIONS', '2-Day Intensive Workshop — Chicago'],
    body: `Do you want to deliver persuasive briefings to international clients with confidence? Apex Executive Communications is proud to present our flagship two-day workshop, "High-Impact Business Presentations," taking place [143] September 11 and 12 at the Riverfront Conference Center.

Led by veteran corporate coaches, the program covers slide storytelling, vocal delivery, and handling tough Q&A sessions. Each participant receives personalized video feedback so they can identify areas for [144] immediately.

[145]. Space is strictly limited to 18 attendees per cohort to ensure individual attention from our instructors. Register online before August 25 to take advantage of our $150 early-bird discount, [146] reduces the full tuition to $650.`,
    translation: `해외 고객 앞에서 자신감 있게 설득력 있는 브리핑을 진행하고 싶으신가요? 에이펙스 이그제큐티브 커뮤니케이션즈는 9월 11일과 12일 리버프론트 컨퍼런스 센터에서 열리는 대표 2일 워크숍 '고성과 비즈니스 프레젠테이션'을 소개합니다.
베테랑 기업 코치들이 이끄는 이 프로그램은 슬라이드 스토리텔링, 음성 전달력, 까다로운 질의응답 대처법을 다룹니다. 각 참가자는 즉각적인 개선 영역을 파악할 수 있도록 맞춤형 영상 피드백을 받습니다.
[145] (모든 교육 자료와 점심 식사, 수료증이 등록비에 포함되어 있습니다.) 강사의 개별 지도를 보장하기 위해 기수당 정원은 18명으로 엄격히 제한됩니다. 8월 25일 전에 온라인으로 등록하시면 150달러 얼리버드 할인을 받으실 수 있으며, 이는 전체 수강료를 650달러로 낮춰줍니다.`,
    questions: [
      {
        id: 'p6-6-143',
        blankNumber: 143,
        category: '날짜 전치사',
        targetSeconds: 10,
        cluePhrases: ['taking place', 'September 11 and 12'],
        choices: [
          { key: 'A', text: 'on', explanation: '정답! 특정 날짜(September 11 and 12) 앞 전치사는 무조건 on!' },
          { key: 'B', text: 'in', explanation: '월/연도(in September) 앞. 날짜 숫자가 붙으면 on!', isTrap: true },
          { key: 'C', text: 'at', explanation: '구체적 시각(at 9:00) 앞.' },
          { key: 'D', text: 'to', explanation: '방향 전치사.' },
        ],
        answer: 'A',
        formulaTitle: 'in + 월(September) vs on + 월+일(September 11)',
        threeSecRule: 'September 뒤에 날짜(11 and 12)가 붙었으므로 무조건 on 2초 컷!',
        csatTrapNote: 'September만 보고 in을 고르는 실수가 잦습니다. 날짜 숫자가 있으면 무조건 on!',
      },
      {
        id: 'p6-6-144',
        blankNumber: 144,
        category: '품사 자리 (명사)',
        targetSeconds: 12,
        cluePhrases: ['identify areas for', 'immediately'],
        choices: [
          { key: 'A', text: 'improve', explanation: '동사.' },
          { key: 'B', text: 'improvement', explanation: '정답! [areas for + 명사(improvement)] = 개선할 영역. 토익 인사/교육 지문 단골 표현!' },
          { key: 'C', text: 'improved', explanation: '과거분사.' },
          { key: 'D', text: 'improving', explanation: '전치사 for 뒤 일반 명사가 있을 때는 순수명사(improvement) 우선!', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: 'areas for improvement / room for improvement (고정 관용구)',
        threeSecRule: '전치사 for 뒤 + 부사 immediately 앞 → 순수 명사 improvement 3초 컷!',
        csatTrapNote: 'areas for improvement(개선할 점)는 인사 평가 및 교육 지문의 고정 표현입니다.',
      },
      {
        id: 'p6-6-145',
        blankNumber: 145,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['Space is strictly limited to 18 attendees', 'full tuition to $650'],
        choices: [
          {
            key: 'A',
            text: 'All course materials, catered lunches, and a completion certificate are included in the registration fee.',
            explanation: '정답! 마지막 문단의 등록(정원 제한·수강료·얼리버드 할인) 안내를 자연스럽게 여는 등록 혜택 안내 문장입니다.',
          },
          {
            key: 'B',
            text: 'The conference center was constructed in the late nineteenth century.',
            explanation: '건물 건축 연도는 워크숍 등록 안내와 무관.',
          },
          {
            key: 'C',
            text: 'Participants must bring their own projectors and audio cables.',
            explanation: '고급 임원 워크숍 홍보 문맥과 어긋남.',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Last year’s annual sales report is available in the lobby.',
            explanation: '연간 매출 보고서는 워크숍과 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '광고/홍보 마지막 문단 첫 문장 = 등록 포함 내역/혜택 안내',
        threeSecRule: '뒷문장이 정원 제한 + 온라인 등록 + 수강료($650) 안내 → 등록비 포함 사항(A)이 완벽히 연결!',
        csatTrapNote: '워크숍/세미나 홍보 글의 마지막 문단은 거의 항상 [포함 사항 → 정원 제한 → 얼리버드 할인] 순서로 전개됩니다.',
      },
      {
        id: 'p6-6-146',
        blankNumber: 146,
        category: '계속적 용법 관계대명사',
        targetSeconds: 12,
        cluePhrases: ['$150 early-bird discount,', 'reduces the full tuition'],
        choices: [
          { key: 'A', text: 'which', explanation: '정답! 콤마(,) 뒤 + 불완전절(주어 없음: reduces) → 계속적 용법 주격 관계대명사 which!' },
          { key: 'B', text: 'that', explanation: '콤마(,) 뒤 계속적 용법 that 절대 불가!', isTrap: true },
          { key: 'C', text: 'what', explanation: '선행사($150 discount)가 있으므로 what 불가.' },
          { key: 'D', text: 'whose', explanation: '뒤에 명사 없이 바로 동사(reduces)가 왔으므로 소유격 불가.' },
        ],
        answer: 'A',
        formulaTitle: '콤마(,) + [which] + 동사 (that 절대 금지!)',
        threeSecRule: '콤마 뒤 + 동사(reduces) → that 즉시 소거 → which 2초 컷!',
        csatTrapNote: 'Part 5와 Part 6 모두에서 콤마 뒤 which vs that은 무조건 챙겨야 하는 보너스 문제입니다.',
      },
    ],
  },
];
