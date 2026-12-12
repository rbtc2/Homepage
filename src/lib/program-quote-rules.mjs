import { regionSidos } from './kr-regions.mjs';

export const LESSON_PRICE_IDS = ['120', '180'];

export const LESSON_PRICE_OPTIONS = [
  { id: '120', label: '120분 수업' },
  { id: '180', label: '180분 수업' },
];

const LESSON_LABELS = Object.fromEntries(
  LESSON_PRICE_OPTIONS.map((lesson) => [lesson.id, lesson.label])
);

const MAX_PRICE = 10_000_000;
const MAX_HEADCOUNT = 9999;
const MAX_TIERS = 8;
const MAX_AREAS = 20;
const MAX_NOTE = 80;
const MAX_DESCRIPTION = 200;

export const ADDON_OPTIONS = [
  {
    id: 'press',
    label: '보도자료 작성 및 배포',
    unit: 'flat',
    amount: 70000,
    description: '프로그램 내용을 보도자료로 작성하고 배포하는 비용입니다. 선택하면 견적에 한 번 더해집니다.',
  },
  {
    id: 'photo',
    label: '전문 사진 촬영',
    unit: 'hour',
    amount: 100000,
    description: '전문 촬영으로 프로그램 현장을 기록하는 비용입니다. 선택하면 1시간 기준으로 견적에 더해집니다.',
  },
];

export const DEFAULT_QUOTE_RULES = {
  lessons: {
    120: {
      tiers: [{ min: 1, max: null, unitPrice: 35000 }],
    },
    180: {
      tiers: [{ min: 1, max: null, unitPrice: 35000 }],
    },
  },
  transport: {
    areas: [{ sido: '서울특별시', amount: 10000 }],
    fallbackAmount: 20000,
  },
  venueBooking: {
    tiers: [
      { max: 10, unitPrice: 150000, note: '' },
      { max: 20, unitPrice: 250000, note: '' },
      { max: 30, unitPrice: 350000, note: '' },
    ],
    beyond: { mode: 'block', unitPrice: null, note: '' },
  },
  addons: ADDON_OPTIONS.map((addon) => ({ ...addon })),
};

function fail(error) {
  return { ok: false, error };
}

function readPrice(value, label) {
  const text = String(value ?? '').trim();
  if (!/^\d+$/.test(text)) return fail(`${label}을 숫자로 입력해 주세요.`);
  const amount = Number(text);
  if (amount > MAX_PRICE) return fail(`${label}은 ${MAX_PRICE.toLocaleString('ko-KR')}원 이하로 입력해 주세요.`);
  return { ok: true, value: amount };
}

function readHeadcount(value, label, { allowEmpty = false } = {}) {
  if (allowEmpty && (value === null || value === undefined || String(value).trim() === '')) {
    return { ok: true, value: null };
  }
  const text = String(value ?? '').trim();
  if (!/^\d+$/.test(text)) return fail(`${label}을 숫자로 입력해 주세요.`);
  const count = Number(text);
  if (count < 1 || count > MAX_HEADCOUNT) {
    return fail(`${label}은 1명부터 ${MAX_HEADCOUNT}명까지입니다.`);
  }
  return { ok: true, value: count };
}

function readNote(value) {
  return String(value ?? '')
    .replace(/[\u0000-\u001F\u007F]/g, '')
    .trim()
    .slice(0, MAX_NOTE);
}

function readDescription(value, label) {
  const text = String(value ?? '').replace(/[\u0000-\u001F\u007F]/g, '').trim();
  if (text.length > MAX_DESCRIPTION) {
    return fail(`${label} 설명은 ${MAX_DESCRIPTION}자 이하로 입력해 주세요.`);
  }
  return { ok: true, value: text };
}

function prepareAddons(addons) {
  const source = Array.isArray(addons) ? addons : [];
  const prepared = [];
  for (const fallback of ADDON_OPTIONS) {
    const saved = source.find((entry) => entry && entry.id === fallback.id);
    const item = saved ?? fallback;
    const price = readPrice(item.amount ?? fallback.amount, `${fallback.label} 금액`);
    if (!price.ok) return price;
    const description = readDescription(
      saved && Object.prototype.hasOwnProperty.call(saved, 'description')
        ? saved.description
        : fallback.description,
      fallback.label
    );
    if (!description.ok) return description;
    prepared.push({
      id: fallback.id,
      label: fallback.label,
      unit: fallback.unit,
      amount: price.value,
      description: description.value,
    });
  }
  return { ok: true, value: prepared };
}

