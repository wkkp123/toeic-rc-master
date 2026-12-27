import { Part6Passage } from '../types/toeic';

export const PART6_BATCH_6: Part6Passage[] = [
  {
    id: 'p6-set-18',
    part: 'part6',
    docType: 'Letter',
    title: '비영리 자선단체 기부 감사 및 연례 보고서 안내 서신',
    headerMeta: ['GREENHARBOR CONSERVATION FUND', 'December 12', 'Dear Ms. Okafor,'],
    body: `On behalf of our board of trustees and volunteer biologists, I want to express our deepest gratitude for your generous $500 contribution to the GreenHarbor Conservation Fund. Donations like yours directly support coastal wetland restoration and youth environmental education across our region.

This year alone, our teams planted over 18,000 native marsh grasses and removed twelve tons of plastic debris from local shorelines. [131].

Because GreenHarbor is a registered nonprofit organization, your gift is fully tax-deductible to the extent permitted by law. Please keep this letter as your official [132] for year-end tax filing purposes. We have also enclosed our 2026 Impact Summary, [133] highlights the measurable progress we achieved together. Thank you once again for your [134] partnership.`,
    translation: `오카포르 님께,
이사회와 자원봉사 생물학자들을 대표하여 그린하버 보존 기금에 $500를 관대히 기부해 주신 데 깊은 감사를 드립니다. 귀하와 같은 기부금은 우리 지역의 연안 습지 복원과 청소년 환경 교육을 직접 지원합니다.
올해에만 저희 팀은 18,000그루 이상의 토종 습지 식물을 심고 지역 해안선에서 12톤의 플라스틱 쓰레기를 수거했습니다. [131] (이러한 노력 덕분에 지난해 이후 두 종의 멸종위기 바닷새가 만으로 돌아왔습니다.)
그린하버는 등록된 비영리 단체이므로 귀하의 기부금은 법이 허용하는 범위 내에서 전액 세액 공제가 가능합니다. 연말 세금 신고용 공식 영수증으로 이 서신을 보관해 주십시오. 우리가 함께 이룬 측정 가능한 성과를 담은 2026 임팩트 요약서도 동봉했습니다. 지속적인 파트너십에 다시 한번 감사드립니다.`,
    questions: [
      {
        id: 'p6-18-131',
        blankNumber: 131,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['planted over 18,000 native marsh grasses and removed twelve tons of plastic debris'],
        choices: [
          {
            key: 'A',
            text: 'Thanks to these efforts, two endangered seabird species have returned to nest in the bay since last year.',
            explanation: '정답! 앞 문장의 습지 복원·쓰레기 수거(these efforts)로 인한 긍정적 생태 성과를 자연스럽게 연결합니다.',
          },
          {
            key: 'B',
            text: 'Our administrative office will relocate to a larger tower downtown.',
            explanation: '사무실 이전은 습지 복원 성과와 무관.',
          },
          {
            key: 'C',
            text: 'Unfortunately, no volunteers signed up for this year’s clean-up.',
            explanation: '12톤 수거 및 18,000그루 식재와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Parking fees at the public marina will rise next spring.',
            explanation: '주차 요금은 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '활동 실적(앞) → Thanks to these efforts + 구체적 생태 성과(A)!',
        threeSecRule: '18,000그루 식재 + 12톤 수거 → Thanks to these efforts(A) 10초 컷!',
        csatTrapNote: '자선단체 감사 편지의 2문단은 [올해 활동 실적 → 긍정적 결과] 구조입니다.',
      },
      {
        id: 'p6-18-132',
        blankNumber: 132,
        category: '명사 어휘',
        targetSeconds: 12,
        cluePhrases: ['keep this letter as your official', 'for year-end tax filing purposes'],
        choices: [
          { key: 'A', text: 'receipt', explanation: '정답! 연말 세금 공제 신고용 공식 "영수증(receipt)"으로 이 편지를 보관!' },
          { key: 'B', text: 'itinerary', explanation: '여행 일정표.' },
          { key: 'C', text: 'warranty', explanation: '보증서.' },
          { key: 'D', text: 'resume', explanation: '이력서.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'official receipt for tax filing purposes (세금 신고용 공식 영수증)',
        threeSecRule: 'tax-deductible + tax filing purposes → receipt 2초 컷!',
        csatTrapNote: 'tax-deductible(세금 공제 가능한)은 기부·비영리 지문의 핵심 형용사입니다.',
      },
      {
        id: 'p6-18-133',
        blankNumber: 133,
        category: '계속적 용법 관계대명사',
        targetSeconds: 10,
        cluePhrases: ['our 2026 Impact Summary,', 'highlights the measurable progress'],
        choices: [
          { key: 'A', text: 'which', explanation: '정답! 사물 선행사(Impact Summary) + 콤마(,) 뒤 주격 관계대명사 which!' },
          { key: 'B', text: 'that', explanation: '콤마 뒤 that 절대 불가!', isTrap: true },
          { key: 'C', text: 'who', explanation: '사물 선행사 불가.' },
          { key: 'D', text: 'what', explanation: '선행사 존재.' },
        ],
        answer: 'A',
        formulaTitle: '사물 선행사 , [which] + 동사(highlights)',
        threeSecRule: '콤마 뒤 + 동사(highlights) → which 2초 컷!',
        csatTrapNote: '콤마 뒤 which 공식은 Part 6에서도 2초 점수입니다.',
      },
      {
        id: 'p6-18-134',
        blankNumber: 134,
        category: '형용사 어휘',
        targetSeconds: 12,
        cluePhrases: ['Thank you once again for your', 'partnership'],
        choices: [
          { key: 'A', text: 'continued', explanation: '정답! [your continued support / partnership] = 지속적인 성원/파트너십! 감사 편지 마무리 고정 표현!' },
          { key: 'B', text: 'continuing', explanation: '토익에서는 your continued support/partnership이 표준 고정 표현!', isTrap: true },
          { key: 'C', text: 'continue', explanation: '동사.' },
          { key: 'D', text: 'continually', explanation: '부사.' },
        ],
        answer: 'A',
        formulaTitle: 'Thank you for your [continued] support / loyalty / partnership',
        threeSecRule: 'your ___ partnership → continued 2초 컷!',
        csatTrapNote: 'continued support/partnership은 이메일·서신 마지막 줄의 1초 공식입니다.',
      },
    ],
  },
  {
    id: 'p6-set-19',
    part: 'part6',
    docType: 'Memo',
    title: '사내 신형 전기차 충전소 개장 및 이용 규칙 안내',
    headerMeta: [
      'TO: All Campus Commuters',
      'FROM: Facilities & Sustainability',
      'DATE: March 3',
      'SUBJECT: Opening of 16 New EV Charging Stations',
    ],
    body: `We are pleased to announce that 16 Level-2 electric vehicle charging stations on Level P1 of the East Garage are now fully operational. Charging is available free of charge to all employees who register their license plate number through the Campus Commute portal.

To ensure fair access for everyone, vehicles may remain plugged in for a [135] of four hours per session. Once your battery is charged or your four-hour window expires, please move your car to a standard parking space [136] waiting colleagues can use the charger.

[137]. If all 16 stations are currently occupied, you may join the real-time digital waitlist in the Campus Commute app, which will send a push notification the moment a spot opens up. Please report any malfunctioning connectors to Facilities [138] so technicians can inspect them promptly.`,
    translation: `동쪽 주차장 P1층의 레벨2 전기차 충전소 16기가 이제 완전히 가동됨을 알려드립니다. 캠퍼스 커뮤트 포털에 차량 번호판을 등록한 모든 직원은 무료로 충전할 수 있습니다.
모두에게 공정한 이용 기회를 보장하기 위해 차량은 1회 최대 4시간까지 충전기를 꽂아둘 수 있습니다. 배터리가 충전되거나 4시간 이용 시간이 만료되면, 대기 중인 동료들이 충전기를 사용할 수 있도록 일반 주차 공간으로 차량을 이동해 주십시오.
[137] (4시간 제한을 초과해 충전 구역에 계속 주차된 차량에는 알림 경고 메시지가 발송됩니다.) 16개 충전소가 모두 사용 중이면 캠퍼스 커뮤트 앱의 실시간 디지털 대기열에 등록할 수 있으며, 자리가 나는 즉시 푸시 알림을 보내드립니다. 고장 난 커넥터가 있으면 기술자가 신속히 점검할 수 있도록 시설팀에 즉시 신고해 주십시오.`,
    questions: [
      {
        id: 'p6-19-135',
        blankNumber: 135,
        category: '명사 어휘 (상한/한도)',
        targetSeconds: 12,
        cluePhrases: ['for a', 'of four hours per session'],
        choices: [
          { key: 'A', text: 'maximum', explanation: '정답! [a maximum of four hours] = 최대 4시간! (공정한 이용을 위한 상한 시간).' },
          { key: 'B', text: 'minimum', explanation: '최소 4시간(공정 이용을 위한 제한 문맥과 반대 함정!).', isTrap: true },
          { key: 'C', text: 'refund', explanation: '환불.' },
          { key: 'D', text: 'deposit', explanation: '보증금.' },
        ],
        answer: 'A',
        formulaTitle: 'a maximum of + 시간/인원 (최대 ~) vs a minimum of (최소 ~)',
        threeSecRule: '공정 이용(fair access) + 4시간 만료 시 이동 → 최대 4시간(a maximum of) 2초 컷!',
        csatTrapNote: 'maximum vs minimum은 문맥이 "이용 제한(상한)"인지 "자격 요건(하한)"인지 1초 확인하세요.',
      },
      {
        id: 'p6-19-136',
        blankNumber: 136,
        category: '목적 접속사',
        targetSeconds: 10,
        cluePhrases: ['move your car to a standard parking space', 'waiting colleagues can use the charger'],
        choices: [
          { key: 'A', text: 'so that', explanation: '정답! [so that + 주어(waiting colleagues) + can + V] = 동료들이 사용할 수 있도록!' },
          { key: 'B', text: 'in order to', explanation: '뒤에 절(colleagues can use) 불가!', isTrap: true },
          { key: 'C', text: 'because of', explanation: '전치사.' },
          { key: 'D', text: 'despite', explanation: '전치사.' },
        ],
        answer: 'A',
        formulaTitle: 'so that + S + can ~',
        threeSecRule: '빈칸 뒤 [waiting colleagues can use] → so that 2초 컷!',
        csatTrapNote: 'Part 6에서 반복 출제되는 목적절 공식입니다.',
      },
      {
        id: 'p6-19-137',
        blankNumber: 137,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['four-hour window expires, please move your car'],
        choices: [
          {
            key: 'A',
            text: 'Drivers who leave their vehicles parked in charging bays beyond the four-hour limit will receive an automated reminder alert.',
            explanation: '정답! 앞 문장의 "4시간 만료 시 이동 요청"을 받아 4시간 초과 시 자동 알림 발송 규정을 자연스럽게 이어줍니다.',
          },
          {
            key: 'B',
            text: 'The East Garage was repainted blue and white last summer.',
            explanation: '도색 색상은 충전 규정과 무관.',
          },
          {
            key: 'C',
            text: 'Charging costs $15 per hour for all full-time employees.',
            explanation: '1문단의 무료(free of charge)와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'D',
            text: 'Bicycle helmets are sold at the campus bookstore.',
            explanation: '자전거 헬멧은 전기차 충전과 무관.',
          },
        ],
        answer: 'A',
        formulaTitle: '앞 문장(4시간 만료 시 이동) → 4시간 초과 시 조치(A) 연결!',
        threeSecRule: 'four-hour window(앞) ↔ beyond the four-hour limit(A)! C는 무료와 모순.',
        csatTrapNote: '앞 문장의 구체적 수치(four-hour)를 그대로 이어받는 보기가 강한 정답 후보입니다.',
      },
      {
        id: 'p6-19-138',
        blankNumber: 138,
        category: '부사 어휘',
        targetSeconds: 12,
        cluePhrases: ['report any malfunctioning connectors to Facilities', 'so technicians can inspect them promptly'],
        choices: [
          { key: 'A', text: 'immediately', explanation: '정답! 고장 신고를 "즉시(immediately)" 해서 기술자가 신속히 점검할 수 있도록!' },
          { key: 'B', text: 'rarely', explanation: '드물게.' },
          { key: 'C', text: 'formerly', explanation: '이전에.' },
          { key: 'D', text: 'narrowly', explanation: '간신히.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'report malfunctions / issues + [immediately / promptly]',
        threeSecRule: '고장 신고 + inspect promptly → immediately 2초 컷!',
        csatTrapNote: 'report ~ immediately는 시설/보안 공지문 최빈출 부사입니다.',
      },
    ],
  },
  {
    id: 'p6-set-20',
    part: 'part6',
    docType: 'Press Release',
    title: '글로벌 물류 기업 무인 드론 배송 시범 사업 승인 보도자료',
    headerMeta: ['FOR IMMEDIATE RELEASE — DENVER, CO', 'October 28'],
    body: `SkyDrop Logistics announced today that it has received federal aviation clearance to launch commercial drone deliveries for prescription medications across suburban Denver. Beginning November 15, participating pharmacies will be able to dispatch urgent orders weighing up to five pounds directly to patients’ backyards in under twenty minutes.

Each autonomous aircraft is equipped with obstacle-avoidance radar and a parachute safety system, ensuring [139] operation even in gusty autumn winds. [140].

"For homebound seniors and rural families, waiting two days for essential prescriptions can be a serious hardship," said SkyDrop CEO Rachel Sato. "Our aerial network bridges that last-mile gap cleanly and [141]." Following a six-month evaluation phase in Colorado, SkyDrop plans to [142] the service to three additional metropolitan areas in the Southwest.`,
    translation: `스카이드롭 로지스틱스는 오늘 덴버 교외 지역 전역에서 처방약 상업용 드론 배송을 시작할 연방 항공청 승인을 받았다고 발표했습니다. 11월 15일부터 참여 약국들은 최대 5파운드 무게의 긴급 주문을 환자 집 뒷마당으로 20분 이내에 직접 발송할 수 있게 됩니다.
각 자율비행 기체에는 장애물 회피 레이더와 낙하산 안전 시스템이 장착되어 돌풍이 부는 가을 바람 속에서도 안전한 운항을 보장합니다. [140] (또한 모든 배송은 실시간 원격 조종사 팀에 의해 중앙 통제 센터에서 모니터링됩니다.)
레이첼 사토 CEO는 "거동이 불편한 어르신과 교외 가정에 필수 처방약을 이틀간 기다리는 것은 큰 어려움입니다. 저희 항공 네트워크가 그 라스트마일 격차를 깨끗하고 저렴하게 메워줍니다."라고 말했습니다. 콜로라도에서 6개월간의 평가 단계를 거친 뒤, 스카이드롭은 남서부 3개 대도시 지역으로 서비스를 확대할 계획입니다.`,
    questions: [
      {
        id: 'p6-20-139',
        blankNumber: 139,
        category: '형용사 어휘',
        targetSeconds: 12,
        cluePhrases: ['obstacle-avoidance radar and a parachute safety system, ensuring', 'operation'],
        choices: [
          { key: 'A', text: 'dependable', explanation: '정답! 안전 레이더·낙하산 장착 → "신뢰할 수 있는/안정적인(dependable)" 운항 보장!' },
          { key: 'B', text: 'fragile', explanation: '깨지기 쉬운.' },
          { key: 'C', text: 'vacant', explanation: '비어 있는.' },
          { key: 'D', text: 'expired', explanation: '만료된.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'dependable / reliable / safe + operation / service',
        threeSecRule: '안전 시스템 장착 → 안정적인 운항(dependable operation) 2초 컷!',
        csatTrapNote: 'dependable = reliable(신뢰할 수 있는)는 기술·제품 보도자료 단골 형용사입니다.',
      },
      {
        id: 'p6-20-140',
        blankNumber: 140,
        category: '문장 삽입',
        isSentenceInsertion: true,
        targetSeconds: 25,
        cluePhrases: ['autonomous aircraft is equipped with obstacle-avoidance radar and a parachute safety system'],
        choices: [
          {
            key: 'A',
            text: 'In addition, every flight is monitored in real time by licensed remote pilots at our central command hub.',
            explanation: '정답! 앞 문장의 드론 안전 장비(레이더·낙하산)에 In addition으로 실시간 원격 조종사 모니터링 안전 장치를 덧붙입니다.',
          },
          {
            key: 'B',
            text: 'Pharmacies in Denver will close permanently on November 15.',
            explanation: '11월 15일 참여 약국 배송 개시와 정면 모순!',
            isTrap: true,
          },
          {
            key: 'C',
            text: 'The company also manufactures luxury leather handbags.',
            explanation: '물류 드론 보도자료와 무관.',
          },
          {
            key: 'D',
            text: 'Patients must drive to the airport to collect their medicine.',
            explanation: '뒷마당 직접 배송과 정면 모순!',
          },
        ],
        answer: 'A',
        formulaTitle: '안전 장치1(레이더·낙하산) + In addition + 안전 장치2(실시간 모니터링)!',
        threeSecRule: '드론 안전성 강조 문단 → In addition 실시간 모니터링(A) 10초 컷!',
        csatTrapNote: 'B와 D처럼 본문 사실과 정면 모순되는 보기를 1초 만에 지우세요.',
      },
      {
        id: 'p6-20-141',
        blankNumber: 141,
        category: '병렬 품사 자리 (부사)',
        targetSeconds: 12,
        cluePhrases: ['cleanly and'],
        choices: [
          { key: 'A', text: 'afford', explanation: '동사.' },
          { key: 'B', text: 'affordable', explanation: '형용사. 앞의 부사 cleanly와 and 병렬이므로 부사 필수!', isTrap: true },
          { key: 'C', text: 'affordably', explanation: '정답! [cleanly(부사) and affordably(부사)] — 부사 병렬 구조!' },
          { key: 'D', text: 'affordability', explanation: '명사.' },
        ],
        answer: 'C',
        formulaTitle: '부사(cleanly) + and + [부사(affordably)] (등위접속사 병렬 공식)',
        threeSecRule: 'cleanly and ___ → 부사 병렬 affordably 2초 컷!',
        csatTrapNote: 'and 앞 단어의 품사(-ly 부사)만 확인하면 해석 없이 2초 만에 풀립니다.',
      },
      {
        id: 'p6-20-142',
        blankNumber: 142,
        category: '비즈니스 동사 어휘 (expand vs extend)',
        targetSeconds: 15,
        cluePhrases: ['plans to', 'the service to three additional metropolitan areas'],
        choices: [
          { key: 'A', text: 'expand', explanation: '정답! [expand + 서비스 + to 추가 지역] = 서비스 지역/규모를 확장하다!' },
          { key: 'B', text: 'suspend', explanation: '중단하다.' },
          { key: 'C', text: 'expire', explanation: '자동사.' },
          { key: 'D', text: 'resign', explanation: '사임하다.', isTrap: true },
        ],
        answer: 'A',
        formulaTitle: 'expand + service / operations + to additional areas/markets',
        threeSecRule: '3개 추가 대도시 지역으로 서비스를 "확장하다" → expand 2초 컷!',
        csatTrapNote: '지역·시장 확대는 expand, 시간·기한 연장은 extend!',
      },
    ],
  },
];
