export const TOTAL_STEPS = 4;

export const PROGRAM_OPTIONS = [
  {
    value: '나만의 마트료시카',
    detail: '러시아 · 아트 및 공예',
  },
  {
    value: '아직 결정하지 않았어요.',
    detail: '',
  },
];

export const GROUP_OPTIONS = [
  '기업 및 단체',
  '학교·학원·태권도장 등 교육기관',
  '공공기관 및 지역사회',
  '소규모 모임 및 커뮤니티',
  '기타',
];

export const AGE_OPTIONS = [
  '유아 (미취학 아동)',
  '초등학생',
  '중·고등학생',
  '성인',
  '어르신',
];

export const VENUE_OPTIONS = [
  '자체 공간 보유 (사무실, 강의실 등)',
  '외부 공간 대관 예정 (자체 예약 예정)',
  '외부 공간 대관 요청 (월드라이츠 예약)',
  '장소 관련 상담 희망',
];

export const EMPTY_APPLICATION = {
  program: '',
  groupType: '',
  headcount: '',
  ageGroups: [],
  region: '',
  venue: '',
  preferredDate: '',
  organization: '',
  name: '',
  phone: '',
  email: '',
  note: '',
  privacy: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const STEP_KEYS = {
  1: ['program', 'groupType'],
  2: ['headcount', 'ageGroups', 'region', 'venue', 'preferredDate'],
  3: ['organization', 'name', 'phone', 'email', 'note', 'privacy'],
};

function cleanText(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

export function programLabel(value) {
  const found = PROGRAM_OPTIONS.find((item) => item.value === value);
  if (!found) return '';
  return found.detail ? `${found.value} · ${found.detail}` : found.value;
}

export const MATRYOSHKA_UNIT_PRICE = 35000;

const VENUE_BOOKING = '외부 공간 대관 요청 (월드라이츠 예약)';

const VENUE_TIERS = [
  { max: 10, amount: 150000, label: '10명까지' },
  { max: 20, amount: 250000, label: '20명까지' },
  { max: 30, amount: 350000, label: '30명까지' },
];

const krwFormatter = new Intl.NumberFormat('ko-KR');

export function formatKrw(amount) {
  return `${krwFormatter.format(amount)}원`;
}

export function formatIssuedDate(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

export function quoteFileStamp(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}${month}${day}`;
}

function seoulParts(date, options) {
  return new Intl.DateTimeFormat('en-US', { timeZone: 'Asia/Seoul', ...options }).formatToParts(date);
}

function partValue(parts, type) {
  return parts.find((part) => part.type === type)?.value ?? '';
}

export function formatSeoulStamp(date = new Date()) {
  const parts = seoulParts(date, {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    second: '2-digit',
    hourCycle: 'h23',
  });
  return `${partValue(parts, 'year')}-${partValue(parts, 'month')}-${partValue(parts, 'day')} ${partValue(parts, 'hour')}:${partValue(parts, 'minute')}:${partValue(parts, 'second')}`;
}

export function resolveIssuedOn(input) {
  const text = cleanText(input, 40);
  if (/^\d{4}년 \d{1,2}월 \d{1,2}일$/.test(text)) return text;
  const parts = seoulParts(new Date(), { year: 'numeric', month: 'numeric', day: 'numeric' });
  return `${partValue(parts, 'year')}년 ${partValue(parts, 'month')}월 ${partValue(parts, 'day')}일`;
}

export const APPLICATION_SHEET_HEADERS = [
  '접수시각',
  '견적일',
  '기관·단체·모임명',
  '담당자',
  '연락처',
  '이메일',
  '프로그램',
  '모임',
  '인원',
  '연령대',
  '지역',
  '장소',
  '희망 진행일',
  '견적 내역',
  '합계',
  '추가 요청사항',
];

export function buildApplicationRecord(value, { issuedOn, receivedAt }) {
  const quote = buildQuote(value);
  const organization = value.organization || '미입력';
  const program = programLabel(value.program) || value.program;
  const preferred = formatPreferredDate(value.preferredDate || '');
  const ages = value.ageGroups.join(', ');
  const note = value.note || '없음';
  const quoteLines = quote.lines.map((line) => {
    const amount = line.amount === null ? '별도 안내' : formatKrw(line.amount);
    return `${line.title} · ${line.detail} · ${amount}`;
  });
  const totalLabel = quote.partial ? '현재 합계' : '합계';
  const totalText = `${totalLabel} ${formatKrw(quote.total)}`;
  const fields = [
    ['접수시각', receivedAt],
    ['견적일', issuedOn],
    ['기관·단체·모임명', organization],
    ['담당자', value.name],
    ['연락처', value.phone],
    ['이메일', value.email],
    ['프로그램', program],
    ['모임', value.groupType],
    ['예상 참여 인원', `${value.headcount}명`],
    ['참여자 연령대', ages],
    ['희망 진행 지역', value.region],
    ['진행 장소', value.venue],
    ['희망 진행일', preferred],
    ['추가 요청사항', note],
  ];

  return {
    subject: `[프로그램 신청] ${organization} · ${value.name}`.slice(0, 120),
    text: [
      '파트너십 프로그램 신청이 접수되었습니다.',
      '',
      ...fields.map(([label, content]) => `${label}: ${content}`),
      '',
      '견적',
      ...quoteLines,
      totalText,
    ].join('\n'),
    headers: APPLICATION_SHEET_HEADERS,
    row: [
      receivedAt,
      issuedOn,
      organization,
      value.name,
      value.phone,
      value.email,
      program,
      value.groupType,
      value.headcount,
      ages,
      value.region,
      value.venue,
      preferred,
      quoteLines.join('\n'),
      totalText,
      note,
    ],
  };
}

export function buildQuote(form) {
  const headcount = /^\d+$/.test(String(form.headcount ?? '')) ? Number(form.headcount) : null;
  const lines = [];

  if (form.program === '나만의 마트료시카' && headcount !== null) {
    lines.push({
      id: 'program',
      title: '나만의 마트료시카',
      detail: `${formatKrw(MATRYOSHKA_UNIT_PRICE)} × ${headcount}명`,
      amount: MATRYOSHKA_UNIT_PRICE * headcount,
    });
  } else if (form.program) {
    lines.push({
      id: 'program',
      title: '프로그램',
      detail: '아직 결정하지 않았어요. 프로그램이 정해지면 금액이 반영됩니다.',
      amount: null,
    });
  }

  if (form.venue === VENUE_BOOKING) {
    const tier = headcount !== null && headcount >= 1
      ? VENUE_TIERS.find((item) => headcount <= item.max)
      : undefined;
    if (tier) {
      lines.push({
        id: 'venue',
        title: '외부 공간 대관',
        detail: tier.label,
        amount: tier.amount,
      });
    } else if (headcount !== null && headcount > 30) {
      lines.push({
        id: 'venue',
        title: '외부 공간 대관',
        detail: '30명을 넘으면 대관 비용은 별도로 안내됩니다.',
        amount: null,
      });
    } else {
      lines.push({
        id: 'venue',
        title: '외부 공간 대관',
        detail: '참여 인원을 입력하면 대관 비용이 계산됩니다.',
        amount: null,
      });
    }
  } else if (form.venue) {
    lines.push({
      id: 'venue',
      title: '장소',
      detail: `${form.venue} · 추가 비용 없음`,
      amount: 0,
    });
  }

  const total = lines.reduce((sum, line) => sum + (line.amount ?? 0), 0);
  const partial = lines.some((line) => line.amount === null);

  return { lines, total, partial };
}

export function formatPreferredDate(iso) {
  if (!iso) return '미정';
  const [year, month, day] = iso.split('-');
  if (!year || !month || !day) return '미정';
  return `${year}년 ${Number(month)}월 ${Number(day)}일`;
}

export function validateApplication(input) {
  const source = input && typeof input === 'object' ? input : {};
  const errors = {};

  const program = cleanText(source.program, 80);
  if (!PROGRAM_OPTIONS.some((item) => item.value === program)) {
    errors.program = '프로그램을 선택해 주세요.';
  }

  const groupType = cleanText(source.groupType, 80);
  if (!GROUP_OPTIONS.includes(groupType)) {
    errors.groupType = '모임을 선택해 주세요.';
  }

  const headcountRaw = cleanText(source.headcount, 4);
  let headcount = null;
  if (!/^\d+$/.test(headcountRaw)) {
    errors.headcount = '참여 인원을 숫자로 입력해 주세요.';
  } else {
    headcount = Number(headcountRaw);
    if (headcount > 9999) {
      errors.headcount = '참여 인원은 9999명 이하로 입력해 주세요.';
    }
  }

  const ageInput = Array.isArray(source.ageGroups) ? source.ageGroups : [];
  const ageGroups = AGE_OPTIONS.filter((item) => ageInput.includes(item));
  if (ageGroups.length === 0) {
    errors.ageGroups = '참여자 연령대를 한 가지 이상 선택해 주세요.';
  }

  const region = cleanText(source.region, 80);
  if (!region) {
    errors.region = '희망 진행 지역을 입력해 주세요.';
  }

  const venue = cleanText(source.venue, 80);
  if (!VENUE_OPTIONS.includes(venue)) {
    errors.venue = '프로그램 진행 장소를 선택해 주세요.';
  }

  const preferredDateRaw = cleanText(source.preferredDate, 10);
  let preferredDate = null;
  if (preferredDateRaw) {
    const parsed = new Date(`${preferredDateRaw}T00:00:00`);
    if (!DATE_RE.test(preferredDateRaw) || Number.isNaN(parsed.getTime())) {
      errors.preferredDate = '희망 진행일을 다시 선택해 주세요.';
    } else {
      preferredDate = preferredDateRaw;
    }
  }

  const organization = cleanText(source.organization, 80);
  const name = cleanText(source.name, 40);
  if (!name) errors.name = '신청자 성함을 입력해 주세요.';

  const phone = cleanText(source.phone, 20);
  const phoneDigits = phone.replace(/\D/g, '');
  if (!/^0\d{8,10}$/.test(phoneDigits)) {
    errors.phone = '연락처를 정확히 입력해 주세요.';
  }

  const email = cleanText(source.email, 120);
  if (!EMAIL_RE.test(email)) {
    errors.email = '이메일 주소를 정확히 입력해 주세요.';
  }

  const note = cleanText(source.note, 1000);
  if (source.privacy !== true) {
    errors.privacy = '개인정보 수집 및 이용에 동의해 주세요.';
  }

  return {
    errors,
    value: {
      program,
      groupType,
      headcount,
      ageGroups,
      region,
      venue,
      preferredDate,
      organization,
      name,
      phone,
      email,
      note,
    },
  };
}

export function validateStep(step, input) {
  const { errors } = validateApplication(input);
  const stepErrors = {};
  for (const key of STEP_KEYS[step] ?? []) {
    if (errors[key]) stepErrors[key] = errors[key];
  }
  return stepErrors;
}

export function firstStepWithErrors(errors) {
  for (const step of [1, 2, 3]) {
    if ((STEP_KEYS[step] ?? []).some((key) => errors[key])) return step;
  }
  return 3;
}
