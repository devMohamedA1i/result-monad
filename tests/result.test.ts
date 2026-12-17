import { describe, expect, it } from 'vitest';
import {
  chainAsync, collect, err, flatMap, fromNullable, isErr, map, ok,
  optToResult, tryAsync, unwrap, unwrapOr,
} from '../src/index';

describe('Result', () => {
  it('maps and flatMaps ok values', () => {
    const r = map(ok(2), (v) => v * 3);
    expect(unwrap(r)).toBe(6);
    expect(unwrap(flatMap(r, (v) => ok(v + 1)))).toBe(7);
  });

  it('propagates errors and unwraps with fallback', () => {
    const r = err(new Error('boom'));
    expect(isErr(r)).toBe(true);
    expect(unwrapOr(r, 42)).toBe(42);
    expect(() => unwrap(r)).toThrow('boom');
  });

  it('collect stops at first error', () => {
    expect(collect([ok(1), ok(2)])).toEqual({ ok: true, value: [1, 2] });
    expect(collect([ok(1), err('x')]).ok).toBe(false);
  });
});

describe('async chaining', () => {
  it('tryAsync captures resolution and rejection', async () => {
    expect(await tryAsync(async () => 5)).toEqual({ ok: true, value: 5 });
    const bad = await tryAsync(async () => { throw new Error('nope'); });
    expect(bad.ok).toBe(false);
  });

  it('chainAsync composes promises', async () => {
    const r = await chainAsync(ok(3), async (v) => ok(v * 2));
    expect(unwrap(r)).toBe(6);
  });
});

describe('Option', () => {
  it('converts nullable and to Result', () => {
    expect(fromNullable(null).some).toBe(false);
    expect(fromNullable(0)).toEqual({ some: true, value: 0 });
    expect(optToResult(fromNullable(undefined), 'missing').ok).toBe(false);
  });
});
