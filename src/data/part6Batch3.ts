import { Part6Passage } from '../types/toeic';

export const PART6_BATCH_3: Part6Passage[] = [
  {
    id: 'p6-set-7',
    part: 'part6',
    docType: 'E-mail',
    title: '신규 제품 샘플 배송 지연 사과 이메일',
    headerMeta: [
      'To: Kevin Morales <kmorales@summitretail.com>',
      'From: Priya Nair <pnair@luminaoptics.com>',
      'Date: May 15',
      'Subject: Update on Sample Shipment #LO-309',
    ],
    body: `Dear Mr. Morales,

Thank you for your patience regarding your recent request for display samples of our new Horizon Smart Glasses. Due to an unexpected customs inspection at the port of entry, the consignment has been delayed by approximately three business days.

We sincerely apologize for any inconvenience this [131] to your merchandising schedule. Our logistics team is in daily contact with the freight broker, and the package is now cleared to arrive at your Chicago distribution center no later than Tuesday, May 20.

[132]. You will receive an automated e-mail with the revised tracking number as soon as the courier scans the boxes at the regional hub.

To express our appreciation for your understanding, we have applied a 10 percent [133] to your upcoming wholesale order. Please let me know if you need high-resolution product photos in the meantime [134] your marketing team can begin preparing catalog layouts.`,
    translation: `모랄레스 님께,
당사의 신제품 호라이즌 스마트 글래스 전시용 샘플 요청과 관련해 기다려 주셔서 감사합니다. 입항지에서의 예상치 못한 세관 검사로 인해 화물이 약 3영업일 지연되었습니다.
이로 인해 귀사의 상품 진열 일정에 초래될 수 있는 불편에 진심으로 사과드립니다. 당사 물류팀이 화물 중개인과 매일 연락 중이며, 소포는 통관이 완료되어 늦어도 5월 20일 화요일까지 시카고 물류센터에 도착할 예정입니다.
[132] (지연을 만회하기 위해 추가 비용 없이 특급 항공 배송으로 업그레이드했습니다.) 택배사가 지역 허브에서 상자를 스캔하는 즉시 변경된 운송장 번호가 담긴 자동 이메일을 받으실 것입니다.
양해해 주신 데 대한 감사의 뜻으로 다음 도매 주문에 10% 할인을 적용해 드렸습니다. 그사이 마케팅팀이 카탈로그 레이아웃 준비를 시작할 수 있도록 고해상도 제품 사진이 필요하시면 알려주십시오.`,
    questions: [
      {
        id: 'p6-7-131',
        blankNumber: 131,
        category: '조동사/시제 문맥',
        targetSeconds: 15,
        cluePhrases: ['apologize for any inconvenience this', 'to your merchandising schedule'],
        choices: [
          { key: 'A', text: 'may cause', explanation: '정답! 사과 이메일의 정중한 표현: "any inconvenience this may cause(초래할 수 있는 모든 불편)".' },
          { key: 'B', text: 'was caused', explanation: '뒤에 목적어(which/that 생략, inconvenience를 수식) 역할이므로 능동태 필수!', isTrap: true },
          { key: 'C', text: 'causing', explanation: '주어(this) 뒤 본동사 자리.' },
          { key: 'D', text: 'has been caused', explanation: '수동태 불가(this가 불편을 야기하는 주체).' },
        ],
        answer: 'A',
        formulaTitle: 'apologize for any inconvenience this may cause (사과 메일 고정 공식)',
        threeSecRule: 'this(지연)가 inconvenience를 초래하는 능동 관계 + 정중한 추측 → may cause 3초 컷!',
        csatTrapNote: 'inconvenience (that) this may cause는 목적격 관계대명사가 생략된 구조이므로 능동태가 와야 합니다.',
      },
      {
        id: 'p6-7-132',
        blankNumber: 132,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['revised tracking number as soon as the courier scans the boxes'],
        choices: [
          {
            key: 'A',
            text: 'To minimize further delay, we have upgraded the shipment to express air delivery at no extra charge.',
            explanation: '정답! 배송 수단을 특급 항공으로 업그레이드했다는 내용이 바로 뒷문장의 "변경된 운송장 번호(revised tracking number)"와 완벽히 연결됩니다!',
          },
          {
            key: 'B',
            text: 'All retail stores will close early on Memorial Day.',
            explanation: '공휴일 조기 마감은 배송 지연과 무관.',
          },
          {
            key: 'C',
            text: 'Please return the defective glasses in their original packaging.',
            explanation: '불량 반품이 아니라 샘플 배송 지연 상황.',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Our design studio recently won an international packaging award.',
            explanation: '수상 소식은 사과 메일 흐름과 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '뒷문장 단서(revised tracking number) → 배송 업그레이드(express delivery) 연결!',
        threeSecRule: '뒷문장에 "변경된 운송장 번호(revised tracking number)"가 왜 나오죠? 특급 배송으로 업그레이드했기 때문(A)!',
        csatTrapNote: 'Part 6 문장 삽입에서 revised / updated / new 같은 단어가 뒷문장에 나오면, 빈칸에는 무언가를 바꿨다(upgraded/changed)는 내용이 들어갑니다.',
      },
      {
        id: 'p6-7-133',
        blankNumber: 133,
        category: '명사 어휘',
        targetSeconds: 15,
        cluePhrases: ['applied a 10 percent', 'to your upcoming wholesale order'],
        choices: [
          { key: 'A', text: 'discount', explanation: '정답! 지연 사과의 보상으로 다음 도매 주문에 "10% 할인(discount)" 적용.' },
          { key: 'B', text: 'surcharge', explanation: '추가 요금(정반대 함정!).', isTrap: true },
          { key: 'C', text: 'penalty', explanation: '위약금.' },
          { key: 'D', text: 'deposit', explanation: '보증금.' },
        ],
        answer: 'A',
        formulaTitle: '사과/보상 문맥 + apply a 10 percent ___ → discount / credit',
        threeSecRule: '양해에 대한 감사 표시 → discount(할인)! surcharge(추가 요금)는 정반대 함정.',
        csatTrapNote: 'discount vs surcharge(추가 요금)는 토익 거래 이메일에서 자주 대비되는 반의어 쌍입니다.',
      },
      {
        id: 'p6-7-134',
        blankNumber: 134,
        category: '목적 접속사',
        targetSeconds: 12,
        cluePhrases: ['in the meantime', 'your marketing team can begin preparing'],
        choices: [
          { key: 'A', text: 'so that', explanation: '정답! [so that + 주어 + can + 동사원형] = ~할 수 있도록.' },
          { key: 'B', text: 'in order to', explanation: '뒤에 주어+동사(your marketing team can begin)가 왔으므로 불가.', isTrap: true },
          { key: 'C', text: 'despite', explanation: '전치사.' },
          { key: 'D', text: 'as if', explanation: '마치 ~인 것처럼.' },
        ],
        answer: 'A',
        formulaTitle: 'so that + S + can ~ (목적 접속사 공식)',
        threeSecRule: '빈칸 뒤에 [your marketing team can begin] 절 → so that 2초 컷!',
        csatTrapNote: 'so that + S + can 패턴은 Part 5·6 합쳐 가장 자주 나오는 접속사 정답입니다.',
      },
    ],
  },
  {
    id: 'p6-set-8',
    part: 'part6',
    docType: 'Notice',
    title: '오피스 빌딩 주차장 보수 공사 공지',
    headerMeta: ['BUILDING MANAGEMENT NOTICE — METRO TOWER', 'Date: August 3'],
    body: `Please be advised that the underground parking garage (Levels B2 and B3) will undergo resurfacing work from Monday, August 10, through Wednesday, August 12. Level B1 will remain open; [135], parking spaces on that level will be reserved strictly for visitors and vehicles with accessibility permits.

[136]. Shuttle vans will run continuously between the annex lot and Metro Tower’s main entrance every ten minutes from 7:00 A.M. to 8:00 P.M.

Tenants are reminded to remove all personal vehicles from Levels B2 and B3 no later than 10:00 P.M. on Sunday, August 9. Any cars left in the restricted zones after that deadline will be [137] at the owner’s expense. We appreciate your [138] as we work to improve building facilities.`,
    translation: `8월 10일 월요일부터 8월 12일 수요일까지 지하 주차장(B2 및 B3층)의 바닥 재포장 공사가 진행됨을 알려드립니다. B1층은 계속 개방되지만, 해당 층의 주차 공간은 방문객과 장애인 주차 허가 차량 전용으로 엄격히 제한됩니다.
[136] (공사 기간 중 입주사 직원들은 길 건너편에 있는 별관 주차장을 무료로 이용하실 수 있습니다.) 셔틀 밴이 오전 7시부터 오후 8시까지 10분 간격으로 별관 주차장과 메트로 타워 정문 사이를 계속 운행할 것입니다.
입주사 여러분께서는 8월 9일 일요일 오후 10시까지 B2 및 B3층에서 모든 개인 차량을 이동시켜 주시기 바랍니다. 해당 마감 시간 이후 통제 구역에 남아 있는 차량은 차주 부담으로 견인될 것입니다. 건물 시설 개선 작업에 협조해 주셔서 감사합니다.`,
    questions: [
      {
        id: 'p6-8-135',
        blankNumber: 135,
        category: '접속부사 (구두점 공식)',
        targetSeconds: 12,
        cluePhrases: ['Level B1 will remain open;', ', parking spaces on that level will be reserved strictly'],
        choices: [
          { key: 'A', text: 'however', explanation: '정답! B1은 열려 있음 ↔ 하지만 방문객·장애인 전용으로 제한됨(역접) + `; ___ ,` 접속부사 자리!' },
          { key: 'B', text: 'although', explanation: '접속사. `; ___ ,` 자리에 단독 사용 불가.', isTrap: true },
          { key: 'C', text: 'therefore', explanation: '인과가 아니라 역접(개방되지만 제한됨).' },
          { key: 'D', text: 'likewise', explanation: '마찬가지로.' },
        ],
        answer: 'A',
        formulaTitle: '개방됨 ; [however] , 제한 조건 있음',
        threeSecRule: '구두점 [; ___ ,] + 역접 문맥 → however 3초 컷!',
        csatTrapNote: '세미콜론과 콤마 사이에 although를 넣는 함정은 Part 5뿐 아니라 Part 6에서도 자주 출제됩니다.',
      },
      {
        id: 'p6-8-136',
        blankNumber: 136,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['between the annex lot and Metro Tower’s main entrance'],
        choices: [
          {
            key: 'A',
            text: 'During the construction period, tenant employees may park free of charge at the annex lot across the street.',
            explanation: '정답! 바로 뒷문장에 "the annex lot(그 별관 주차장)"이 정관사 the와 함께 등장하므로, 빈칸에서 annex lot을 처음 소개해야 합니다!',
          },
          {
            key: 'B',
            text: 'The rooftop garden is open to all tenants during lunch hours.',
            explanation: '옥상 정원은 주차장 공사 및 셔틀 운행과 무관.',
          },
          {
            key: 'C',
            text: 'Monthly parking rates will increase by ten dollars starting next year.',
            explanation: '요금 인상은 임시 셔틀 안내와 단절.',
          },
          {
            key: 'D',
            text: 'Electric vehicle charging stations are located on Level B3.',
            explanation: 'B3층은 공사 중 폐쇄이며 뒷문장의 annex lot과 연결 안 됨.',
            isTrap: true,
          },
        ],
        answer: 'A',
        formulaTitle: '뒷문장 정관사(the annex lot) → 빈칸에 annex lot 첫 등장!',
        threeSecRule: '뒷문장에 갑자기 "the annex lot"이 나옵니다! 앞서 annex lot을 소개한 A가 100% 정답!',
        csatTrapNote: '뒷문장의 정관사 `the + 명사`는 문장 삽입의 가장 확실한 연결고리입니다.',
      },
      {
        id: 'p6-8-137',
        blankNumber: 137,
        category: '주차 공지 필수 어휘',
        targetSeconds: 15,
        cluePhrases: ['Any cars left in the restricted zones', 'at the owner’s expense'],
        choices: [
          { key: 'A', text: 'towed', explanation: '정답! [be towed at the owner’s expense] = 차주 부담으로 견인되다. 주차 공지문 고정 표현!' },
          { key: 'B', text: 'hired', explanation: '고용되다.' },
          { key: 'C', text: 'refunded', explanation: '환불되다.' },
          { key: 'D', text: 'promoted', explanation: '승진/홍보되다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'cars left in restricted zones → be towed at the owner’s expense',
        threeSecRule: '통제 구역 방치 차량 + at the owner’s expense → 견인되다(towed) 3초 컷!',
        csatTrapNote: 'tow(견인하다)는 주차장·건물 관리 공지문의 필수 어휘입니다.',
      },
      {
        id: 'p6-8-138',
        blankNumber: 138,
        category: '품사 자리 (명사)',
        targetSeconds: 10,
        cluePhrases: ['We appreciate your', 'as we work to improve'],
        choices: [
          { key: 'A', text: 'cooperate', explanation: '동사.' },
          { key: 'B', text: 'cooperative', explanation: '형용사.' },
          { key: 'C', text: 'cooperation', explanation: '정답! [소유격(your) + 명사] — "협조에 감사드립니다(appreciate your cooperation)".' },
          { key: 'D', text: 'cooperatively', explanation: '부사.' },
        ],
        answer: 'C',
        formulaTitle: 'We appreciate your + [명사: cooperation / patience / understanding]',
        threeSecRule: '소유격 your 뒤 명사 자리 → cooperation 2초 컷!',
        csatTrapNote: '공지문 마지막 문장의 소유격 뒤 명사 자리는 고민 없이 2초 만에 찍고 넘어가세요.',
      },
    ],
  },
  {
    id: 'p6-set-9',
    part: 'part6',
    docType: 'Press Release',
    title: '친환경 패키징 스타트업 시리즈 B 투자 유치 보도자료',
    headerMeta: ['FOR IMMEDIATE RELEASE — AUSTIN, TX', 'November 10'],
    body: `EcoWrap Technologies, a leading developer of biodegradable shipping materials, announced today that it has secured $24 million in Series B funding. The investment round was led by Horizon Green Ventures, [139] focuses exclusively on climate-focused industrial startups.

EcoWrap’s patented seaweed-based film dissolves completely in water within minutes, offering e-commerce retailers a viable alternative to single-use plastics. Since debuting its commercial product line last year, the company [140] partnerships with three major North American apparel chains.

[141]. "Scaling up domestic production is our top priority over the next eighteen months," said CEO David Cho. "With this new capital, we can lower unit costs and make sustainable packaging [142] to businesses of every size."`,
    translation: `생분해성 배송 포장재 선도 개발사인 에코랩 테크놀로지스는 오늘 2,400만 달러 규모의 시리즈 B 투자를 유치했다고 발표했습니다. 이번 투자 라운드는 기후 중심 산업 스타트업에 독점적으로 투자하는 호라이즌 그린 벤처스가 주도했습니다.
에코랩의 특허받은 해조류 기반 필름은 물에 몇 분 만에 완전히 용해되어, 전자상거래 유통업체들에 일회용 플라스틱의 실현 가능한 대안을 제공합니다. 지난해 상용 제품군을 선보인 이래, 회사는 북미 3대 의류 체인과 파트너십을 체결해 왔습니다.
[141] (새로 조달된 자금은 텍사스에 두 번째 제조 공장을 건설하고 연구개발팀을 확충하는 데 사용될 것입니다.) 데이비드 조 CEO는 "향후 18개월간 국내 생산 확대가 최우선 과제입니다. 이 신규 자본으로 단가를 낮추어 모든 규모의 기업이 지속 가능한 포장재를 이용할 수 있게 만들겠습니다."라고 말했습니다.`,
    questions: [
      {
        id: 'p6-9-139',
        blankNumber: 139,
        category: '계속적 용법 관계대명사',
        targetSeconds: 12,
        cluePhrases: ['Horizon Green Ventures,', 'focuses exclusively on'],
        choices: [
          { key: 'A', text: 'which', explanation: '정답! 기업 선행사(Horizon Green Ventures) + 콤마(,) 뒤 주격 관계대명사 which!' },
          { key: 'B', text: 'who', explanation: '기업/기관(사물) 선행사에는 which 사용.', isTrap: true },
          { key: 'C', text: 'that', explanation: '콤마 뒤 that 불가.' },
          { key: 'D', text: 'where', explanation: '뒤에 주어가 비어 있으므로(focuses) 관계부사 where 불가.' },
        ],
        answer: 'A',
        formulaTitle: '기업/기관명 + 콤마(,) + [which] + 단수동사',
        threeSecRule: '기업명 + 콤마 + 동사(focuses) → which 2초 컷!',
        csatTrapNote: 'Ventures에 s가 붙어 있어도 고유 기업명이므로 단수 동사(focuses)와 which가 옵니다.',
      },
      {
        id: 'p6-9-140',
        blankNumber: 140,
        category: '시제 공식 (Since)',
        targetSeconds: 12,
        cluePhrases: ['Since debuting its commercial product line last year,', 'partnerships'],
        choices: [
          { key: 'A', text: 'has formed', explanation: '정답! [Since + 과거(last year)] → 주절 현재완료(has formed) + 목적어(partnerships) 능동!' },
          { key: 'B', text: 'will form', explanation: '미래시제는 Since + 과거와 결합 불가.' },
          { key: 'C', text: 'was forming', explanation: '과거진행 불가.', isTrap: true },
          { key: 'D', text: 'had been formed', explanation: '시제(과거완료)와 태(수동) 모두 불일치.' },
        ],
        answer: 'A',
        formulaTitle: 'Since + 과거 시점/분사구문 → 주절 현재완료(have/has p.p.)',
        threeSecRule: '문두 Since ~ last year 확인 → 현재완료 has formed 3초 컷!',
        csatTrapNote: 'Since + -ing(Since debuting)도 똑같이 현재완료 시그널입니다.',
      },
      {
        id: 'p6-9-141',
        blankNumber: 141,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['Scaling up domestic production is our top priority', 'With this new capital'],
        choices: [
          {
            key: 'A',
            text: 'The newly raised funds will be used to build a second manufacturing facility in Texas and expand the R&D team.',
            explanation: '정답! 뒷문장 CEO 발언("국내 생산 확대가 최우선", "이 신규 자본으로")과 정확히 연결되는 투자금 사용처 설명!',
          },
          {
            key: 'B',
            text: 'Several competitors have recently lowered their delivery speeds.',
            explanation: '경쟁사 배송 속도는 투자금 활용과 무관.',
          },
          {
            key: 'C',
            text: 'Employees are encouraged to carpool to the Austin headquarters.',
            explanation: '카풀 권장은 보도자료 문맥과 무관.',
          },
          {
            key: 'D',
            text: 'Seaweed harvesting is prohibited during the winter months.',
            explanation: '생산 확대 흐름에 찬물을 끼얹는 무관한 내용.',
            isTrap: true,
          },
        ],
        answer: 'A',
        formulaTitle: '뒷문장 단서(Scaling up domestic production + this new capital) → 공장 건설(A)!',
        threeSecRule: 'CEO 인용문에 "국내 생산 확대(Scaling up production)"와 "신규 자본(this new capital)"이 나오므로, 앞 문장에 자금 용도(공장 건설, A)가 필수!',
        csatTrapNote: '투자 유치 보도자료의 마지막 문단은 90% [투자금 사용처 → CEO 인용문] 순서입니다.',
      },
      {
        id: 'p6-9-142',
        blankNumber: 142,
        category: '5형식 목적격보어 형용사',
        targetSeconds: 15,
        cluePhrases: ['make sustainable packaging', 'to businesses of every size'],
        choices: [
          { key: 'A', text: 'accessible', explanation: '정답! [make + 목적어 + 형용사(accessible)] = 모든 규모의 기업이 이용 가능하게 만들다.' },
          { key: 'B', text: 'access', explanation: '명사/동사.' },
          { key: 'C', text: 'accessibly', explanation: '부사. make의 목적격보어 자리에는 부사 불가!', isTrap: true },
          { key: 'D', text: 'accessibility', explanation: '명사.' },
        ],
        answer: 'A',
        formulaTitle: 'make + 목적어 + [형용사: accessible / available / affordable]',
        threeSecRule: '5형식 make + 목적어(sustainable packaging) + 목적격보어 형용사(accessible) 3초 컷!',
        csatTrapNote: 'make + O + 형용사(available, accessible, possible)는 토익 RC 전 파트에 걸쳐 매 시험 출제됩니다.',
      },
    ],
  },
  {
    id: 'p6-set-10',
    part: 'part6',
    docType: 'Memo',
    title: '사내 멘토링 프로그램 신청 안내',
    headerMeta: [
      'TO: All Full-Time Employees',
      'FROM: Talent Development Office',
      'DATE: February 18',
      'SUBJECT: Spring Cross-Departmental Mentoring Program',
    ],
    body: `The Talent Development Office is pleased to open registration for the Spring Mentoring Program, which pairs junior staff with senior leaders from [143] divisions of the company. Over the past three cohorts, participants have reported stronger leadership skills and deeper insight into our overall business strategy.

Matched pairs are expected to meet for at least one hour each month from April through September. [144]. Discussion guides and goal-setting templates will be provided during the kickoff workshop on March 28.

Both mentors and mentees must complete the online application form by March 10. [145] our committee reviews all submissions carefully to ensure compatible pairings, spots are assigned based on application quality rather than first-come, first-served order. For additional details, please [146] the Talent Development page on the intranet.`,
    translation: `인재개발실은 주니어 직원과 회사 내 다양한 부서의 시니어 리더를 연결해 주는 봄 멘토링 프로그램의 등록을 시작하게 되어 기쁩니다. 지난 3개 기수 동안 참가자들은 향상된 리더십 역량과 회사 전체 사업 전략에 대한 깊은 통찰을 얻었다고 보고했습니다.
매칭된 짝은 4월부터 9월까지 매월 최소 1시간씩 만날 예정입니다. [144] (이 모임은 양측의 일정에 따라 대면 또는 화상으로 진행할 수 있습니다.) 3월 28일 킥오프 워크숍에서 토론 가이드와 목표 설정 템플릿이 제공됩니다.
멘토와 멘티 모두 3월 10일까지 온라인 신청서를 작성해야 합니다. 위원회가 적합한 매칭을 보장하기 위해 모든 지원서를 신중히 검토하기 때문에, 자리는 선착순이 아니라 지원서 완성도에 따라 배정됩니다. 추가 정보는 인트라넷의 인재개발 페이지를 참고해 주십시오.`,
    questions: [
      {
        id: 'p6-10-143',
        blankNumber: 143,
        category: '형용사 어휘',
        targetSeconds: 15,
        cluePhrases: ['Cross-Departmental Mentoring Program', 'divisions of the company'],
        choices: [
          { key: 'A', text: 'various', explanation: '정답! 제목이 "부서 간(Cross-Departmental)" 멘토링이므로 회사의 "다양한(various)" 부서 리더들과 매칭.' },
          { key: 'B', text: 'vacant', explanation: '비어 있는.' },
          { key: 'C', text: 'former', explanation: '이전의. 현직 시니어 리더 문맥과 불일치.', isTrap: true },
          { key: 'D', text: 'manual', explanation: '수동의.' },
        ],
        answer: 'A',
        formulaTitle: '제목(Cross-Departmental) 단서 → various / different divisions',
        threeSecRule: '제목에 Cross-Departmental(부서 간)이 있습니다! 다양한 부서 = various divisions 3초 컷.',
        csatTrapNote: 'Part 6에서 SUBJECT(제목)는 어휘 문제의 무료 힌트입니다. 1초만 훑어보세요.',
      },
      {
        id: 'p6-10-144',
        blankNumber: 144,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 30,
        cluePhrases: ['meet for at least one hour each month from April through September.'],
        choices: [
          {
            key: 'A',
            text: 'These sessions may take place either in person or virtually, depending on each pair’s schedule.',
            explanation: '정답! 앞 문장의 "매월 최소 1시간 만남(meet)"을 "These sessions"로 받아 대면/화상 진행 방식을 안내합니다.',
          },
          {
            key: 'B',
            text: 'Travel expenses for international conferences require vice-president approval.',
            explanation: '해외 출장비는 사내 멘토링과 무관.',
          },
          {
            key: 'C',
            text: 'The cafeteria will serve complimentary refreshments on March 10.',
            explanation: '구내식당 다과는 모임 방식과 무관.',
          },
          {
            key: 'D',
            text: 'Only managers with ten years of tenure are allowed to apply as mentees.',
            explanation: '앞 문단에서 주니어 직원이 멘티라고 명시했으므로 모순.',
            isTrap: true,
          },
        ],
        answer: 'A',
        formulaTitle: '지시어(These sessions) ↔ 앞 문장(meet for at least one hour)',
        threeSecRule: '앞 문장이 월 1시간 모임(meet) → These sessions로 받아 진행 방식을 설명하는 A 확정!',
        csatTrapNote: '지시어 These + 명사(sessions)가 앞 문장의 동사(meet)를 명사로 받아주는 전형적 연결 패턴입니다.',
      },
      {
        id: 'p6-10-145',
        blankNumber: 145,
        category: '접속사 문맥',
        targetSeconds: 15,
        cluePhrases: ['our committee reviews all submissions carefully', 'spots are assigned based on application quality'],
        choices: [
          { key: 'A', text: 'Because', explanation: '정답! 위원회가 적합한 매칭을 위해 신중히 검토하기 "때문에(Because)" 선착순이 아니라 지원서 완성도 순으로 배정.' },
          { key: 'B', text: 'Although', explanation: '역접. 앞뒤가 원인-결과 관계이므로 탈락.', isTrap: true },
          { key: 'C', text: 'Unless', explanation: '~하지 않는 한.' },
          { key: 'D', text: 'Despite', explanation: '전치사. 뒤에 절(committee reviews) 불가.' },
        ],
        answer: 'A',
        formulaTitle: '원인(신중히 검토) + 결과(완성도 순 배정) → 인과 접속사 Because/Since',
        threeSecRule: '뒤에 주어+동사(committee reviews) → Despite 탈락 → 원인·결과 논리 확인 → Because 3초 컷!',
        csatTrapNote: '인과(Because) vs 양보(Although)는 두 절의 논리 방향만 3초 체크하면 틀릴 일이 없습니다.',
      },
      {
        id: 'p6-10-146',
        blankNumber: 146,
        category: '명령문 동사 어휘',
        targetSeconds: 12,
        cluePhrases: ['For additional details, please', 'the Talent Development page on the intranet'],
        choices: [
          { key: 'A', text: 'consult', explanation: '정답! [consult + 페이지/매뉴얼/일정표] = ~을 참고하다(확인하다). 토익 최빈출 타동사!' },
          { key: 'B', text: 'refer', explanation: '자동사! refer to the page처럼 전치사 to가 반드시 필요!', isTrap: true },
          { key: 'C', text: 'look', explanation: '자동사! look at 필수.' },
          { key: 'D', text: 'inquire', explanation: '자동사! inquire about 필수.' },
        ],
        answer: 'A',
        formulaTitle: 'consult + 자료/페이지 (타동사) vs refer to + 자료/페이지 (자동사)',
        threeSecRule: '빈칸 뒤에 전치사 없이 바로 the Talent Development page → refer/look/inquire 전부 자동사 탈락 → consult 2초 컷!',
        csatTrapNote: 'consult를 "상담하다"로만 알면 놓칩니다. 토익에서 consult + 문서/웹사이트 = "참고하다(= refer to)"는 990 필수 암기!',
      },
    ],
  },
];
