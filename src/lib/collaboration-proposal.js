export const MAX_PROPOSAL_BYTES = 3_500_000;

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

const FILE_TYPES = {
  pdf: 'application/pdf',
  doc: 'application/msword',
  docx: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  ppt: 'application/vnd.ms-powerpoint',
  pptx: 'application/vnd.openxmlformats-officedocument.presentationml.presentation',
};

const TYPE_IDS = new Set(PROPOSAL_TYPES.map((type) => type.id));

export function proposalContentType(filename) {
  return FILE_TYPES[proposalExtension(filename)] ?? '';
}

export function safeProposalFilename(filename) {
  const base = String(filename ?? '').split(/[/\\]/).pop() || 'attachment';
  const cleaned = base
    .replace(/[^\w.\-() \uAC00-\uD7A3]/g, '_')
    .replace(/_+/g, '_')
    .slice(0, 120);
  return cleaned || 'attachment';
}

export function isProposalEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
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

function proposalExtension(filename) {
  const base = String(filename ?? '').split(/[/\\]/).pop() ?? '';
  const dot = base.lastIndexOf('.');
  if (dot <= 0) return '';
  return base.slice(dot + 1).toLowerCase();
}
