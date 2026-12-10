import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isKnownRegion,
  matchRegions,
  resolveRegionQuery,
  searchRegions,
} from './kr-regions.mjs';

function names(query) {
  return matchRegions(query).map((region) => region.name);
}

test('accepts an official sigungu name and rejects free text', () => {
  assert.equal(isKnownRegion('서울특별시 동작구'), true);
  assert.equal(isKnownRegion('서울시 동작구'), false);
  assert.equal(isKnownRegion('세종특별자치시'), true);
  assert.equal(isKnownRegion('서울특별시'), false);
});

test('finds a district from a short sido name', () => {
  const matches = names('서울시 동작');
  assert.ok(matches.includes('서울특별시 동작구'));
  assert.equal(matches.every((name) => name.startsWith('서울특별시')), true);
  assert.equal(resolveRegionQuery('서울시 동작구'), '서울특별시 동작구');
});

test('keeps ambiguous district names on the list', () => {
  const matches = names('중구');
  assert.ok(matches.length > 1);
  assert.equal(resolveRegionQuery('중구'), '');
  assert.ok(matches.includes('서울특별시 중구'));
});

test('matches renamed provinces and a gu under a city', () => {
  assert.equal(resolveRegionQuery('세종'), '세종특별자치시');
  assert.equal(resolveRegionQuery('충북 청주 상당'), '충청북도 청주시 상당구');
  assert.equal(resolveRegionQuery('경기 수원 영통'), '경기도 수원시 영통구');
  const gwangju = names('광주시');
  assert.ok(gwangju.includes('경기도 광주시'));
  assert.ok(gwangju.some((name) => name.startsWith('전남광주통합특별시')));
});

test('caps a long province list without dropping the whole province', () => {
  const gyeonggi = searchRegions('경기');
  assert.equal(gyeonggi.total, gyeonggi.regions.length);
  assert.ok(gyeonggi.total > 40);
});
