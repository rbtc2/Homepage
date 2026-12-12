export function detailPath(locale, option) {
  const base =
    locale === 'en'
      ? '/en/partnerships/programs/matryoshka'
      : '/partnerships/programs/matryoshka';
  return option ? `${base}/${option}` : base;
}

const KO = {
  pageTitle: '나만의 마트료시카',
  kicker: 'Russia · Art & Craft',
  draft: '뼈대',
  draftNote: '문장, 사진, 파일은 들어올 자리입니다.',
  listLabel: '뼈대 목록',
  switchLabel: '뼈대 고르기',
  options: [
    {
      id: 'a',
      name: '안 A',
      hint: '이어 읽기',
      summary: '수업 소개부터 강사, 시간표, 자료, 신청까지 위에서 아래로 이어집니다.',
    },
    {
      id: 'b',
      name: '안 B',
      hint: '옆에 두기',
      summary: '사진, 소요 시간, 신청, 자료를 오른쪽에 고정하고 본문은 왼쪽에서 읽습니다.',
    },
    {
      id: 'c',
      name: '안 C',
      hint: '시간부터',
      summary: '120분과 180분을 먼저 고르면 아래 시간표가 그 시간에 맞춰 바뀝니다.',
    },
  ],
  introTitle: '수업 소개',
  intro:
    '작은 인형에 담아보는 러시아의 문화와 나만의 이야기. 이 문단은 수업 소개가 들어올 자리입니다. 누구를 위한 시간인지, 무엇을 만들어 가는지가 여기에 놓입니다.',
  apply: '프로그램 신청',
  instructorTitle: '강사 소개',
  instructorName: '강사 이름',
  instructorBody:
    '강사 소개가 들어올 자리입니다. 어떤 문화를 다루는지, 참여자와 어떻게 시간을 꾸리는지를 적습니다.',
  photoLabel: '강사 프로필 사진',
  quoteTitle: '강사 한마디',
  quote: '강사 한마디가 들어올 자리입니다.',
  durationTitle: '소요 시간',
  durations: [
    { id: '120', label: '120분' },
    { id: '180', label: '180분' },
  ],
  timetableTitle: '수업 타임테이블',
  timetableNote: '시간표 자리입니다. 고른 시간에 따라 줄이 바뀝니다.',
  timetable: {
    120: [
      ['0분', '만남', '인사와 오늘의 이야기'],
      ['15분', '보기', '마트료시카가 품은 문화'],
      ['40분', '만들기', '나만의 인형 채색'],
      ['105분', '나누기', '작품을 보여주고 마무리'],
    ],
    180: [
      ['0분', '만남', '인사와 오늘의 이야기'],
      ['20분', '보기', '마트료시카가 품은 문화'],
      ['50분', '밑그림', '형태를 잡고 밑색을 올리기'],
      ['100분', '만들기', '채색과 장식'],
      ['165분', '나누기', '작품을 보여주고 마무리'],
    ],
  },
  filesTitle: '자료 받기',
  leaflet: '수업 소개 리플렛',
  leafletMeta: 'PDF',
  plan: '수업 운영 계획서',
  planMeta: 'HWP',
  filePending: '파일 연결 전',
  applyTitle: '프로그램 신청',
  applyBody: '참여 인원과 희망 조건을 남기면 담당자가 일정과 장소를 함께 잡습니다.',
};

const EN = {
  pageTitle: 'A matryoshka of your own',
  kicker: 'Russia · Art & Craft',
  draft: 'Draft',
  draftNote: 'Sentences, the portrait, and the files are placeholders.',
  listLabel: 'Draft list',
  switchLabel: 'Choose a draft',
  options: [
    {
      id: 'a',
      name: 'A',
      hint: 'Read straight down',
      summary: 'Introduction, instructor, timetable, files, and the application follow in one column.',
    },
    {
      id: 'b',
      name: 'B',
      hint: 'Keep actions beside',
      summary: 'Portrait, duration, application, and files stay in a side column while the story scrolls.',
    },
    {
      id: 'c',
      name: 'C',
      hint: 'Choose the length first',
      summary: 'Pick 120 or 180 minutes first. The timetable below follows that choice.',
    },
  ],
  introTitle: 'About the session',
  intro:
    'Russian culture, and a story of your own, held in a small doll. This paragraph is where the session introduction will go: who it is for, and what participants make.',
  apply: 'Apply for this program',
  instructorTitle: 'Instructor',
  instructorName: 'Instructor name',
  instructorBody:
    'This is where the instructor introduction will go: the culture they teach, and how they shape the session with the group.',
  photoLabel: 'Instructor portrait',
  quoteTitle: 'A word from the instructor',
  quote: 'A short note from the instructor will go here.',
  durationTitle: 'Length',
  durations: [
    { id: '120', label: '120 min' },
    { id: '180', label: '180 min' },
  ],
  timetableTitle: 'Session timetable',
  timetableNote: 'Placeholder rows. They change with the length you choose.',
  timetable: {
    120: [
      ['0 min', 'Welcome', 'Hello, and what today is about'],
      ['15 min', 'Look', 'The culture held in a matryoshka'],
      ['40 min', 'Make', 'Paint a doll of your own'],
      ['105 min', 'Share', 'Show the work and close'],
    ],
    180: [
      ['0 min', 'Welcome', 'Hello, and what today is about'],
      ['20 min', 'Look', 'The culture held in a matryoshka'],
      ['50 min', 'Sketch', 'Shape the form and lay a base color'],
      ['100 min', 'Make', 'Paint and decorate'],
      ['165 min', 'Share', 'Show the work and close'],
    ],
  },
  filesTitle: 'Downloads',
  leaflet: 'Session leaflet',
  leafletMeta: 'PDF',
  plan: 'Session plan',
  planMeta: 'HWP',
  filePending: 'File not linked yet',
  applyTitle: 'Apply for this program',
  applyBody: 'Leave the group size and what you hope for. A coordinator confirms the date and place with you.',
};

export function detailCopy(locale) {
  return locale === 'en' ? EN : KO;
}
