import assert from 'node:assert/strict';
import test from 'node:test';
import {
  DEFAULT_QUOTE_RULES,
  lessonTier,
  prepareQuoteRules,
  quoteRulesDraft,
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
  assert.equal(lessonTier(prepared.rules, '120', 9).status, 'missing');
  assert.equal(lessonTier(prepared.rules, '180', 31).status, 'missing');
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

test('a band saved without a unit price opens as an empty price', () => {
  const draft = quoteRulesDraft({
    ...DEFAULT_QUOTE_RULES,
    lessons: {
      ...DEFAULT_QUOTE_RULES.lessons,
      180: { tiers: [{ min: 1, max: null, unitPrice: null }] },
    },
  });
  assert.equal(draft.lessons['180'][0].unitPrice, '');
  assert.equal(draft.lessons['180'][0].noteOn, false);
});

test('a checked note is stored and shown with that band', () => {
  const draft = quoteRulesDraft(DEFAULT_QUOTE_RULES);
  draft.lessons['120'] = [{
    min: '10',
    max: '',
    unitPrice: '35000',
    noteOn: true,
    note: '  *10명 이상 금액 적용  ',
  }];
  const prepared = quoteRulesFromDraft(draft);
  assert.equal(prepared.ok, true);
  assert.equal(lessonTier(prepared.rules, '120', 12).note, '*10명 이상 금액 적용');
  assert.equal(lessonTier(prepared.rules, '120', 12).amount, 35000 * 12);
  assert.equal(lessonTier(prepared.rules, '120', 9).status, 'missing');
  assert.equal(quoteRulesDraft(prepared.rules).lessons['120'][0].noteOn, true);

  draft.lessons['120'][0].note = '   ';
  assert.equal(quoteRulesFromDraft(draft).ok, false);
});
