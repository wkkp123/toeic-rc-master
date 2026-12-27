import { Part5Question, Part6Passage, Part7PassageSet } from '../types/toeic';
import { MOCK_TEST_SET_2 } from './mockSet2';
import { MOCK_TEST_SET_3 } from './mockSet3';
import { MOCK_TEST_SET_4 } from './mockSet4';
import { MOCK_TEST_SET_5 } from './mockSet5';
import { MOCK_TEST_SET_6 } from './mockSet6';
import { MOCK_TEST_SET_7 } from './mockSet7';
import { MOCK_TEST_SET_8 } from './mockSet8';
import { MOCK_TEST_SET_9 } from './mockSet9';
import { MOCK_TEST_SET_10 } from './mockSet10';
import { MOCK_TEST_SET_11 } from './mockSet11';
import { MOCK_TEST_SET_12 } from './mockSet12';

export interface MockTestConfig {
  id: string;
  title: string;
  subtitle: string;
  totalMinutes: number;
  part5: Part5Question[];
  part6: Part6Passage[];
  part7: Part7PassageSet[];
}

export const MOCK_TEST_SET: MockTestConfig = {
  id: 'mock-rc-mini-1',
  title: '실전 RC 모의고사 1회 (압축 풀세트)',
  subtitle: 'Part 5 (6문항) + Part 6 (4문항) + Part 7 단일·이중 (7문항) = 총 17문항 · 제한시간 14분',
  totalMinutes: 14,
  part5: [
    {
      id: 'm1-p5-1',
      part: 'part5',
      category: '품사 자리 3초 컷',
      difficulty: '기본',
      targetSeconds: 12,
      sentence:
        'The marketing director praised the design team for its _______ approach to the autumn product launch.',
      cluePhrases: ['its', 'approach'],
      choices: [
        { key: 'A', text: 'innovate', explanation: '동사. 소유격(its)과 명사(approach) 사이에 올 수 없음.' },
        { key: 'B', text: 'innovative', explanation: '정답! 소유격(its) + 형용사(innovative) + 명사(approach)의 가장 기본적인 3초 공식.' },
        { key: 'C', text: 'innovatively', explanation: '부사. 명사(approach)를 직접 수식 불가.' },
        { key: 'D', text: 'innovation', explanation: '명사. 복합명사 innovation approach보다 형용사 innovative approach가 표준.', isTrap: true },
      ],
      answer: 'B',
      formulaTitle: '소유격(its) + [형용사] + 명사(approach)',
      threeSecRule: '소유격과 명사 사이 = 형용사 자리. innovative 3초 컷!',
      csatTrapNote: '복합명사가 아닐 때 명사 앞은 형용사가 최우선입니다. innovative approach는 토익 단골 짝꿍입니다.',
      translation: '마케팅 이사는 가을 신제품 출시에 대한 디자인 팀의 혁신적인 접근 방식을 칭찬했습니다.',
    },
    {
      id: 'm1-p5-2',
      part: 'part5',
      category: '전치사 vs 접속사',
      difficulty: '중급',
      targetSeconds: 15,
      sentence:
        '_______ the newly installed solar panels reach full capacity, the factory’s electricity costs are expected to drop by 30 percent.',
      cluePhrases: ['the newly installed solar panels reach full capacity,'],
      choices: [
        { key: 'A', text: 'Once', explanation: '정답! [Once + S + V(현재시제)] = 일단 ~하면. 뒤에 주어(panels)와 동사(reach)가 있으므로 접속사 필수.' },
        { key: 'B', text: 'Upon', explanation: '전치사. 뒤에 명사/동명사(Upon reaching)가 와야 함.', isTrap: true },
        { key: 'C', text: 'During', explanation: '전치사. 절(S+V)을 이끌 수 없음.' },
        { key: 'D', text: 'Regarding', explanation: '전치사(~에 관하여). 절 연결 불가.' },
      ],
      answer: 'A',
      formulaTitle: '빈칸 뒤 주어+동사(reach) → 접속사 Once만 생존!',
      threeSecRule: '보기 중 접속사는 Once 하나뿐입니다(Upon, During, Regarding 전부 전치사). 해석 없이 3초 컷!',
      csatTrapNote: 'Once를 "한때(부사)"로만 알면 놓칩니다. 토익에서 문두 Once는 99% "일단 ~하면" 접속사입니다.',
      translation: '새로 설치된 태양광 패널이 최대 출력에 도달하면, 공장의 전기 비용은 30% 감소할 것으로 예상됩니다.',
    },
    {
      id: 'm1-p5-3',
      part: 'part5',
      category: '동사 어휘·콜로케이션',
      difficulty: '중급',
      targetSeconds: 18,
      sentence:
        'Passengers flying internationally are advised to _______ their boarding passes at least two hours prior to departure.',
      cluePhrases: ['are advised to', 'their boarding passes'],
      choices: [
        { key: 'A', text: 'obtain', explanation: '정답! obtain a boarding pass / permit / license = 탑승권/허가증을 발급받다(얻다).' },
        { key: 'B', text: 'occur', explanation: '자동사(발생하다). 목적어 불가.' },
        { key: 'C', text: 'reside', explanation: '자동사(거주하다). 목적어 불가.' },
        { key: 'D', text: 'consist', explanation: '자동사(consist of). 목적어 불가.', isTrap: true },
      ],
      answer: 'A',
      formulaTitle: '빈칸 뒤 목적어(their boarding passes) → 타동사 obtain 유일!',
      threeSecRule: 'occur, reside, consist는 전부 자동사라 목적어를 못 받습니다. 타동사 obtain만 정답.',
      csatTrapNote: '자동사 3개 + 타동사 1개 조합은 토익이 가장 좋아하는 5초 컷 구조입니다.',
      translation: '국제선 탑승객들은 출발 최소 2시간 전까지 탑승권을 발급받으실 것을 권장합니다.',
    },
    {
      id: 'm1-p5-4',
      part: 'part5',
      category: '관계대명사 소유격',
      difficulty: '990 킬러',
      targetSeconds: 18,
      sentence:
        'The grant is awarded exclusively to small businesses _______ annual revenue does not exceed $2 million.',
      cluePhrases: ['small businesses', 'annual revenue does not exceed'],
      choices: [
        { key: 'A', text: 'which', explanation: '뒤에 주어(annual revenue)와 동사·목적어가 모두 있는 완전한 절이므로 주격/목적격 which 불가.', isTrap: true },
        { key: 'B', text: 'who', explanation: '선행사가 businesses(사물/기관)이며 뒤에 완전한 절.' },
        { key: 'C', text: 'whose', explanation: '정답! [선행사(businesses) + whose + 명사(annual revenue) + V] = 그 기업들의 연간 매출이 ~인.' },
        { key: 'D', text: 'what', explanation: '선행사(small businesses)가 이미 있으므로 what 불가.' },
      ],
      answer: 'C',
      formulaTitle: '선행사 + [whose] + 무관사 명사 + 동사',
      threeSecRule: '빈칸 뒤에 관사 없는 명사(annual revenue)가 주어로 오고 뒷절이 완전 → 소유격 관계대명사 whose!',
      csatTrapNote: '수능에서는 whose가 사람 뒤에만 온다고 착각하기 쉬운데, 토익에서는 기업/제품/건물(사물 선행사) 뒤에도 whose가 매우 자주 출제됩니다.',
      translation: '이 보조금은 연간 매출이 200만 달러를 초과하지 않는 소기업에만 독점적으로 수여됩니다.',
    },
    {
      id: 'm1-p5-5',
      part: 'part5',
      category: '비교급 강조 부사',
      difficulty: '기본',
      targetSeconds: 12,
      sentence:
        'Thanks to the automated sorting system, warehouse order fulfillment is now _______ faster than it was last year.',
      cluePhrases: ['faster than'],
      choices: [
        { key: 'A', text: 'very', explanation: '원급만 수식! 비교급(faster) 앞에는 절대 불가.', isTrap: true },
        { key: 'B', text: 'significantly', explanation: '정답! 비교급(faster)을 강조하는 부사(much, far, even, still, significantly, considerably).' },
        { key: 'C', text: 'too', explanation: '비교급 수식 불가.' },
        { key: 'D', text: 'so', explanation: '비교급 수식 불가.' },
      ],
      answer: 'B',
      formulaTitle: '비교급 강조: much / far / even / significantly + 비교급',
      threeSecRule: '빈칸 바로 뒤에 faster than(비교급)! very/too/so는 비교급 수식 불가 → significantly 3초 컷.',
      csatTrapNote: '중고등 문법의 much/even/far 외에 토익에서는 significantly, considerably, substantially가 비교급 강조로 자주 나옵니다.',
      translation: '자동 분류 시스템 덕분에 창고 주문 처리가 작년보다 훨씬 더 빨라졌습니다.',
    },
    {
      id: 'm1-p5-6',
      part: 'part5',
      category: '부사 어휘 함정',
      difficulty: '990 킬러',
      targetSeconds: 18,
      sentence:
        'Dr. Lin’s presentation was _______ well received by the conference attendees, many of whom requested copies of her slides.',
      cluePhrases: ['well received', 'many of whom requested copies'],
      choices: [
        { key: 'A', text: 'exceptionally', explanation: '정답! "유난히, 대단히(exceptionally well received)" — 긍정적 정도를 강조하는 토익 단골 부사.' },
        { key: 'B', text: 'hardly', explanation: '거의 ~않다(부정어). 뒷절(많은 참석자가 슬라이드 요청)과 정반대.', isTrap: true },
        { key: 'C', text: 'formerly', explanation: '이전에. 시점 부사로 well received 수식 부자연스러움.' },
        { key: 'D', text: 'mutually', explanation: '상호 간에. 문맥 불일치.' },
      ],
      answer: 'A',
      formulaTitle: 'exceptionally / remarkably / overwhelmingly + well received',
      threeSecRule: '뒷절에서 슬라이드 사본을 많이 요청했다 = 대단히 호평받았다 → exceptionally well received.',
      csatTrapNote: 'exceptionally를 "예외적으로"로만 해석하면 어색해 보이지만, 토익에서는 "대단히/매우(=extremely)"로 쓰이는 990 필수 부사입니다.',
      translation: '린 박사의 발표는 컨퍼런스 참석자들로부터 대단히 좋은 반응을 얻었으며, 그중 다수가 슬라이드 사본을 요청했습니다.',
    },
  ],
  part6: [
    {
      id: 'm1-p6-1',
      part: 'part6',
      docType: 'E-mail',
      title: '신규 거래처 물류 계약 갱신 안내',
      headerMeta: [
        'To: Hannah Seo <hseo@kestrelgoods.com>',
        'From: Marcus Bennett <mbennett@pacificfreight.com>',
        'Date: August 22',
        'Subject: Renewal of Annual Shipping Agreement',
      ],
      body: `Dear Ms. Seo,

We are writing to remind you that Kestrel Goods’ current shipping contract with Pacific Freight is set to [131] on September 30. Over the past twelve months, it has been our privilege to handle your regional deliveries with a 99.4 percent on-time rate.

If you choose to renew for another year before September 15, we are pleased to offer a 5 percent loyalty discount on all freight charges. [132].

To lock in this preferential rate, simply sign and return the [133] renewal form via e-mail. Should you wish to adjust your monthly shipment volume or add weekend pickup services, please let me know [134] I can prepare a customized quote for your review.

Warm regards,
Marcus Bennett, Account Manager`,
      translation: `서 님께,
케스트럴 굿즈와 퍼시픽 프레이트의 현재 배송 계약이 9월 30일에 만료될 예정임을 알려드리고자 연락드립니다. 지난 12개월간 99.4%의 정시 배송률로 귀사의 지역 배송을 담당하게 되어 영광이었습니다.
9월 15일 이전에 1년 재계약을 선택하시면 모든 운임에 대해 5% 충성 고객 할인을 제공해 드립니다. [132] (게다가 기존에 무료로 제공되던 화물 보험 혜택도 그대로 유지됩니다.)
이 우대 요율을 확정하시려면 첨부된 갱신 양식에 서명하여 이메일로 회신해 주십시오. 월간 배송량을 조정하거나 주말 픽업 서비스를 추가하고 싶으시면, 검토하실 맞춤형 견적서를 준비할 수 있도록 알려주시기 바랍니다.`,
      questions: [
        {
          id: 'm1-p6-131',
          blankNumber: 131,
          category: '비즈니스 동사 어휘',
          targetSeconds: 15,
          cluePhrases: ['current shipping contract', 'on September 30'],
          choices: [
            { key: 'A', text: 'expire', explanation: '정답! 계약(contract)/회원권이 특정 날짜에 "만료되다(expire)".' },
            { key: 'B', text: 'retire', explanation: '은퇴하다. 사람이 주어.' },
            { key: 'C', text: 'cancel', explanation: '타동사(취소하다). 계약이 스스로 취소되는 수동(be canceled)이어야 함.', isTrap: true },
            { key: 'D', text: 'depart', explanation: '출발하다.' },
          ],
          answer: 'A',
          formulaTitle: 'contract / subscription / warranty + expire (자동사)',
          threeSecRule: '주어가 shipping contract이고 날짜(on September 30)에 끝남 → 자동사 expire 3초 컷.',
          csatTrapNote: 'be set to expire(만료될 예정이다)는 토익 Part 6 갱신 이메일의 고정 첫 문장입니다.',
        },
        {
          id: 'm1-p6-132',
          blankNumber: 132,
          category: '문장 삽입',
          isSentenceInsertion: true,
          targetSeconds: 30,
          cluePhrases: ['offer a 5 percent loyalty discount on all freight charges.'],
          choices: [
            {
              key: 'A',
              text: 'In addition, your complimentary cargo insurance coverage will remain unchanged.',
              explanation: '정답! 앞 문장의 재계약 혜택(5% 할인)에 In addition으로 추가 혜택(무료 화물 보험 유지)을 자연스럽게 덧붙입니다.',
            },
            {
              key: 'B',
              text: 'Our main warehouse will be relocated to a different city next winter.',
              explanation: '창고 이전은 재계약 할인 혜택과 무관.',
            },
            {
              key: 'C',
              text: 'Unfortunately, we are no longer accepting new corporate clients.',
              explanation: '기존 고객 재계약 권유 메일에 모순되는 내용.',
              isTrap: true,
            },
            {
              key: 'D',
              text: 'The invoice from last May has still not been paid in full.',
              explanation: '미납 독촉은 할인 제안 흐름과 단절.',
            },
          ],
          answer: 'A',
          formulaTitle: '혜택 제시(5% discount) + In addition(추가 혜택) 흐름',
          threeSecRule: '앞 문장이 5% 할인 혜택 → 연결어 In addition으로 두 번째 혜택(무료 화물 보험 유지)을 연결하는 A가 정답.',
          csatTrapNote: '이메일의 톤(긍정적 재계약 제안)만 잡아도 부정적/무관한 보기 B, C, D가 바로 소거됩니다.',
        },
        {
          id: 'm1-p6-133',
          blankNumber: 133,
          category: '분사형 형용사',
          targetSeconds: 12,
          cluePhrases: ['return the', 'renewal form via e-mail'],
          choices: [
            { key: 'A', text: 'attach', explanation: '동사원형.' },
            { key: 'B', text: 'attaching', explanation: '능동 분사. 양식이 첨부하는 게 아니라 첨부된 대상.', isTrap: true },
            { key: 'C', text: 'attached', explanation: '정답! 이메일에 "첨부된(attached)" 양식 — 토익 이메일 최빈출 표현.' },
            { key: 'D', text: 'attachment', explanation: '명사. attachment renewal form은 부자연스러움.' },
          ],
          answer: 'C',
          formulaTitle: 'the attached / enclosed + 서류(form, file, invoice)',
          threeSecRule: 'via e-mail + renewal form → attached 3초 컷!',
          csatTrapNote: '이메일은 attached, 우편은 enclosed. 이 2개는 보자마자 1초 만에 고르는 공식입니다.',
        },
        {
          id: 'm1-p6-134',
          blankNumber: 134,
          category: '목적 접속사',
          targetSeconds: 15,
          cluePhrases: ['please let me know', 'I can prepare a customized quote'],
          choices: [
            { key: 'A', text: 'so that', explanation: '정답! "~할 수 있도록(so that + S + can/may + V)". 토익 이메일 마무리 공식!' },
            { key: 'B', text: 'in order to', explanation: '뒤에 동사원형이 와야 하는데 주어+동사(I can prepare)가 왔으므로 탈락.', isTrap: true },
            { key: 'C', text: 'unless', explanation: '~하지 않는 한. 문맥 반대.' },
            { key: 'D', text: 'because of', explanation: '전치사. 절 연결 불가.' },
          ],
          answer: 'A',
          formulaTitle: 'so that + S + can ~ vs in order to + 동사원형',
          threeSecRule: '빈칸 뒤에 [I can prepare] 절이 왔으므로 in order to(전치사적 부정사) 탈락 → so that 확정!',
          csatTrapNote: '수능에서도 자주 보이지만 토익에서 [let me know so that I can ~]은 거의 고정 문구입니다.',
        },
      ],
    },
  ],
  part7: [
    {
      id: 'm1-p7-single',
      part: 'part7',
      setType: '단일 지문',
      topic: '신규 도심 셔틀버스 노선 개통 기사',
      docs: [
        {
          label: '지문 1: Local News Article',
          docType: 'Article',
          title: 'Express Electric Shuttle Launches Between Downtown and Tech Park',
          headerMeta: ['By Claire Cho — Metro Business Daily | May 9'],
          paragraphs: [
            'Commuters traveling between the downtown transit hub and the Northside Technology Park will soon have a faster, greener alternative. Starting May 20, Metro Transit will operate an all-electric express shuttle running every 15 minutes during weekday peak hours (6:30 A.M. to 9:30 A.M. and 4:30 P.M. to 7:30 P.M.).',
            'Unlike existing local bus routes that make twelve stops along Highway 4, the new express line will travel nonstop between Central Station and the Tech Park West Gate, cutting average commute times from 42 minutes to just 18 minutes. Each shuttle is equipped with complimentary Wi-Fi, USB charging ports, and dedicated bicycle racks.',
            'Standard one-way fares are set at $3.50, though employees of companies registered in the Tech Park Commuter Alliance can ride free of charge by tapping their corporate ID badges. Metro Transit Director Samuel Ortiz noted that if ridership exceeds 1,500 daily passengers within the first three months, the agency will consider adding weekend service in the autumn.',
          ],
        },
      ],
      questions: [
        {
          id: 'm1-p7-s1',
          number: 147,
          category: '세부 정보 스캐닝',
          targetSeconds: 45,
          prompt: 'How does the new express shuttle differ from existing local bus routes?',
          evidenceSnippets: [
            'Unlike existing local bus routes that make twelve stops along Highway 4, the new express line will travel nonstop between Central Station and the Tech Park West Gate',
          ],
          paraphrases: [
            {
              passageText: 'travel nonstop between Central Station and the Tech Park West Gate',
              choiceText: 'It makes no intermediate stops along the route.',
              note: 'nonstop → makes no intermediate stops',
            },
          ],
          choices: [
            { key: 'A', text: 'It operates 24 hours a day on weekends.', explanation: '현재는 주중 출퇴근 시간대만 운행, 주말은 향후 검토.' },
            { key: 'B', text: 'It makes no intermediate stops along the route.', explanation: '정답! 기존 버스는 12개 정류장에 서지만 신규 셔틀은 무정차(nonstop) 운행.' },
            { key: 'C', text: 'It charges a lower fare than local buses.', explanation: '기존 버스와의 요금 비교는 언급 없음.', isTrap: true },
            { key: 'D', text: 'It prohibits passengers from bringing bicycles.', explanation: '전용 자전거 거치대(dedicated bicycle racks) 구비.' },
          ],
          answer: 'B',
          formulaTitle: '차이점 질문(differ from) → 본문 Unlike 구문 직행!',
          threeSecRule: '2문단 첫 단어 Unlike existing local bus routes 발견 → travel nonstop → no intermediate stops(B)!',
          csatTrapNote: 'Unlike / Compared to / In contrast to는 차이점 질문의 100% 직결 신호입니다.',
        },
        {
          id: 'm1-p7-s2',
          number: 148,
          category: '조건 패러프레이징',
          targetSeconds: 45,
          prompt: 'Who is eligible to ride the express shuttle at no cost?',
          evidenceSnippets: [
            'employees of companies registered in the Tech Park Commuter Alliance can ride free of charge by tapping their corporate ID badges.',
          ],
          paraphrases: [
            {
              passageText: 'free of charge',
              choiceText: 'at no cost',
              note: 'free of charge = complimentary = at no cost (토익 무료 3대 동의어)',
            },
          ],
          choices: [
            { key: 'A', text: 'All residents living near Central Station', explanation: '지역 주민 무료 언급 없음.' },
            { key: 'B', text: 'Staff working for participating Tech Park businesses', explanation: '정답! Tech Park Commuter Alliance에 등록된(participating) 기업 직원.' },
            { key: 'C', text: 'Passengers who purchase tickets online in advance', explanation: '사전 온라인 구매 할인 언급 없음.' },
            { key: 'D', text: 'Cyclists using the shuttle during off-peak hours', explanation: '자전거 이용객 무료 언급 없음.', isTrap: true },
          ],
          answer: 'B',
          formulaTitle: '무료 동의어: at no cost = free of charge = complimentary',
          threeSecRule: '3문단에서 free of charge 스캔 → employees of companies registered in ~ = Staff working for participating businesses(B).',
          csatTrapNote: 'registered in an alliance → participating businesses처럼 기관/회원 표현의 패러프레이징을 익혀두세요.',
        },
        {
          id: 'm1-p7-s3',
          number: 149,
          category: '세부 조건 추론',
          targetSeconds: 45,
          prompt: 'Under what condition might Metro Transit introduce weekend shuttle service?',
          evidenceSnippets: [
            'if ridership exceeds 1,500 daily passengers within the first three months, the agency will consider adding weekend service in the autumn.',
          ],
          paraphrases: [
            {
              passageText: 'ridership exceeds 1,500 daily passengers',
              choiceText: 'Daily passenger numbers surpass a specific target.',
              note: 'exceeds 1,500 → surpasses a specific target',
            },
          ],
          choices: [
            { key: 'A', text: 'If Highway 4 undergoes road repairs', explanation: '도로 보수 언급 없음.' },
            { key: 'B', text: 'If standard fares are raised to $5.00', explanation: '요금 인상 언급 없음.' },
            { key: 'C', text: 'If daily passenger numbers surpass a specific target', explanation: '정답! 일일 탑승객 1,500명 초과(exceeds → surpasses a specific target) 시 가을에 주말 운행 검토.' },
            { key: 'D', text: 'If local businesses donate additional electric buses', explanation: '버스 기부 언급 없음.', isTrap: true },
          ],
          answer: 'C',
          formulaTitle: '조건 질문(Under what condition) → 본문 if 절 스캔!',
          threeSecRule: '마지막 문장 if ridership exceeds 1,500 → surpass a specific target(C) 15초 컷.',
          csatTrapNote: '토익은 숫자(1,500)를 보기에 그대로 안 쓰고 "a specific target / a certain threshold"처럼 추상어로 바꾸는 경우가 많습니다.',
        },
      ],
    },
    {
      id: 'm1-p7-double',
      part: 'part7',
      setType: '이중 지문',
      topic: '오피스 프린터 수리 견적서 + 고객 회신 이메일 (연계 문제)',
      docs: [
        {
          label: '지문 1: Service Estimate',
          docType: 'Estimate',
          title: 'BrightPrint Technical Services — Estimate #BP-904',
          headerMeta: [
            'Prepared for: Oakridge Accounting',
            'Equipment: ProLaser X900 Multifunction Printer',
            'Issue Reported: Recurring paper jam & faded toner output',
          ],
          paragraphs: [
            '• Option 1 — Standard Repair (Roller Replacement + Drum Cleaning): $240 | Turnaround: 2 business days | Warranty: 90 days',
            '• Option 2 — Full Overhaul (All Option 1 items + New Fuser Unit + Firmware Calibration): $410 | Turnaround: 3 business days | Warranty: 1 year',
            '• Loaner Printer Rental (Optional): $35 per business day (waived for clients selecting Option 2)',
            'Note: Estimates are valid for 14 days from issue date (April 2). On-site technician visits are scheduled Monday through Friday.',
          ],
        },
        {
          label: '지문 2: E-mail',
          docType: 'E-mail',
          title: 'Approval for Estimate #BP-904',
          headerMeta: [
            'From: Rachel Kim, Office Manager <rkim@oakridgeacct.com>',
            'To: Service Desk <service@brightprint.com>',
            'Date: April 7',
            'Subject: Proceeding with ProLaser X900 Service',
          ],
          paragraphs: [
            'Dear BrightPrint Team,',
            'Thank you for inspecting our printer yesterday. Because April is our busiest tax-filing month, we cannot afford any unexpected breakdowns later in the year, and the extended one-year warranty is particularly appealing to our partners.',
            'Therefore, we would like to proceed with the comprehensive overhaul package. Since our team prints client tax returns continuously, please also drop off a loaner unit when your technician picks up our machine tomorrow morning, April 8.',
            'Please send the final invoice to our accounts payable address once the work is finished.',
            'Sincerely, Rachel Kim',
          ],
        },
      ],
      questions: [
        {
          id: 'm1-p7-d1',
          number: 176,
          category: '이중 지문 연계 (옵션 선택)',
          isCrossReference: true,
          targetSeconds: 50,
          prompt: 'How much will Oakridge Accounting pay for the printer service and loaner unit combined?',
          evidenceSnippets: [
            'Option 2 — Full Overhaul (All Option 1 items + New Fuser Unit + Firmware Calibration): $410 | Turnaround: 3 business days | Warranty: 1 year',
            'Loaner Printer Rental (Optional): $35 per business day (waived for clients selecting Option 2)',
            'we would like to proceed with the comprehensive overhaul package.',
          ],
          paraphrases: [
            {
              passageText: 'comprehensive overhaul package (= Option 2: $410) + Loaner waived',
              choiceText: '$410',
              note: 'Option 2 선택 시 대여 프린터 요금($35/일)이 면제(waived)되므로 추가 비용 없이 정확히 $410!',
            },
          ],
          choices: [
            { key: 'A', text: '$240', explanation: 'Option 1 가격.' },
            { key: 'B', text: '$345', explanation: 'Option 1($240) + 대여 3일($105) 계산 함정.' },
            { key: 'C', text: '$410', explanation: '정답! Option 2(Full Overhaul = $410) 선택 시 대여 프린터(Loaner) 비용 $35/일이 면제(waived)됩니다!' },
            { key: 'D', text: '$515', explanation: 'Option 2($410)에 면제되는 대여료 3일분($105)까지 더한 킬러 함정!', isTrap: true },
          ],
          answer: 'C',
          formulaTitle: '괄호 속 예외 조건 (waived / complimentary) = 100% 출제 포인트!',
          threeSecRule: '지문 2에서 comprehensive overhaul(= Option 2, $410) 선택 → 지문 1 괄호 "(waived for clients selecting Option 2)" 확인 → 대여료 $0 → 총 $410(C)!',
          csatTrapNote: '토익 표/견적서에서 괄호 안에 적힌 조건(waived, excluded, minimum)은 장식이 아니라 무조건 문제 정답의 열쇠입니다.',
        },
        {
          id: 'm1-p7-d2',
          number: 177,
          category: '이중 지문 연계 (일정 계산)',
          isCrossReference: true,
          targetSeconds: 50,
          prompt: 'When is Oakridge Accounting expected to have its repaired printer back?',
          evidenceSnippets: [
            'Option 2 — Full Overhaul',
            'Turnaround: 3 business days',
            'when your technician picks up our machine tomorrow morning, April 8.',
          ],
          paraphrases: [
            {
              passageText: 'April 8 pickup + 3 business days turnaround',
              choiceText: 'April 11',
              note: '지문 2 픽업일(April 8) + 지문 1 소요기간(3 business days) = April 11',
            },
          ],
          choices: [
            { key: 'A', text: 'April 9', explanation: '1일 후.' },
            { key: 'B', text: 'April 10', explanation: 'Option 1(2 business days) 기준 함정.', isTrap: true },
            { key: 'C', text: 'April 11', explanation: '정답! 4월 8일 픽업 + Option 2 소요기간 3영업일 = 4월 11일.' },
            { key: 'D', text: 'April 16', explanation: '견적서 유효기간(4월 2일 + 14일) 함정.' },
          ],
          answer: 'C',
          formulaTitle: '일정 연계 = 지문 2 시작일(April 8) + 지문 1 Turnaround(3 business days)',
          threeSecRule: '픽업일(April 8) + Option 2 Turnaround(3 business days) = April 11(C).',
          csatTrapNote: 'Turnaround(처리 소요 기간)는 토익 수리/인쇄/배송 지문의 핵심 필수 어휘입니다.',
        },
        {
          id: 'm1-p7-d3',
          number: 178,
          category: '세부 이유 파악',
          targetSeconds: 40,
          prompt: 'Why is April a particularly critical month for Oakridge Accounting?',
          evidenceSnippets: [
            'Because April is our busiest tax-filing month',
            'our team prints client tax returns continuously',
          ],
          paraphrases: [
            {
              passageText: 'busiest tax-filing month / prints client tax returns continuously',
              choiceText: 'The firm handles a high volume of client tax documents.',
              note: 'busiest tax-filing month → high volume of client tax documents',
            },
          ],
          choices: [
            { key: 'A', text: 'The firm is moving to a new office building.', explanation: '이전 언급 없음.' },
            { key: 'B', text: 'The firm handles a high volume of client tax documents.', explanation: '정답! 가장 바쁜 세금 신고 달(tax-filing month)로 고객 세금 신고서를 계속 인쇄해야 함.' },
            { key: 'C', text: 'Several technicians are on vacation.', explanation: '휴가 언급 없음.' },
            { key: 'D', text: 'The printer warranty expires at the end of April.', explanation: '견적서 유효기간과 혼동 유도.', isTrap: true },
          ],
          answer: 'B',
          formulaTitle: '이유 질문 → Because 절 + 회사명(Oakridge Accounting) 힌트',
          threeSecRule: '지문 2 첫 문단 "Because April is our busiest tax-filing month" → B 즉시 정답.',
          csatTrapNote: '회사명(Oakridge Accounting)만 봐도 회계 법인임을 눈치채면 독해 속도가 확 빨라집니다.',
        },
        {
          id: 'm1-p7-d4',
          number: 179,
          category: '세부 사실 확인',
          targetSeconds: 40,
          prompt: 'What is NOT included in Option 2?',
          evidenceSnippets: [
            'Option 1 — Standard Repair (Roller Replacement + Drum Cleaning)',
            'Option 2 — Full Overhaul (All Option 1 items + New Fuser Unit + Firmware Calibration)',
          ],
          paraphrases: [
            {
              passageText: 'All Option 1 items + New Fuser Unit + Firmware Calibration',
              choiceText: 'Replacement of the toner cartridge (언급 없음)',
              note: '문제 증상에 faded toner output이 언급되었지만 Option 2 구성 항목에 토너 카트리지 교체는 없음!',
            },
          ],
          choices: [
            { key: 'A', text: 'Cleaning of the printer drum', explanation: 'All Option 1 items에 Drum Cleaning 포함.' },
            { key: 'B', text: 'Installation of a new fuser unit', explanation: 'Option 2에 New Fuser Unit 명시.' },
            { key: 'C', text: 'Firmware calibration', explanation: 'Option 2에 Firmware Calibration 명시.' },
            { key: 'D', text: 'A complimentary box of toner cartridges', explanation: '정답! 토너 카트리지 무료 제공은 Option 2 항목에 없습니다.' },
          ],
          answer: 'D',
          formulaTitle: 'NOT 문제에서 "All Option 1 items" 문구 놓치지 않기!',
          threeSecRule: 'Option 2 = Option 1(Roller + Drum) + Fuser + Firmware. 토너 카트리지 박스(D)는 없음!',
          csatTrapNote: '헤더의 "faded toner output"을 보고 토너가 포함될 거라고 추측하면 함정에 빠집니다. 오직 Option 2 목록만 체크하세요.',
        },
      ],
    },
  ],
};

export const MOCK_TEST_SETS: MockTestConfig[] = [
  MOCK_TEST_SET,
  MOCK_TEST_SET_2,
  MOCK_TEST_SET_3,
  MOCK_TEST_SET_4,
  MOCK_TEST_SET_5,
  MOCK_TEST_SET_6,
  MOCK_TEST_SET_7,
  MOCK_TEST_SET_8,
  MOCK_TEST_SET_9,
  MOCK_TEST_SET_10,
  MOCK_TEST_SET_11,
  MOCK_TEST_SET_12,
];
