import { isKnownRegion } from '@/lib/kr-regions.mjs';
import { PREFERRED_PERIODS, normalizePreferredDates } from '@/lib/program-closed-slots.mjs';
import {
  DEFAULT_QUOTE_RULES,
  lessonTier,
  quoteAddons,
  transportFee,
  venueBookingFee,
  venueInputCap,
} from '@/lib/program-quote-rules.mjs';

export const TOTAL_STEPS = 5;

export const MATRYOSHKA_PROGRAM = '마트료시카의 세계로 떠나는 여행';

export const LESSON_OPTIONS = [
  { value: '120', label: '120분 수업' },
  { value: '180', label: '180분 수업' },
];

export const PROGRAM_OPTIONS = [
  {
    value: MATRYOSHKA_PROGRAM,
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
  '공간 대관 예정 (자체 예약)',
  '공간 섭외/대관 요청 (월드라이츠 예약)',
  '장소 관련 상담 희망',
];

export const EMPTY_APPLICATION = {
  program: '',
  lesson: '',
  groupType: '',
  headcount: '',
  ageGroups: [],
  region: '',
  venue: '',
  preferredDate: [],
  addons: [],
  organization: '',
  name: '',
  phone: '',
  email: '',
  note: '',
  privacy: false,
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const STEP_KEYS = {
  1: ['program', 'lesson', 'groupType'],
  2: ['headcount', 'ageGroups', 'region', 'venue', 'preferredDate'],
  3: [],
  4: ['organization', 'name', 'phone', 'email', 'note', 'privacy'],
};

function cleanText(value, max) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, max);
}

export function lessonLabel(value) {
  return LESSON_OPTIONS.find((item) => item.value === value)?.label ?? '';
}

export function programLabel(value, lesson) {
  const found = PROGRAM_OPTIONS.find((item) => item.value === value);
  if (!found) return '';
  const base = found.detail ? `${found.value} · ${found.detail}` : found.value;
  const length = value === MATRYOSHKA_PROGRAM ? lessonLabel(lesson) : '';
  return length ? `${base} · ${length}` : base;
}

export const VENUE_BOOKING = '공간 섭외/대관 요청 (월드라이츠 예약)';

const krwFormatter = new Intl.NumberFormat('ko-KR');

export function formatKrw(amount) {
  return `${krwFormatter.format(amount)}원`;
}

export function addonPriceLabel(addon) {
  const money = formatKrw(addon.amount);
  return addon.unit === 'hour' ? `시간당 ${money}` : `+${money}`;
}

export function formatIssuedDate(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월 ${date.getDate()}일`;
}

export function quoteFileStamp(date) {
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${date.getFullYear()}${month}${day}`;
}

