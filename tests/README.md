# Testing sh-helpers

Run `sh tests/run-shell sh` from the repository root for a quick check.
See the [developer guide](../DEVELOPERS.md#test-from-the-repository-root)
for the full shell matrix and production image smoke test.

| File                     | Coverage                                                                         |
| ------------------------ | -------------------------------------------------------------------------------- |
| [functions](functions)   | Function behaviour and the [regressions](regressions) it sources                 |
| [run-shell](run-shell)   | Function suite, help, version and [strict mode](strict) under the selected shell |
| [compatible](compatible) | Alpine and Debian shells in Docker                                               |
| [release](release)       | Release preparation, checksum and rejection of stale README links                |
