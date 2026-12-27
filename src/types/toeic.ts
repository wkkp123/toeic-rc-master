export type PartType = 'part5' | 'part6' | 'part7';

export type ChoiceKey = 'A' | 'B' | 'C' | 'D';

export interface ChoiceItem {
  key: ChoiceKey;
  text: string;
  explanation: string;
  isTrap?: boolean;
}

export interface ParaphrasePair {
  passageText: string;
  choiceText: string;
  note: string;
}

export interface Part5Question {
  id: string;
  part: 'part5';
  category: string; // e.g., '품사 자리 3초 컷', '전치사 vs 접속사', '비즈니스 콜로케이션'
  difficulty: '기본' | '중급' | '990 킬러';
  targetSeconds: number;
  sentence: string; // uses _______ for blank
  cluePhrases: string[]; // exact substrings in sentence to highlight as 3-sec clues
  choices: ChoiceItem[];
  answer: ChoiceKey;
  formulaTitle: string;
  threeSecRule: string;
  csatTrapNote: string; // Why CSAT Grade 2 students get tripped up here
  translation: string;
}

export interface Part6QuestionItem {
  id: string;
  blankNumber: number; // 131, 132, ...
  category: string;
  isSentenceInsertion?: boolean;
  targetSeconds: number;
  cluePhrases: string[]; // exact substrings in passage to highlight
  choices: ChoiceItem[];
  answer: ChoiceKey;
  formulaTitle: string;
  threeSecRule: string;
  csatTrapNote: string;
}

export interface Part6Passage {
  id: string;
  part: 'part6';
  docType: string; // e.g., 'E-mail', 'Memo', 'Notice'
  title: string;
  headerMeta?: string[];
  body: string; // contains [131], [132], [133], [134]
  translation: string;
  questions: Part6QuestionItem[];
}

export interface Part7Doc {
  label: string; // e.g., '지문 1: E-mail', '지문 2: Invoice'
  docType: string;
  title: string;
  headerMeta?: string[];
  paragraphs: string[];
  translation?: string;
}

export interface Part7QuestionItem {
  id: string;
  number: number;
  category: string; // e.g., '세부 정보 스캐닝', '패러프레이징 추론', '이중 지문 연계'
  isCrossReference?: boolean;
  targetSeconds: number;
  prompt: string;
  evidenceSnippets: string[]; // exact substrings in passage paragraphs to highlight
  paraphrases: ParaphrasePair[];
  choices: ChoiceItem[];
  answer: ChoiceKey;
  formulaTitle: string;
  threeSecRule: string;
  csatTrapNote: string;
}

export interface Part7PassageSet {
  id: string;
  part: 'part7';
  setType: '단일 지문' | '이중 지문' | '삼중 지문';
  topic: string;
  docs: Part7Doc[];
  questions: Part7QuestionItem[];
}

export interface VocabItem {
  id: string;
  word: string;
  pos: string; // 명사, 동사, 형용사, 부사, 숙어
  meaning: string;
  collocation: string;
  part: 'Part 5' | 'Part 6' | 'Part 7' | '내 단어';
  csatTip?: string;
  isCustom?: boolean;
}

export interface FormulaCard {
  id: string;
  part: PartType;
  tag: string;
  title: string;
  speedTip: string;
  pattern: string;
  example: string;
  csatWarning: string;
}

export interface MasteryProgress {
  solved: Record<string, { selected: ChoiceKey; correct: boolean; seconds: number }>;
}
