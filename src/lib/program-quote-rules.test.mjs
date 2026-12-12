import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_QUOTE_RULES,
  lessonTier,
  prepareQuoteRules,
  quoteRulesFromDraft,
  transportFee,
  venueBookingFee,
} from './program-quote-rules.mjs';

test('default lesson price stays 35000 for every headcount', () => {
  const small = lessonTier(DEFAULT_QUOTE_RULES, '120', 8);
  const large = lessonTier(DEFAULT_QUOTE_RULES, '180', 40);
  assert.equal(small.amount, 35000 * 8);
  assert.equal(large.amount, 35000 * 40);
});

test('120 and 180 use different headcount bands', () => {
  const prepared = prepareQuoteRules({
    ...DEFAULT_QUOTE_RULES,
    lessons: {
      120: {
        tiers: [
          { min: 10, max: 20, unitPrice: 40000 },
          { min: 21, max: 30, unitPrice: 30000 },
        ],
      },
      180: {
        tiers: [
          { min: 10, max: 20, unitPrice: 50000 },
          { min: 21, max: 30, unitPrice: 45000 },
        ],
      },
    },
  });
  assert.equal(prepared.ok, true);
  assert.equal(lessonTier(prepared.rules, '120', 12).amount, 40000 * 12);
  assert.equal(lessonTier(prepared.rules, '180', 12).amount, 50000 * 12);
  assert.equal(lessonTier(prepared.rules, '120', 25).unitPrice, 30000);
  assert.equal(lessonTier(prepared.rules, '120', 9).status, 'manual');
  assert.equal(lessonTier(prepared.rules, '180', 31).status, 'manual');
});

test('overlapping lesson bands are rejected', () => {
  const prepared = prepareQuoteRules({
    ...DEFAULT_QUOTE_RULES,
    lessons: {
      120: {
        tiers: [
          { min: 10, max: 20, unitPrice: 40000 },
          { min: 20, max: 30, unitPrice: 30000 },
        ],
      },
      180: DEFAULT_QUOTE_RULES.lessons['180'],
    },
  });
  assert.equal(prepared.ok, false);
  assert.match(prepared.error, /겹칩/);
});

test('seoul transport differs from every other region', () => {
  assert.deepEqual(transportFee(DEFAULT_QUOTE_RULES, '서울특별시 송파구'), {
    label: '서울특별시',
    amount: 10000,
  });
  assert.deepEqual(transportFee(DEFAULT_QUOTE_RULES, '부산광역시 중구'), {
    label: '이외 지역',
    amount: 20000,
  });
  assert.equal(transportFee(DEFAULT_QUOTE_RULES, ''), null);
});

test('venue booking keeps the headcount ceilings', () => {
  assert.equal(venueBookingFee(DEFAULT_QUOTE_RULES, 12).amount, 250000);
  assert.equal(venueBookingFee(DEFAULT_QUOTE_RULES, 31).status, 'manual');
});

test('draft round trip keeps a manual band', () => {
  const prepared = quoteRulesFromDraft({
    lessons: {
      120: [{ min: '1', max: '9', unitPrice: '35000', manual: false }, { min: '10', max: '', unitPrice: '', manual: true }],
      180: [{ min: '1', max: '', unitPrice: '40000', manual: false }],
    },
    transport: {
      areas: [{ sido: '경기도', amount: '15000' }],
      fallbackAmount: '20000',
    },
    venueBooking: {
      tiers: [{ max: '15', amount: '200000' }],
    },
  });
  assert.equal(prepared.ok, true);
  assert.equal(lessonTier(prepared.rules, '120', 4).amount, 35000 * 4);
  assert.equal(lessonTier(prepared.rules, '120', 10).status, 'manual');
  assert.equal(lessonTier(prepared.rules, '180', 3).unitPrice, 40000);
  assert.equal(transportFee(prepared.rules, '경기도 수원시 팔달구').amount, 15000);
  assert.equal(venueBookingFee(prepared.rules, 10).amount, 200000);
});
