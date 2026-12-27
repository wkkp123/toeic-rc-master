import { Part6Passage } from '../types/toeic';

export const PART6_BATCH_4: Part6Passage[] = [
  {
    id: 'p6-set-11',
    part: 'part6',
    docType: 'E-mail',
    title: '거래처 공장 견학 일정 확정 이메일',
    headerMeta: [
      'To: Martin Weber <mweber@rheinmachinery.de>',
      'From: Eunji Park <epark@hanseoultech.co.kr>',
      'Date: April 9',
      'Subject: Confirmed Itinerary for Your Busan Plant Visit',
    ],
    body: `Dear Mr. Weber,

We are delighted to confirm the schedule for your upcoming visit to our Busan precision manufacturing facility on Thursday, April 16. Our operations driver will pick you up at the Park Hyatt lobby at 8:30 A.M. and escort you [131] to the main engineering building.

The morning agenda includes a guided tour of the automated robotics assembly line, followed by a quality-control demonstration led by Chief Engineer Minsoo Kim. [132].

After lunch at our executive dining room, we will hold a two-hour contract negotiation session to finalize delivery timelines for the third quarter. Please let us know in advance if you have any dietary [133] so our catering staff can prepare an appropriate menu. We look forward to a [134] and productive visit.`,
    translation: `베버 님께,
4월 16일 목요일 부산 정밀 제조 시설 방문 일정을 확정하게 되어 기쁩니다. 저희 운영팀 운전기사가 오전 8시 30분 파크 하얏트 로비로 마중 나가 본관 엔지니어링 빌딩까지 곧장 모셔다 드릴 것입니다.
오전 일정에는 자동화 로보틱스 조립 라인 투어에 이어 김민수 수석 엔지니어가 진행하는 품질 관리 시연이 포함됩니다. [132] (안전 규정에 따라 모든 방문객에게 공장 입구에서 보호 안경과 안전화가 제공됩니다.)
임원 식당에서 점심 식사 후에는 3분기 납품 일정을 확정하기 위한 2시간짜리 계약 협상 회의를 진행합니다. 케이터링 직원이 적절한 메뉴를 준비할 수 있도록 식이 제한 사항이 있으시면 미리 알려주십시오. 보람차고 생산적인 방문이 되기를 기대합니다.`,
    questions: [
      {
        id: 'p6-11-131',
        blankNumber: 131,
        category: '품사 자리 (부사)',
        targetSeconds: 12,
        cluePhrases: ['escort you', 'to the main engineering building'],
        choices: [
          { key: 'A', text: 'direct', explanation: '형용사/동사.' },
          { key: 'B', text: 'directly', explanation: '정답! [escort + 목적어(you) + 부사(directly) + to] = 곧장/직접 안내하다.' },
          { key: 'C', text: 'direction', explanation: '명사.' },
          { key: 'D', text: 'directed', explanation: '과거분사.', isTrap: true },
        ],
        answer: 'B',
        formulaTitle: 'escort / send / ship + 목적어 + [directly] + to',
        threeSecRule: '완전한 3형식(escort you) + 전치사(to) 사이 → 부사 directly 2초 컷!',
        csatTrapNote: 'directly to(~로 곧장)는 이동/배송/안내 문장의 고정 짝꿍입니다.',
      },
      {
        id: 'p6-11-132',
        blankNumber: 132,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['guided tour of the automated robotics assembly line'],
        choices: [
          {
            key: 'A',
            text: 'In accordance with safety regulations, protective eyewear and safety shoes will be provided at the plant entrance.',
            explanation: '정답! 앞 문장의 제조 공장 조립 라인 투어에 필요한 안전 장비 제공 안내가 자연스럽게 이어집니다.',
          },
          {
            key: 'B',
            text: 'Our European sales office will relocate to Munich next winter.',
            explanation: '독일 사무소 이전은 부산 공장 투어와 무관.',
          },
          {
            key: 'C',
            text: 'Unfortunately, the assembly line will be shut down on April 16.',
            explanation: '조립 라인 투어 확정 안내와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'All job applicants must submit two academic transcripts.',
            explanation: '채용 서류는 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '공장 투어 안내 뒤 빈칸 = 안전 장비(protective eyewear/shoes) 제공!',
        threeSecRule: '조립 라인 투어(앞) → 안전 장비 제공(A)! C는 확정된 투어와 모순.',
        csatTrapNote: '공장/연구소 방문 메일에는 안전 장비 제공 안내 문장이 단골로 삽입됩니다.',
      },
      {
        id: 'p6-11-133',
        blankNumber: 133,
        category: '비즈니스 명사 어휘',
        targetSeconds: 15,
        cluePhrases: ['if you have any dietary', 'so our catering staff can prepare'],
        choices: [
          { key: 'A', text: 'restrictions', explanation: '정답! [dietary restrictions / requirements] = 식이 제한 사항. 행사/초대 이메일 최빈출 표현!' },
          { key: 'B', text: 'subscriptions', explanation: '구독.' },
          { key: 'C', text: 'inspections', explanation: '검사.' },
          { key: 'D', text: 'projections', explanation: '예상치.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'dietary restrictions / preferences (식이 제한/선호)',
        threeSecRule: 'dietary + [빈칸] + catering staff → dietary restrictions 2초 컷!',
        csatTrapNote: 'dietary restrictions는 만찬·오찬 초대 이메일에서 무조건 나오는 표현입니다.',
      },
      {
        id: 'p6-11-134',
        blankNumber: 134,
        category: '병렬 형용사 어휘',
        targetSeconds: 15,
        cluePhrases: ['a', 'and productive visit'],
        choices: [
          { key: 'A', text: 'rewarding', explanation: '정답! productive(생산적인)와 and로 병렬되는 긍정적 형용사 rewarding("보람찬/유익한")!' },
          { key: 'B', text: 'rewarded', explanation: '보상을 받은(사람).', isTrap: true },
          { key: 'C', text: 'reward', explanation: '명사/동사.' },
          { key: 'D', text: 'rewardingly', explanation: '부사.' },
        ],
        answer: 'A',
        formulaTitle: 'a rewarding / enjoyable / successful and productive visit',
        threeSecRule: 'a + [형용사] + and productive(형) + visit → 보람찬(rewarding) 3초 컷!',
        csatTrapNote: 'rewarding(보람을 주는, 사물/경험)은 토익에서 매우 자주 쓰이는 긍정 분사형 형용사입니다.',
      },
    ],
  },
  {
    id: 'p6-set-12',
    part: 'part6',
    docType: 'Notice',
    title: '항공 마일리지 제휴사 확대 및 유효기간 정책 변경 공지',
    headerMeta: ['SKYHORIZON REWARDS — MEMBER UPDATE', 'Effective: October 1'],
    body: `SkyHorizon Airlines is pleased to introduce major upgrades to our loyalty program designed to help members earn and redeem miles faster. Beginning October 1, members will be able to accumulate bonus points not only on flights, [135] on stays at over 800 partner hotels and car rentals worldwide.

In response to member feedback, we are also eliminating the 36-month expiration rule on accrued miles. [136].

To celebrate these enhancements, all SkyHorizon Rewards members who book an international round-trip ticket before October 31 will receive double mileage credit. Simply ensure that your frequent-flyer number is [137] in your reservation profile prior to check-in. Full terms and partner directories are available [138] on the SkyHorizon mobile app.`,
    translation: `스카이호라이즌 항공은 회원들이 마일리지를 더 빠르게 적립하고 사용할 수 있도록 로열티 프로그램의 대규모 업그레이드를 발표합니다. 10월 1일부터 회원은 항공편뿐만 아니라 전 세계 800개 이상 제휴 호텔 숙박과 렌터카에서도 보너스 포인트를 적립할 수 있습니다.
회원 피드백을 반영해 적립 마일리지의 36개월 유효기간 규정도 폐지합니다. [136] (결과적으로 계정이 활성 상태로 유지되는 한 보유 마일리지는 절대 만료되지 않습니다.)
이번 개편을 기념해 10월 31일 전에 국제선 왕복 항공권을 예약하는 모든 스카이호라이즌 리워드 회원께 더블 마일리지를 적립해 드립니다. 체크인 전에 예약 프로필에 상용고객 번호가 포함되어 있는지 확인하시기만 하면 됩니다. 전체 약관 및 제휴사 목록은 스카이호라이즌 모바일 앱에서 편리하게 확인하실 수 있습니다.`,
    questions: [
      {
        id: 'p6-12-135',
        blankNumber: 135,
        category: '상관접속사 공식',
        targetSeconds: 10,
        cluePhrases: ['not only on flights,', 'on stays at over 800 partner hotels'],
        choices: [
          { key: 'A', text: 'but also', explanation: '정답! [not only A, but also B] = A뿐만 아니라 B도!' },
          { key: 'B', text: 'as well as', explanation: 'not only와 짝을 이루지 않음.', isTrap: true },
          { key: 'C', text: 'nor', explanation: 'neither A nor B 짝꿍.' },
          { key: 'D', text: 'or', explanation: 'either A or B 짝꿍.' },
        ],
        answer: 'A',
        formulaTitle: 'not only A, but (also) B',
        threeSecRule: '앞에 not only 발견 → 1초 만에 but also 컷!',
        csatTrapNote: '상관접속사 4대장(both-and, either-or, neither-nor, not only-but also)은 1초 점수입니다.',
      },
      {
        id: 'p6-12-136',
        blankNumber: 136,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['eliminating the 36-month expiration rule on accrued miles.'],
        choices: [
          {
            key: 'A',
            text: 'As a result, your earned miles will never expire as long as your account remains active.',
            explanation: '정답! 앞 문장의 "36개월 만료 규정 폐지"의 직접적 결과(As a result)로 "마일리지가 절대 만료되지 않는다"를 연결!',
          },
          {
            key: 'B',
            text: 'Checked baggage fees for domestic flights will increase by ten dollars.',
            explanation: '수하물 요금 인상은 마일리지 만료 폐지와 무관.',
          },
          {
            key: 'C',
            text: 'All unused miles earned before January will be forfeited next week.',
            explanation: '만료 규정 폐지와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Our lounge at Terminal 3 is undergoing carpet replacement.',
            explanation: '라운지 공사는 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '규정 폐지(eliminating expiration) → As a result + 영구 유지(never expire)!',
        threeSecRule: '앞 문장(만료 규정 폐지) → As a result(A)로 결과 직결! C는 정반대 모순.',
        csatTrapNote: '연결어 As a result / Consequently가 앞 문장의 직접 결과를 정확히 받는지 확인하세요.',
      },
      {
        id: 'p6-12-137',
        blankNumber: 137,
        category: '수동태 과거분사 어휘',
        targetSeconds: 15,
        cluePhrases: ['your frequent-flyer number is', 'in your reservation profile'],
        choices: [
          { key: 'A', text: 'included', explanation: '정답! 예약 프로필에 상용고객 번호가 "포함되어(included)" 있는지 확인.' },
          { key: 'B', text: 'departed', explanation: '출발한.' },
          { key: 'C', text: 'hired', explanation: '고용된.' },
          { key: 'D', text: 'expired', explanation: '만료된.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'be included / entered / listed + in your reservation profile',
        threeSecRule: '회원 번호가 프로필에 "포함되어 있다" → included 2초 컷!',
        csatTrapNote: 'be included in / be listed on은 예약·등록 확인 문장 단골입니다.',
      },
      {
        id: 'p6-12-138',
        blankNumber: 138,
        category: '품사 자리 (부사)',
        targetSeconds: 12,
        cluePhrases: ['are available', 'on the SkyHorizon mobile app'],
        choices: [
          { key: 'A', text: 'conveniently', explanation: '정답! 형용사(available) 뒤에서 동사/형용사구를 수식하는 부사 conveniently("편리하게").' },
          { key: 'B', text: 'convenient', explanation: '형용사 available 뒤에 또 다른 형용사 단독 불가.', isTrap: true },
          { key: 'C', text: 'convenience', explanation: '명사.' },
          { key: 'D', text: 'convened', explanation: '소집된(동사 convene).' },
        ],
        answer: 'A',
        formulaTitle: 'be available + [부사 conveniently / online / immediately]',
        threeSecRule: '완전한 2형식(are available) 뒤 + 전치사구(on) → 부사 conveniently 2초 컷!',
        csatTrapNote: 'be conveniently located / be available conveniently는 안내문 고정 부사입니다.',
      },
    ],
  },
  {
    id: 'p6-set-13',
    part: 'part6',
    docType: 'Article',
    title: '도심 공유오피스 친환경 인증 획득 보도 기사',
    headerMeta: ['METRO REAL ESTATE REVIEW', 'September 14'],
    body: `The Foundry Workspace, a six-story coworking hub in downtown Austin, has become the first shared office building in the state to earn Platinum EcoBuild certification. The designation recognizes commercial properties that achieve exceptional performance in energy efficiency, water conservation, and indoor air quality.

During its 18-month renovation, architects replaced the original facade with triple-glazed smart windows that automatically tint in response to sunlight, [139] air-conditioning demand by nearly 35 percent during Texas summers. Rainwater collected from the rooftop is also filtered and reused for landscape irrigation.

[140]. "Corporate tenants are increasingly prioritizing sustainable workplaces when signing long-term leases," said Foundry Director Elena Brooks. "Since receiving the Platinum rating last month, our occupancy rate [141] from 82 percent to 98 percent."

Encouraged by this strong demand, the Foundry’s parent company plans to apply the same green-building blueprint to two [142] properties in Dallas and Houston next year.`,
    translation: `오스틴 도심의 6층 공유오피스 허브인 파운드리 워크스페이스가 주 내 공유오피스 건물 최초로 플래티넘 에코빌드 인증을 획득했습니다. 이 인증은 에너지 효율, 물 절약, 실내 공기질에서 뛰어난 성과를 거둔 상업용 건물에 수여됩니다.
18개월간의 리노베이션 동안 건축가들은 기존 외벽을 햇빛에 반응해 자동으로 색이 변하는 삼중 유리 스마트 창문으로 교체해, 텍사스 여름철 냉방 수요를 거의 35% 줄였습니다. 옥상에서 모은 빗물도 여과해 조경 관수에 재사용합니다.
[140] (이러한 친환경 투자는 환경 보호뿐만 아니라 강력한 사업적 성과로도 이어지고 있습니다.) 엘레나 브룩스 이사는 "기업 임차인들이 장기 계약을 체결할 때 지속 가능한 업무 공간을 점점 더 우선시하고 있습니다. 지난달 플래티넘 등급을 받은 이후 입주율이 82%에서 98%로 급증했습니다."라고 말했습니다.
이러한 높은 수요에 힘입어 모회사는 내년에 댈러스와 휴스턴의 추가 건물 두 곳에도 동일한 친환경 건축 설계를 적용할 계획입니다.`,
    questions: [
      {
        id: 'p6-13-139',
        blankNumber: 139,
        category: '결과 분사구문',
        targetSeconds: 15,
        cluePhrases: ['tint in response to sunlight,', 'air-conditioning demand by nearly 35 percent'],
        choices: [
          { key: 'A', text: 'reducing', explanation: '정답! 콤마(,) 뒤 결과 분사구문 + 뒤에 명사 목적어(air-conditioning demand) → 능동 현재분사 reducing!' },
          { key: 'B', text: 'reduced', explanation: '뒤에 목적어가 있으므로 수동 과거분사 불가!', isTrap: true },
          { key: 'C', text: 'reduces', explanation: '접속사 없이 콤마 뒤 정동사 불가.' },
          { key: 'D', text: 'reduction', explanation: '명사.' },
        ],
        answer: 'A',
        formulaTitle: '완전한 절 , [reducing / increasing / cutting / saving] + 명사 목적어',
        threeSecRule: '콤마 뒤 + 목적어(air-conditioning demand) → 능동 결과 분사구문 reducing 3초 컷!',
        csatTrapNote: '콤마 뒤 `, cutting / reducing / enabling / allowing + 목적어`는 기사문 최빈출 분사구문입니다.',
      },
      {
        id: 'p6-13-140',
        blankNumber: 140,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['prioritizing sustainable workplaces when signing long-term leases', 'occupancy rate'],
        choices: [
          {
            key: 'A',
            text: 'These green upgrades are paying off not only environmentally, but also as a strong business advantage.',
            explanation: '정답! 앞 문단의 친환경 설비(These green upgrades)를 받아, 뒷문장의 입주율 급증(82%→98%)이라는 사업적 성과로 완벽히 다리를 놓습니다!',
          },
          {
            key: 'B',
            text: 'Local bus routes near the building will be detoured during the parade.',
            explanation: '퍼레이드 버스 우회는 무관.',
          },
          {
            key: 'C',
            text: 'However, most tenants complained that the smart windows were too dark.',
            explanation: '입주율 98% 급증과 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'The coworking hub does not permit pets inside private offices.',
            explanation: '반려동물 규정은 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '문단 전환 문장: 앞 문단(친환경 설비) + 뒷문장(입주율 98% 사업 성과) 연결!',
        threeSecRule: '앞(친환경 기술) + 뒤(임대 수요·입주율 급증) → 친환경 + 사업적 성과(A) 100% 연결!',
        csatTrapNote: '문단 첫 문장 삽입은 앞 문단 요약 + 뒷문장 예고 역할을 동시에 하는 보기가 정답입니다.',
      },
      {
        id: 'p6-13-141',
        blankNumber: 141,
        category: '시제 공식 (Since)',
        targetSeconds: 12,
        cluePhrases: ['Since receiving the Platinum rating last month,', 'from 82 percent to 98 percent'],
        choices: [
          { key: 'A', text: 'has climbed', explanation: '정답! [Since + 과거(last month)] → 주절 현재완료(has climbed)!' },
          { key: 'B', text: 'will climb', explanation: '미래시제 불가.', isTrap: true },
          { key: 'C', text: 'was climbing', explanation: '과거진행 불가.' },
          { key: 'D', text: 'had been climbed', explanation: '자동사(climb) 수동 불가.' },
        ],
        answer: 'A',
        formulaTitle: 'Since + 과거 시점 → 현재완료(have/has p.p.)',
        threeSecRule: 'Since ~ last month 발견 → 현재완료 has climbed 2초 컷!',
        csatTrapNote: 'climb/rise/jump/soar + from A to B는 수치 상승 기사문 단골입니다.',
      },
      {
        id: 'p6-13-142',
        blankNumber: 142,
        category: '형용사 어휘',
        targetSeconds: 12,
        cluePhrases: ['apply the same green-building blueprint to two', 'properties in Dallas and Houston'],
        choices: [
          { key: 'A', text: 'additional', explanation: '정답! 오스틴에 이어 댈러스와 휴스턴의 "추가(additional)" 건물 2곳.' },
          { key: 'B', text: 'former', explanation: '이전의.' },
          { key: 'C', text: 'expired', explanation: '만료된.' },
          { key: 'D', text: 'reluctant', explanation: '꺼리는.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: '숫자(two) + [additional] + 복수명사(properties)',
        threeSecRule: '오스틴 성공 → 댈러스·휴스턴의 "추가" 2곳 = two additional properties 2초 컷!',
        csatTrapNote: 'additional은 확장/추가 계획 문장에서 압도적 빈도로 정답이 됩니다.',
      },
    ],
  },
  {
    id: 'p6-set-14',
    part: 'part6',
    docType: 'Memo',
    title: '사내 해외 출장 경비 법인카드 도입 안내',
    headerMeta: [
      'TO: All Traveling Personnel',
      'FROM: Finance & Treasury Department',
      'DATE: May 26',
      'SUBJECT: Transition to Virtual Corporate Travel Cards',
    ],
    body: `Beginning July 1, Vanguard Consulting will replace traditional plastic corporate credit cards with digital virtual cards managed through the ExpensifyGo mobile app. This upgrade allows employees to pay for flights, hotels, and client meals via smartphone tap-to-pay while automatically [143] receipts to the central accounting ledger.

[144]. Employees who currently hold physical corporate cards may continue using them through June 30, after which all plastic cards will be deactivated automatically.

To activate your new virtual card, please complete the two-minute identity verification inside ExpensifyGo by June 20. [145] you encounter any technical difficulties during setup, our Finance Help Desk will host daily drop-in support hours in Room 210 from 1:00 P.M. to 3:00 P.M. Thank you for helping us [146] our expense reporting workflow.`,
    translation: `7월 1일부터 뱅가드 컨설팅은 기존 플라스틱 법인 신용카드를 ExpensifyGo 모바일 앱으로 관리되는 디지털 가상 카드로 교체합니다. 이번 업그레이드로 직원들은 스마트폰 터치 결제로 항공, 호텔, 고객 식대를 결제하는 동시에 영수증을 중앙 회계 원장에 자동으로 연동할 수 있습니다.
[144] (그 결과 직원들은 더 이상 출장 후 종이 영수증을 모아 수동으로 경비 보고서를 입력할 필요가 없습니다.) 현재 실물 법인카드를 소지한 직원은 6월 30일까지 계속 사용할 수 있으며, 이후 모든 플라스틱 카드는 자동 비활성화됩니다.
새 가상 카드를 활성화하려면 6월 20일까지 ExpensifyGo 앱 내에서 2분간의 본인 인증을 완료해 주십시오. 설정 중 기술적인 어려움이 발생하면 재무 헬프 데스크가 매일 오후 1시부터 3시까지 210호에서 현장 지원 시간을 운영합니다. 경비 보고 업무 흐름을 간소화하는 데 협조해 주셔서 감사합니다.`,
    questions: [
      {
        id: 'p6-14-143',
        blankNumber: 143,
        category: '접속사 + 분사구문',
        targetSeconds: 15,
        cluePhrases: ['while automatically', 'receipts to the central accounting ledger'],
        choices: [
          { key: 'A', text: 'syncing', explanation: '정답! [while + (부사) + 현재분사(-ing) + 목적어(receipts)] = 영수증을 자동으로 동기화(연동)하면서!' },
          { key: 'B', text: 'synced', explanation: '뒤에 목적어(receipts)가 있으므로 수동 과거분사 불가!', isTrap: true },
          { key: 'C', text: 'sync', explanation: '동사원형 불가.' },
          { key: 'D', text: 'syncs', explanation: '주어 없이 정동사 불가.' },
        ],
        answer: 'A',
        formulaTitle: 'while + (부사) + [현재분사 -ing] + 명사 목적어',
        threeSecRule: 'while automatically + 빈칸 + 목적어(receipts) → 능동 분사 syncing 3초 컷!',
        csatTrapNote: '접속사(while/when) + 분사 구문에서도 뒤 목적어 유무로 -ing/-ed를 1초 판별합니다.',
      },
      {
        id: 'p6-14-144',
        blankNumber: 144,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['receipts to the central accounting ledger'],
        choices: [
          {
            key: 'A',
            text: 'Consequently, travelers will no longer need to save paper receipts or enter expense reports manually after trips.',
            explanation: '정답! 앞 문장의 "영수증 자동 회계 연동" 결과(Consequently)로 종이 영수증 보관 및 수동 입력이 불필요해진다는 완벽한 연결!',
          },
          {
            key: 'B',
            text: 'All international business trips require passports valid for six months.',
            explanation: '여권 유효기간은 법인카드 전환과 무관.',
          },
          {
            key: 'C',
            text: 'Plastic corporate cards will remain valid for another five years.',
            explanation: '뒷문장의 "6월 30일 이후 자동 비활성화"와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'The accounting department is located on the fifth floor.',
            explanation: '위치 안내는 흐름 단절.',
          },
        ],
        answer: 'A',
        formulaTitle: '자동 연동(앞) → Consequently + 수동 입력 불필요(A)!',
        threeSecRule: '영수증 자동 연동(앞) → Consequently 수동 보고 불필요(A)! C는 뒷문장(6/30 비활성화)과 모순.',
        csatTrapNote: '업무 자동화 공지문에서는 "자동화 도입 → 수동 작업 제거(no longer need to ~ manually)"가 정석 흐름입니다.',
      },
      {
        id: 'p6-14-145',
        blankNumber: 145,
        category: '가정법 도치 (Should)',
        targetSeconds: 12,
        cluePhrases: ['you encounter any technical difficulties during setup,'],
        choices: [
          { key: 'A', text: 'Should', explanation: '정답! [Should + 주어(you) + 동사원형(encounter)] = 혹시 ~을 겪으신다면(가정법 조건 도치)!' },
          { key: 'B', text: 'Had', explanation: '뒤에 동사원형(encounter)이 왔으므로 Had + p.p. 불가!', isTrap: true },
          { key: 'C', text: 'Were', explanation: '동사원형(encounter)과 결합 불가.' },
          { key: 'D', text: 'Did', explanation: '조건절 도치 불가.' },
        ],
        answer: 'A',
        formulaTitle: 'Should you encounter / require / have ~, (토익 가정법 도치 공식)',
        threeSecRule: '문두 빈칸 + you + 동사원형(encounter) → Should 2초 컷!',
        csatTrapNote: 'Part 5에서 익힌 `Should + S + 동사원형` 공식이 Part 6에서도 그대로 정답이 됩니다!',
      },
      {
        id: 'p6-14-146',
        blankNumber: 146,
        category: '비즈니스 동사 어휘',
        targetSeconds: 15,
        cluePhrases: ['helping us', 'our expense reporting workflow'],
        choices: [
          { key: 'A', text: 'streamline', explanation: '정답! [streamline + workflow / process / operations] = 업무 흐름/절차를 간소화·효율화하다. 토익 990 최애 동사!' },
          { key: 'B', text: 'postpone', explanation: '연기하다.' },
          { key: 'C', text: 'complicate', explanation: '복잡하게 만들다(정반대 함정!).', isTrap: true },
          { key: 'D', text: 'suspend', explanation: '중단하다.' },
        ],
        answer: 'A',
        formulaTitle: 'streamline + workflow / process / procedures (업무를 간소화하다)',
        threeSecRule: '목적어(expense reporting workflow) + 시스템 개선 → streamline 2초 컷!',
        csatTrapNote: 'streamline(효율화/간소화하다)은 IT·업무 개선 지문의 1순위 정답 동사입니다.',
      },
    ],
  },
];
