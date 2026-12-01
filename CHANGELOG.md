# @runnerty/module-core changelog

## 3.1.4

### Bug fixes

- **Notifiers have a unique id.** `Notifier.getUid()` returned the id from inside a callback, so `uId` was always `undefined`.

### Dependencies

- `@runnerty/interpreter-core` ~3.1.3 and lodash 4.18.1 (security updates). Through the interpreter:
  - `@ADD` adds its arguments instead of joining them (`@ADD(2,3)` gave `"023"`).
  - An invalid expression rejects instead of never settling, and a function name without parentheses is plain text.
  - Values can reference other values (`FILE: "/data/@GV(ENV)/out.csv"`).
  - moment 2.31 changes the text of some dates in a few locales (Catalan, Czech, Indonesian, Swedish, Ukrainian, Georgian, Dutch of Belgium); uuid 11 accepts version 6, 7 and 8 UUIDs in `@UUIDVALIDATE`.

### Maintenance

- Tests of output filter and order, and of the notifier id. Only `index.js`, `lib/` and `src/` are published.
