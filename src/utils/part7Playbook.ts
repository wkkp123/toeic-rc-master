export interface Part7Playbook {
  badge: string;
  steps: [string, string, string];
  goldenRule: string;
}

/**
 * Generates a zero-spoiler, 990-level action playbook (행동강령) for any Part 7 question
 * based on its category, prompt pattern, cross-reference flag, and passage set type.
 */
export function getPart7Playbook(params: {
  category: string;
  prompt: string;
  setType: '단일 지문' | '이중 지문' | '삼중 지문';
  isCrossReference?: boolean;
}): Part7Playbook {
  const { category, prompt, setType, isCrossReference } = params;
  const cat = category.toLowerCase();
  const pr = prompt.toLowerCase();

  // 1. NOT / Exception questions
  if (/\bnot\b/.test(pr) || cat.includes('not') || cat.includes('예외')) {
    return {
      badge: 'NOT·예외 소거 행동강령',
      steps: [
        '지문의 나열 구간(불릿 목록·조건 조항·혜택 목록)으로 즉시 이동하세요.',
        '지문에 명시된 사실 3개에 ✓ 표시로 소거하면 남은 1개가 100% 정답입니다.',
        'All / Includes 같은 포함 문구와 부정어(except / exclude)를 끝까지 확인하세요.',
      ],
      goldenRule: '기억으로 찍지 말고 지문과 일치하는 3개를 눈으로 지우세요!',
    };
  }

  // 2. Calculation / Cost / Quantity / Date math
  if (
    cat.includes('계산') ||
    cat.includes('금액') ||
    cat.includes('비용') ||
    cat.includes('수량') ||
    pr.includes('how much') ||
    pr.includes('total cost') ||
    pr.includes('how many') ||
    pr.includes('how long')
  ) {
    return {
      badge: '수치·금액 계산 행동강령',
      steps: [
        '표·요금표의 기준 단가와 예외 조건(할인·면제·무료 배송 기준선)을 먼저 잡으세요.',
        '기존 수치가 아니라 이메일·메모에서 변경/추가된 최종 수량·날짜를 대입하세요.',
        '할인 전 금액·배송비 누락 금액·단위 함정(쌍 vs 개인)은 대표 오답 보기입니다.',
      ],
      goldenRule: '중간 계산값은 100% 함정 보기에 있습니다. 마지막 조건까지 합산하세요!',
    };
  }

  // 3. Triple / Double Cross-Reference questions
  if (isCrossReference || cat.includes('연계') || setType === '삼중 지문') {
    const label = setType === '삼중 지문' ? '삼중 지문 연계 행동강령' : '이중 지문 연계 행동강령';
    return {
      badge: label,
      steps: [
        '질문의 연결고리(이름·주문번호·상품명·날짜)를 각 지문에서 교차 매칭하세요.',
        '지문 1개만 보고 찍기 금지! 기준(표·공지)과 실제 상황(이메일·후기)을 반드시 결합하세요.',
        '마지막 지문의 변경·예외 단서(However / Updated / waived / 대신)가 정답을 결정합니다.',
      ],
      goldenRule: '연계 문제는 반드시 서로 다른 지문 2곳 이상의 근거가 합쳐져야 정답입니다!',
    };
  }

  // 4. Purpose / Main Topic questions
  if (
    cat.includes('목적') ||
    cat.includes('주제') ||
    pr.includes('purpose') ||
    pr.includes('mainly about') ||
    pr.includes('why is') ||
    pr.includes('why did')
  ) {
    return {
      badge: '목적·이유 파악 행동강령',
      steps: [
        '제목(Title/Subject)과 첫 문단 1~2문장(I am writing to ~ / announced that ~)으로 직행하세요.',
        '중간 문단에만 잠깐 나오는 세부 예시·부수 정보는 함정 보기이므로 소거하세요.',
        '보기의 핵심 동사(inform / request / confirm / resolve / promote)와 지문 의도를 대조하세요.',
      ],
      goldenRule: '토익 비즈니스 문서의 목적은 95% 제목 + 첫 2문장에 있습니다!',
    };
  }

  // 5. Writer's intention / Vocabulary in context
  if (
    cat.includes('의도') ||
    cat.includes('동의어') ||
    cat.includes('어휘') ||
    pr.includes('closest in meaning') ||
    pr.includes('most likely mean') ||
    pr.includes('what does')
  ) {
    return {
      badge: '문맥 의도·동의어 행동강령',
      steps: [
        '지문 전체를 읽지 말고 인용된 문장의 바로 앞·뒤 1문장만 정밀하게 읽으세요.',
        '단어의 사전 1번 뜻(직역) 함정을 피하고, 비즈니스 문맥의 실제 의도(수락·거절·요청)로 바꾸세요.',
        '선택지를 빈칸에 직접 대입했을 때 앞뒤 흐름이 가장 자연스러운 보기를 고르세요.',
      ],
      goldenRule: '직역 금지! 앞뒤 1문장의 대화/업무 흐름이 정답을 알려줍니다.',
    };
  }

  // 6. Inference / Implied questions
  if (
    cat.includes('추론') ||
    pr.includes('infer') ||
    pr.includes('imply') ||
    pr.includes('suggested') ||
    pr.includes('indicated') ||
    pr.includes('likely')
  ) {
    return {
      badge: '990 패러프레이징 추론 행동강령',
      steps: [
        '질문의 주어(인물·회사·제품)가 등장하는 문단으로 스캐닝해 근거 2줄을 확보하세요.',
        '지문에 없는 상식 추측(뇌피셜)은 100% 오답! 지문 사실을 한 단계만 바꿔 쓴 보기를 찾으세요.',
        '지문 단어를 그대로 복붙한 보기보다, 동의어·수동/능동으로 치환된 패러프레이징이 정답입니다.',
      ],
      goldenRule: '토익의 추론 = 상상이 아니라 "지문 팩트 100%의 패러프레이징"입니다!',
    };
  }

  // 7. Default: Specific Detail Scanning
  return {
    badge: '세부 정보 스캐닝 행동강령',
    steps: [
      '질문의 핵심 키워드 2개(고유명사·날짜·조건어)만 머리에 넣고 지문을 위에서 아래로 스캐닝하세요.',
      '키워드가 포착된 문장과 바로 다음 문장까지만 정확히 읽고 팩트(Who/When/What)를 잡으세요.',
      '단어가 똑같이 보인다고 성급히 찍지 말고, 뜻이 정확히 일치하는 패러프레이징 보기를 고르세요.',
    ],
    goldenRule: '지문 처음부터 끝까지 다 읽지 마세요! 질문 키워드 → 근거 2줄 직행이 990 속도입니다.',
  };
}
