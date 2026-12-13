// Vercel은 요청 본문을 4.5MB에서 끊습니다. 나머지 입력값을 남기고 파일은 4MB까지 받습니다.
export const MAX_PROPOSAL_BYTES = 4_000_000;
export const MAX_PROPOSAL_MB = 4;
export const MAX_PROPOSAL_MESSAGE = 4_000;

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

export function proposalMessage(value) {
  return String(value ?? '').replace(/\r\n/g, '\n').trim().slice(0, MAX_PROPOSAL_MESSAGE);
}

export function seoulYear(date = new Date()) {
  const year = new Intl.DateTimeFormat('en-US', {
    timeZone: 'Asia/Seoul',
    year: 'numeric',
  }).format(date);
  return Number(year);
}

export function formatProposalReceipt(year, seq) {
  return `WR-P-${year}-${String(seq).padStart(4, '0')}`;
}

export function buildProposalMail({
  receipt,
  receivedAt,
  organization,
  name,
  email,
  phone,
  typeLabels,
  proposal,
  attachmentName,
}) {
  const content = [proposal || '없음'];
  if (attachmentName) content.push('', `첨부: ${attachmentName}`);

  return {
    subject: '[WR 파트너십] 새로운 협업 제안이 접수되었습니다.',
    text: [
      '월드라이츠 홈페이지를 통해 새로운 협업 제안이 접수되었습니다.',
      '',
      '접수 정보',
      '',
      `-접수번호: ${receipt}`,
      `-접수일: ${receivedAt}`,
      `-기업·기관·단체명: ${organization}`,
      `-담당자: ${name}`,
      `-이메일: ${email}`,
      `-연락처: ${phone || '없음'}`,
      `-협업 유형: ${typeLabels}`,
      '-협업 제안 내용',
      ...content,
      '',
      '본 메일은 월드라이츠 홈페이지에서 자동으로 발송되었습니다.',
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

function proposalExtension(filename) {
  const base = String(filename ?? '').split(/[/\\]/).pop() ?? '';
  const dot = base.lastIndexOf('.');
  if (dot <= 0) return '';
  return base.slice(dot + 1).toLowerCase();
}