export function quoteAddons(rules) {
  const source = Array.isArray(rules?.addons) ? rules.addons : [];
  return ADDON_OPTIONS.map((fallback) => {
    const saved = source.find((entry) => entry && entry.id === fallback.id);
    const amount = Number.isInteger(saved?.amount) ? saved.amount : fallback.amount;
    const description = saved && typeof saved.description === 'string'
      ? saved.description
      : fallback.description;
    return {
      id: fallback.id,
      label: fallback.label,
      unit: fallback.unit,
      amount,
      description,
    };
  });
}

function rangesOverlap(left, right) {
  const leftMax = left.max ?? Number.POSITIVE_INFINITY;
  const rightMax = right.max ?? Number.POSITIVE_INFINITY;
  return left.min <= rightMax && right.min <= leftMax;
}

function prepareLessonTiers(lessonId, tiers) {
  const label = LESSON_LABELS[lessonId];
  if (!Array.isArray(tiers) || tiers.length === 0) {
    return fail(`${label}의 인원 구간을 한 칸 이상 두세요.`);
  }
  if (tiers.length > MAX_TIERS) return fail(`${label}의 인원 구간은 ${MAX_TIERS}칸까지입니다.`);

  const prepared = [];
  for (const tier of tiers) {
    const source = tier && typeof tier === 'object' ? tier : {};
    const min = readHeadcount(source.min, `${label} 시작 인원`);
    if (!min.ok) return min;
    const max = readHeadcount(source.max, `${label} 끝 인원`, { allowEmpty: true });
    if (!max.ok) return max;
    if (max.value !== null && max.value < min.value) {
      return fail(`${label}의 끝 인원은 시작 인원보다 작을 수 없습니다.`);
    }
    const price = readPrice(source.unitPrice, `${label} 단가`);
    if (!price.ok) return price;
    const note = readNote(source.note);
    if (source.noteOn === true && !note) return fail(`${label} 안내 문구를 입력해 주세요.`);
    prepared.push({ min: min.value, max: max.value, unitPrice: price.value, note });
  }

  const ordered = prepared.toSorted((left, right) => left.min - right.min || (left.max ?? Infinity) - (right.max ?? Infinity));
  for (let index = 1; index < ordered.length; index += 1) {
    if (rangesOverlap(ordered[index - 1], ordered[index])) {
      return fail(`${label}의 인원 구간이 겹칩니다.`);
    }
  }
  return { ok: true, value: ordered };
}

function prepareTransport(transport) {
  const source = transport && typeof transport === 'object' ? transport : {};
  const areas = Array.isArray(source.areas) ? source.areas : null;
  if (!areas) return fail('교통비 지역을 확인해 주세요.');
  if (areas.length > MAX_AREAS) return fail(`교통비 지역은 ${MAX_AREAS}곳까지입니다.`);

  const known = new Set(regionSidos());
  const seen = new Set();
  const prepared = [];
  for (const area of areas) {
    const row = area && typeof area === 'object' ? area : {};
    const sido = String(row.sido ?? '').trim();
    if (!sido) return fail('교통비 지역을 선택해 주세요.');
    if (!known.has(sido)) return fail('교통비 지역을 목록에서 선택해 주세요.');
    if (seen.has(sido)) return fail('교통비 지역이 중복되었습니다.');
    seen.add(sido);
    const amount = readPrice(row.amount, `${sido} 교통비`);
    if (!amount.ok) return amount;
    prepared.push({ sido, amount: amount.value });
  }

  const fallback = readPrice(source.fallbackAmount, '이외 지역 교통비');
  if (!fallback.ok) return fallback;
  return {
    ok: true,
    value: {
      areas: prepared.toSorted((left, right) => left.sido.localeCompare(right.sido, 'ko')),
      fallbackAmount: fallback.value,
    },
  };
}

