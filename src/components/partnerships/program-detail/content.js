export function detailCopy(locale) {
  return locale === 'en' ? EN : KO;
}

const KO = {
  pageTitle: '나만의 마트료시카',
  kicker: 'Russia · Art & Craft',
  introTitle: '수업 소개',
  intro: '작은 인형에 담아보는 러시아의 문화와 나만의 이야기.',
  apply: '프로그램 신청',
  durationTitle: '소요 시간',
  durations: [
    { id: '120', label: '120분' },
    { id: '180', label: '180분' },
  ],
  includesTitle: '수업 구성',
  activities: [
    { id: 'sand', label: '사포질', detail: '나무를 사포질해서 문지릅니다.' },
    { id: 'paint', label: '칠하기', detail: '색을 골라 인형에 칠합니다.' },
    { id: 'pattern', label: '러시아 전통 문양 그리기', detail: '러시아 전통 문양을 인형에 그립니다.' },
    {
      id: 'varnish',
      label: '니스칠하기',
      detail: '마른 뒤에 니스를 칠해 마무리합니다.',
      only: '180',
      note: '180분만',
    },
  ],
  instructorTitle: '강사',
  instructorName: '강사 이름',
  instructorBody: '강사 소개가 들어올 자리입니다.',
  photoLabel: '강사 사진',
  quoteTitle: '한마디',
  quote: '강사 한마디가 들어올 자리입니다.',
  leaflet: '수업 소개 리플렛',
  leafletMeta: 'PDF',
  plan: '수업 운영 계획서',
  planMeta: 'HWP',
  filePending: '파일 연결 전',
};

const EN = {
  pageTitle: 'A matryoshka of your own',
  kicker: 'Russia · Art & Craft',
  introTitle: 'The session',
  intro: 'Russian culture, and a story of your own, held in a small doll.',
  apply: 'Apply',
  durationTitle: 'Length',
  durations: [
    { id: '120', label: '120 min' },
    { id: '180', label: '180 min' },
  ],
  includesTitle: 'In the session',
  activities: [
    { id: 'sand', label: 'Sanding', detail: 'Sand the wood and rub it smooth.' },
    { id: 'paint', label: 'Painting', detail: 'Choose colors and paint the doll.' },
    { id: 'pattern', label: 'Russian folk patterns', detail: 'Draw traditional Russian patterns on the doll.' },
    {
      id: 'varnish',
      label: 'Varnish',
      detail: 'When it is dry, finish it with varnish.',
      only: '180',
      note: '180 min only',
    },
  ],
  instructorTitle: 'Instructor',
  instructorName: 'Instructor name',
  instructorBody: 'The instructor introduction will go here.',
  photoLabel: 'Portrait',
  quoteTitle: 'A note',
  quote: 'A short note from the instructor will go here.',
  leaflet: 'Session leaflet',
  leafletMeta: 'PDF',
  plan: 'Session plan',
  planMeta: 'HWP',
  filePending: 'File not linked yet',
};