export function quoteAttachmentName(issuedOn) {
  const match = /^(\d{4})년 (\d{1,2})월 (\d{1,2})일$/.exec(String(issuedOn ?? ''));
  if (!match) return '월드라이츠_견적서.pdf';
  const month = match[2].padStart(2, '0');
  const day = match[3].padStart(2, '0');
  return `월드라이츠_견적서_${match[1]}${month}${day}.pdf`;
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

export function buildApplicationRecord(value, { issuedOn, receivedAt, rules }) {
  const quote = buildQuote(value, rules);
  const organization = value.organization || '미입력';
  const program = programLabel(value.program, value.lesson) || value.program;
  const preferred = formatPreferredDates(value.preferredDate);
  const ages = value.ageGroups.join(', ');
  const selectedAddons = quoteAddons(rules).filter((addon) => value.addons?.includes(addon.id));
  const addonText = selectedAddons.length > 0
    ? selectedAddons.map((addon) => addon.label).join(', ')
    : '없음';
  const note = value.note || '없음';
  const quoteLines = quote.lines.map((line) => {
    const amount = line.amount === null ? '별도 안내' : formatKrw(line.amount);
    const detail = line.note ? `${line.detail} · ${line.note}` : line.detail;
    return `${line.title} · ${detail} · ${amount}`;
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
    ['추가 옵션', addonText],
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
  };
}

function lessonBasis(headcount, unitPrice) {
  return `${headcount}명 × ${formatKrw(unitPrice)}`;
}

export function buildQuote(form, rules = DEFAULT_QUOTE_RULES) {
  const headcount = /^\d+$/.test(String(form.headcount ?? '')) ? Number(form.headcount) : null;
  const lines = [];

  if (form.program === MATRYOSHKA_PROGRAM && headcount !== null) {
    const length = lessonLabel(form.lesson);
    const title = length ? `${MATRYOSHKA_PROGRAM} · ${length}` : MATRYOSHKA_PROGRAM;
    const tier = lessonTier(rules, form.lesson, headcount);
    if (tier.status === 'priced') {
      lines.push({
        id: 'program',
        title,
        detail: lessonBasis(headcount, tier.unitPrice),
        note: tier.note,
        amount: tier.amount,
      });
    }
  } else if (form.program) {
    lines.push({
      id: 'program',
      title: '프로그램',
      detail: '아직 결정하지 않았어요. 프로그램이 정해지면 금액이 반영됩니다.',
      amount: null,
    });
  }

  const travel = transportFee(rules, form.region);
  if (travel) {
    lines.push({
      id: 'transport',
      title: '교통비',
      detail: travel.label,
      amount: travel.amount,
    });
  }

  if (form.venue === VENUE_BOOKING) {
    const booking = venueBookingFee(rules, headcount);
    if (booking.status === 'priced') {
      lines.push({
        id: 'venue',
        title: '외부 공간 대관',
        detail: lessonBasis(headcount, booking.unitPrice),
        note: booking.note,
        amount: booking.amount,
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

  const selected = new Set(Array.isArray(form.addons) ? form.addons : []);
  for (const addon of quoteAddons(rules)) {
    if (!selected.has(addon.id)) continue;
    lines.push({
      id: `addon-${addon.id}`,
      title: addon.label,
      detail: addon.unit === 'hour'
        ? `1시간 × ${formatKrw(addon.amount)}`
        : '1회',
      amount: addon.amount,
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

export function formatPreferredDates(dates) {
  const list = Array.isArray(dates) ? dates : dates ? [dates] : [];
  if (list.length === 0) return '미정';
  return list
    .map((item) => {
      const iso = typeof item === 'string' ? item : item?.date;
      const periods = typeof item === 'string' ? [] : item?.periods;
      const labels = PREFERRED_PERIODS.filter((period) => periods?.includes(period.id)).map(
        (period) => period.label
      );
      const day = formatPreferredDate(iso);
      return labels.length > 0 ? `${day} ${labels.join('·')}` : day;
    })
    .join(', ');
}

export function venueHeadcountError(value, rules) {
  if (value?.venue !== VENUE_BOOKING) return '';
  const cap = venueInputCap(rules);
  if (cap == null || !Number.isInteger(value.headcount) || value.headcount <= cap) return '';
  return `참여 인원은 ${cap}명까지 입력할 수 있습니다.`;
}

export function validateApplication(input, rules = null) {
  const source = input && typeof input === 'object' ? input : {};
  const errors = {};

  const program = cleanText(source.program, 80);
  if (!PROGRAM_OPTIONS.some((item) => item.value === program)) {
    errors.program = '프로그램을 선택해 주세요.';
  }

  let lesson = '';
  if (program === MATRYOSHKA_PROGRAM) {
    lesson = cleanText(source.lesson, 8);
    if (!LESSON_OPTIONS.some((item) => item.value === lesson)) {
      errors.lesson = '수업 시간을 선택해 주세요.';
    }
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

  const venueForCap = cleanText(source.venue, 80);
  if (!errors.headcount && rules && venueForCap === VENUE_BOOKING) {
    const capMessage = venueHeadcountError({ venue: venueForCap, headcount }, rules);
    if (capMessage) errors.headcount = capMessage;
  }

  const ageInput = Array.isArray(source.ageGroups) ? source.ageGroups : [];
  const ageGroups = AGE_OPTIONS.filter((item) => ageInput.includes(item));
  if (ageGroups.length === 0) {
    errors.ageGroups = '참여자 연령대를 한 가지 이상 선택해 주세요.';
  }

  const region = cleanText(source.region, 80);
  if (!region) {
    errors.region = '희망 진행 지역을 선택해 주세요.';
  } else if (!isKnownRegion(region)) {
    errors.region = '목록에서 지역을 선택해 주세요.';
  }

  const venue = cleanText(source.venue, 80);
  if (!VENUE_OPTIONS.includes(venue)) {
    errors.venue = '프로그램 진행 장소를 선택해 주세요.';
  }

  const preferred = normalizePreferredDates(source.preferredDate);
  const preferredDate = preferred.ok ? preferred.dates : [];
  if (!preferred.ok) errors.preferredDate = preferred.error;

  const addonInput = Array.isArray(source.addons) ? source.addons : [];
  const addons = quoteAddons(rules).map((addon) => addon.id).filter((id) => addonInput.includes(id));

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
      lesson,
      groupType,
      headcount,
      ageGroups,
      region,
      venue,
      preferredDate,
      addons,
      organization,
      name,
      phone,
      email,
      note,
    },
  };
}

export function validateStep(step, input, rules = null) {
  const { errors } = validateApplication(input, rules);
  const stepErrors = {};
  for (const key of STEP_KEYS[step] ?? []) {
    if (errors[key]) stepErrors[key] = errors[key];
  }
  return stepErrors;
}

export function firstStepWithErrors(errors) {
  for (const step of [1, 2, 3, 4]) {
    if ((STEP_KEYS[step] ?? []).some((key) => errors[key])) return step;
  }
  return 4;
}
