import regionData from '../data/kr-sigungu.json' with { type: 'json' };

/** 한 번에 보여 줄 후보 수. 가장 많은 경기도(55곳)가 한 목록에 들어가게 둔다. */
export const REGION_RESULT_LIMIT = 60;

const EXTRA_ALIASES = {
  충청북도: ['충북'],
  충청남도: ['충남'],
  경상북도: ['경북'],
  경상남도: ['경남'],
  전북특별자치도: ['전라북', '전라북도'],
  전남광주통합특별시: ['전라남', '전라남도', '광주광역시', '광주시'],
};

function compact(value) {
  return String(value ?? '').replace(/\s+/g, '');
}

function derivedAliases(sido) {
  const aliases = [];
  const add = (value) => {
    if (value && value !== sido) aliases.push(value);
  };

  if (sido.endsWith('통합특별시')) {
    add(sido.slice(0, -'통합특별시'.length));
  } else if (sido.endsWith('특별자치시')) {
    const base = sido.slice(0, -'특별자치시'.length);
    add(base);
    add(`${base}시`);
  } else if (sido.endsWith('특별자치도')) {
    const base = sido.slice(0, -'특별자치도'.length);
    add(base);
    add(`${base}도`);
  } else if (sido.endsWith('특별시')) {
    const base = sido.slice(0, -'특별시'.length);
    add(base);
    add(`${base}시`);
  } else if (sido.endsWith('광역시')) {
    const base = sido.slice(0, -'광역시'.length);
    add(base);
    add(`${base}시`);
  } else if (sido.endsWith('도')) {
    add(sido.slice(0, -1));
  }

  return aliases;
}

function aliasesFor(head) {
  return [...derivedAliases(head), ...(EXTRA_ALIASES[head] ?? [])];
}

function searchKeys(name) {
  const parts = name.split(' ').filter(Boolean);
  const keys = new Set([compact(name)]);
  if (parts.length === 0) return [];
  if (parts.length === 1) {
    for (const alias of aliasesFor(parts[0])) keys.add(compact(alias));
    return [...keys];
  }

  const head = parts[0];
  const rest = parts.slice(1);
  const tail = compact(rest.join(''));
  const last = compact(rest[rest.length - 1]);
  const heads = [head, ...aliasesFor(head)];
  keys.add(tail);
  if (last !== tail) keys.add(last);

  for (const alias of heads) {
    const prefix = compact(alias);
    keys.add(prefix + tail);
    if (last !== tail) keys.add(prefix + last);
  }

  if (rest.length > 1 && rest[0].endsWith('시')) {
    const shortened = compact(`${rest[0].slice(0, -1)}${rest.slice(1).join('')}`);
    keys.add(shortened);
    for (const alias of heads) keys.add(compact(alias) + shortened);
  }

  return [...keys];
}

const ENTRIES = regionData.regions.map((region) => ({
  code: region.code,
  name: region.name,
  keys: searchKeys(region.name),
}));

const BY_NAME = new Map(ENTRIES.map((entry) => [entry.name, entry]));

function rankKey(key, needle) {
  if (key === needle) return 3;
  if (key.startsWith(needle)) return 2;
  if (key.includes(needle)) return 1;
  return 0;
}

export function isKnownRegion(name) {
  return BY_NAME.has(String(name ?? '').trim());
}

export function regionSidos() {
  const sidos = [];
  const seen = new Set();
  for (const entry of ENTRIES) {
    const sido = entry.name.split(' ')[0];
    if (!sido || seen.has(sido)) continue;
    seen.add(sido);
    sidos.push(sido);
  }
  return sidos;
}

export function matchRegions(query) {
  const needle = compact(query);
  if (!needle) return [];

  const found = [];
  for (const entry of ENTRIES) {
    let rank = 0;
    for (const key of entry.keys) {
      const next = rankKey(key, needle);
      if (next > rank) rank = next;
    }
    if (rank > 0) found.push({ code: entry.code, name: entry.name, rank });
  }

  found.sort((a, b) => b.rank - a.rank || a.name.localeCompare(b.name, 'ko'));
  return found;
}

export function searchRegions(query) {
  const matches = matchRegions(query);
  return {
    regions: matches.slice(0, REGION_RESULT_LIMIT),
    total: matches.length,
  };
}

export function resolveRegionQuery(query) {
  const trimmed = String(query ?? '').trim().replace(/\s+/g, ' ');
  if (BY_NAME.has(trimmed)) return trimmed;
  const matches = matchRegions(trimmed);
  if (matches.length === 1) return matches[0].name;
  return '';
}