function prepareVenueTiers(tiers) {
  if (!Array.isArray(tiers) || tiers.length === 0) {
    return fail('장소 대관 구간을 한 칸 이상 두세요.');
  }
  if (tiers.length > MAX_TIERS) return fail(`장소 대관 구간은 ${MAX_TIERS}칸까지입니다.`);

  const prepared = [];
  for (const tier of tiers) {
    const source = tier && typeof tier === 'object' ? tier : {};
    const max = readHeadcount(source.max, '장소 대관 인원');
    if (!max.ok) return max;
    const price = readPrice(source.unitPrice ?? source.amount, `${max.value}명까지 단가`);
    if (!price.ok) return price;
    const note = readNote(source.note);
    if (source.noteOn === true && !note) return fail(`${max.value}명까지 안내 문구를 입력해 주세요.`);
    prepared.push({ max: max.value, unitPrice: price.value, note });
  }

  const ordered = prepared.toSorted((left, right) => left.max - right.max);
  for (let index = 1; index < ordered.length; index += 1) {
    if (ordered[index].max <= ordered[index - 1].max) {
      return fail('장소 대관 인원은 구간마다 달라야 합니다.');
    }
  }
  return { ok: true, value: ordered };
}

function prepareVenueBeyond(beyond) {
  const source = beyond && typeof beyond === 'object' ? beyond : { mode: 'block' };
  if (source.mode !== 'rate') {
    return { ok: true, value: { mode: 'block', unitPrice: null, note: '' } };
  }
  const price = readPrice(source.unitPrice ?? source.amount, '넘는 인원의 단가');
  if (!price.ok) return price;
  const note = readNote(source.note);
  if (source.noteOn === true && !note) return fail('넘는 인원의 안내 문구를 입력해 주세요.');
  return { ok: true, value: { mode: 'rate', unitPrice: price.value, note } };
}

function prepareVenueBooking(venueBooking) {
  const source = venueBooking && typeof venueBooking === 'object' ? venueBooking : {};
  const tiers = prepareVenueTiers(source.tiers);
  if (!tiers.ok) return tiers;
  const beyond = prepareVenueBeyond(source.beyond);
  if (!beyond.ok) return beyond;
  return { ok: true, value: { tiers: tiers.value, beyond: beyond.value } };
}

export function prepareQuoteRules(input) {
  const source = input && typeof input === 'object' ? input : {};
  const lessons = source.lessons && typeof source.lessons === 'object' ? source.lessons : {};
  const preparedLessons = {};
  for (const lessonId of LESSON_PRICE_IDS) {
    const lesson = lessons[lessonId] && typeof lessons[lessonId] === 'object' ? lessons[lessonId] : {};
    const tiers = prepareLessonTiers(lessonId, lesson.tiers);
    if (!tiers.ok) return tiers;
    preparedLessons[lessonId] = { tiers: tiers.value };
  }

  const transport = prepareTransport(source.transport);
  if (!transport.ok) return transport;
  const venueBooking = prepareVenueBooking(source.venueBooking);
  if (!venueBooking.ok) return venueBooking;
  const addons = prepareAddons(source.addons);
  if (!addons.ok) return addons;

  return {
    ok: true,
    rules: {
      lessons: preparedLessons,
      transport: transport.value,
      venueBooking: venueBooking.value,
      addons: addons.value,
    },
  };
}

export function quoteRulesDraft(rules) {
  const lessonDraft = (lessonId) => rules.lessons[lessonId].tiers.map((tier) => ({
    min: String(tier.min),
    max: tier.max === null ? '' : String(tier.max),
    unitPrice: tier.unitPrice == null ? '' : String(tier.unitPrice),
    noteOn: Boolean(tier.note),
    note: tier.note ?? '',
  }));

  return {
    lessons: {
      120: lessonDraft('120'),
      180: lessonDraft('180'),
    },
    transport: {
      areas: rules.transport.areas.map((area) => ({
        sido: area.sido,
        amount: String(area.amount),
      })),
      fallbackAmount: String(rules.transport.fallbackAmount),
    },
    venueBooking: {
      tiers: rules.venueBooking.tiers.map((tier) => {
        const unitPrice = tier.unitPrice ?? tier.amount;
        return {
          max: tier.max == null ? '' : String(tier.max),
          unitPrice: unitPrice == null ? '' : String(unitPrice),
          noteOn: Boolean(tier.note),
          note: tier.note ?? '',
        };
      }),
      beyond: {
        mode: rules.venueBooking.beyond?.mode === 'rate' ? 'rate' : 'block',
        unitPrice: rules.venueBooking.beyond?.unitPrice == null
          ? ''
          : String(rules.venueBooking.beyond.unitPrice),
        noteOn: Boolean(rules.venueBooking.beyond?.note),
        note: rules.venueBooking.beyond?.note ?? '',
      },
    },
    addons: quoteAddons(rules).map((addon) => ({
      id: addon.id,
      amount: String(addon.amount),
      description: addon.description,
    })),
  };
}

