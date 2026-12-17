/** 파트너십 프로그램. 상세 페이지가 생기면 paths에 공개 주소를 추가합니다. */
export const PROGRAMS = [
  {
    id: 'matryoshka',
    short: '마트료시카',
    title: '마트료시카의 세계로 떠나는 여행',
    status: 'open',
    paths: ['/partnerships/programs/matryoshka', '/en/partnerships/programs/matryoshka'],
  },
  {
    id: 'tortilla',
    short: '또띠야',
    title: '함께 만드는 또띠야',
    status: 'soon',
    paths: [],
  },
  {
    id: 'madugum',
    short: '초원',
    title: '초원에서 온 이야기',
    status: 'soon',
    paths: [],
  },
  {
    id: 'water-puppet',
    short: '수중 인형극',
    title: '물 위에 펼쳐지는 이야기',
    status: 'soon',
    paths: [],
  },
  {
    id: 'watermelon',
    short: '수박장',
    title: '중국 하남성 수박장 이야기',
    status: 'soon',
    paths: [],
  },
  {
    id: 'felt-fox',
    short: '여우 인형',
    title: '몽골 여우 펠트 인형',
    status: 'soon',
    paths: [],
  },
];

const PROGRAM_BY_ID = new Map(PROGRAMS.map((program) => [program.id, program]));

export function programById(id) {
  return PROGRAM_BY_ID.get(id) ?? null;
}
