import { describe, expect, it } from 'vitest';
import { parseJsonRow } from './parse-json-row';

describe('parseJsonRow', () => {
  it('keeps integers that JavaScript would round as text', () => {
    expect(parseJsonRow('[1234567890123456789,-9223372036854775808,170141183460469231731687303715884105727,9007199254740993]'))
      .toEqual(['1234567890123456789', '-9223372036854775808', '170141183460469231731687303715884105727', '9007199254740993']);
  });

  it('keeps decimals that JavaScript would round as text', () => {
    expect(parseJsonRow('[12345678901234567.89,-0.1234567890123456789]'))
      .toEqual(['12345678901234567.89', '-0.1234567890123456789']);
  });

  it('keeps large numbers inside arrays and maps', () => {
    expect(parseJsonRow('[[1234567890123456789,2],{"a":1234567890123456789,"b":-5}]'))
      .toEqual([['1234567890123456789', 2], { a: '1234567890123456789', b: -5 }]);
  });

  it('leaves numbers that JavaScript reads exactly as numbers', () => {
    expect(parseJsonRow('[9007199254740991,-5,0.25,0.30000000000000004,1.7976931348623157e308,1e21,100000000000000000000]'))
      .toEqual([9007199254740991, -5, 0.25, 0.30000000000000004, 1.7976931348623157e308, 1e21, 100000000000000000000]);
  });

  it('leaves other values unchanged', () => {
    expect(parseJsonRow('["1234567890123456789","서울",null,true,1234567890123456789]'))
      .toEqual(['1234567890123456789', '서울', null, true, '1234567890123456789']);
  });

  it('throws on invalid JSON', () => {
    expect(() => parseJsonRow('[1234567890123456789')).toThrow(SyntaxError);
  });
});
