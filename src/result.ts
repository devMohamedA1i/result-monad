export type Result<T, E = Error> =
  | { ok: true; value: T }
  | { ok: false; error: E };

export const ok = <T>(value: T): Result<T, never> => ({ ok: true, value });
export const err = <E>(error: E): Result<never, E> => ({ ok: false, error });

export function isOk<T, E>(r: Result<T, E>): r is { ok: true; value: T } {
  return r.ok;
}

export function isErr<T, E>(r: Result<T, E>): r is { ok: false; error: E } {
  return !r.ok;
}

export function map<T, E, U>(r: Result<T, E>, fn: (v: T) => U): Result<U, E> {
  return r.ok ? ok(fn(r.value)) : r;
}

export function mapErr<T, E, F>(r: Result<T, E>, fn: (e: E) => F): Result<T, F> {
  return r.ok ? r : err(fn(r.error));
}

export function flatMap<T, E, U>(
  r: Result<T, E>,
  fn: (v: T) => Result<U, E>,
): Result<U, E> {
  return r.ok ? fn(r.value) : r;
}

export function unwrap<T, E>(r: Result<T, E>): T {
  if (!r.ok) throw r.error instanceof Error ? r.error : new Error(String(r.error));
  return r.value;
}

export function unwrapOr<T, E>(r: Result<T, E>, fallback: T): T {
  return r.ok ? r.value : fallback;
}

export async function tryAsync<T>(
  fn: () => Promise<T>,
): Promise<Result<T, Error>> {
  try {
    return ok(await fn());
  } catch (e) {
    return err(e instanceof Error ? e : new Error(String(e)));
  }
}

export async function chainAsync<T, E, U>(
  r: Result<T, E>,
  fn: (v: T) => Promise<Result<U, E>>,
): Promise<Result<U, E>> {
  if (!r.ok) return r;
  return fn(r.value);
}

export function collect<T, E>(results: Result<T, E>[]): Result<T[], E> {
  const values: T[] = [];
  for (const r of results) {
    if (!r.ok) return r;
    values.push(r.value);
  }
  return ok(values);
}

export type Option<T> = { some: true; value: T } | { some: false };

export const some = <T>(value: T): Option<T> => ({ some: true, value });
export const none = <T>(): Option<T> => ({ some: false });

export function fromNullable<T>(v: T | null | undefined): Option<T> {
  return v === null || v === undefined ? none<T>() : some(v);
}

export function optMap<T, U>(o: Option<T>, fn: (v: T) => U): Option<U> {
  return o.some ? some(fn(o.value)) : o;
}

export function optUnwrapOr<T>(o: Option<T>, fallback: T): T {
  return o.some ? o.value : fallback;
}

export function optToResult<T, E>(o: Option<T>, error: E): Result<T, E> {
  return o.some ? ok(o.value) : err(error);
}
