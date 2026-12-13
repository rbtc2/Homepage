export const PROPOSAL_TYPES = [
  { id: 'esg', ko: '기업 사회공헌·ESG', en: 'Corporate social contribution · ESG' },
  { id: 'project', ko: '공동사업·프로젝트', en: 'Joint project' },
  { id: 'education', ko: '교육·캠페인', en: 'Education · campaign' },
  { id: 'content', ko: '콘텐츠·홍보 협업', en: 'Content · communications' },
  { id: 'support', ko: '후원·자원 지원', en: 'Sponsorship · in-kind support' },
  { id: 'network', ko: '업무협약·네트워크', en: 'Agreement · network' },
  { id: 'other', ko: '기타 협업 제안', en: 'Another proposal' },
  { id: 'undecided', ko: '아직 정해지지 않았어요', en: 'Not decided yet' },
];

const TYPE_IDS = new Set(PROPOSAL_TYPES.map((type) => type.id));
const MAX_PROPOSAL_MESSAGE = 4_000;

export function isProposalEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export function proposalMessage(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').trim().slice(0, MAX_PROPOSAL_MESSAGE);
}

export function buildProposalMail({
  receivedAt,
  organization,
  name,
  email,
  phone,
  typeLabels,
  proposal,
}) {
  const subject = `[협업 제안] ${organization} · ${name}`.slice(0, 120);
  return {
    subject,
    text: [
      '홈페이지에서 협업 제안이 전달되었습니다.',
      '',
      `전달 시각: ${receivedAt}`,
      `기업·기관·단체명: ${organization}`,
      `담당자: ${name}`,
      `이메일: ${email}`,
      `연락처: ${phone || '없음'}`,
      `협업 유형: ${typeLabels}`,
      '',
      '협업 제안 내용',
      proposal || '없음',
    ].join('\n'),
  };
}

export function normalizeProposalTypes(values) {
  const ids = [];
  for (const value of values) {
    const id = String(value);
    if (!TYPE_IDS.has(id) || ids.includes(id)) continue;
    ids.push(id);
  }
  if (ids.includes('undecided')) return ['undecided'];
  return ids;
}