export function quoteRulesFromDraft(draft) {
  const source = draft && typeof draft === 'object' ? draft : {};
  const lessons = {};
  for (const lessonId of LESSON_PRICE_IDS) {
    const tiers = Array.isArray(source.lessons?.[lessonId]) ? source.lessons[lessonId] : [];
    lessons[lessonId] = {
      tiers: tiers.map((tier) => ({
        min: tier?.min,
        max: tier?.max,
        unitPrice: tier?.unitPrice,
        note: tier?.noteOn ? tier?.note : '',
        noteOn: Boolean(tier?.noteOn),
      })),
    };
  }

  return prepareQuoteRules({
    lessons,
    transport: {
      areas: source.transport?.areas,
      fallbackAmount: source.transport?.fallbackAmount,
    },
    venueBooking: {
      tiers: Array.isArray(source.venueBooking?.tiers)
        ? source.venueBooking.tiers.map((tier) => ({
          max: tier?.max,
          unitPrice: tier?.unitPrice,
          note: tier?.noteOn ? tier?.note : '',
          noteOn: Boolean(tier?.noteOn),
        }))
        : source.venueBooking?.tiers,
      beyond: {
        mode: source.venueBooking?.beyond?.mode === 'rate' ? 'rate' : 'block',
        unitPrice: source.venueBooking?.beyond?.unitPrice,
        note: source.venueBooking?.beyond?.noteOn ? source.venueBooking?.beyond?.note : '',
        noteOn: Boolean(source.venueBooking?.beyond?.noteOn),
      },
    },
    addons: Array.isArray(source.addons)
      ? source.addons.map((addon) => ({
        id: addon?.id,
        amount: addon?.amount,
        description: addon?.description,
      }))
      : undefined,
  });
}

export function lessonTier(rules, lessonId, headcount) {
  const lesson = rules?.lessons?.[lessonId];
  if (!lesson || !Number.isInteger(headcount) || headcount < 1) return { status: 'missing' };
  const tier = lesson.tiers.find((item) => headcount >= item.min && (item.max === null || headcount <= item.max));
  if (!tier) return { status: 'missing' };
  return {
    status: 'priced',
    min: tier.min,
    max: tier.max,
    unitPrice: tier.unitPrice,
    amount: tier.unitPrice * headcount,
    note: tier.note || '',
  };
}

export function transportFee(rules, region) {
  const name = String(region ?? '').trim();
  if (!name) return null;
  const sido = name.split(' ')[0];
  const area = rules.transport.areas.find((item) => item.sido === sido);
  if (area) return { label: area.sido, amount: area.amount };
  return { label: '이외 지역', amount: rules.transport.fallbackAmount };
}

function pricedVenue(unitPrice, headcount, note) {
  return {
    status: 'priced',
    unitPrice,
    amount: unitPrice * headcount,
    note: note || '',
  };
}

export function venueBookingFee(rules, headcount) {
  if (!Number.isInteger(headcount) || headcount < 1) return { status: 'need-headcount' };
  const tiers = rules?.venueBooking?.tiers ?? [];
  const tier = tiers.find((item) => headcount <= item.max);
  if (tier) return pricedVenue(tier.unitPrice, headcount, tier.note);
  const beyond = rules?.venueBooking?.beyond;
  if (beyond?.mode === 'rate' && Number.isInteger(beyond.unitPrice)) {
    return pricedVenue(beyond.unitPrice, headcount, beyond.note);
  }
  const cap = tiers.reduce((top, item) => Math.max(top, item.max), 0);
  return { status: 'blocked', max: cap };
}

export function venueInputCap(rules) {
  if (rules?.venueBooking?.beyond?.mode !== 'block') return null;
  const tiers = rules.venueBooking.tiers ?? [];
  if (tiers.length === 0) return null;
  return tiers.reduce((top, item) => Math.max(top, item.max), 0);
}
