# sdk-result-monad

Zero-dependency `Result<T, E>` and `Option<T>` primitives with sync/async chaining, `collect`, and nullable conversion. Written in TypeScript for TypeScript SDK primitives, auth, telemetry, and developer tooling, it runs locally and is fully testable offline with Vitest.

## Problem

Thrown exceptions hide failure paths. Result/Option make success and absence explicit types that compose with map/flatMap and async helpers.

## Quickstart

1. Install:

```bash
npm install
```

2. Use it:

```ts
import { ok, map, unwrap } from './src/index';
console.log(unwrap(map(ok(2), (v) => v * 3)));
```

3. Run checks:

```bash
npm run lint && npm test && npm run build
```

## Architecture

Results are discriminated unions (`ok: true/false`). Async helpers (`tryAsync`, `chainAsync`) bridge Promise code into the same typed error channel without try/catch sprawl.

## Usage

```ts
import { tryAsync, unwrapOr } from './src/index';
const r = await tryAsync(() => fetchData());
console.log(unwrapOr(r, []));
```

## License

Apache-2.0. See [LICENSE](LICENSE).
