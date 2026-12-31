# Changelog

All notable changes to sh-helpers will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [1.0.2] - 2026-12-31

### Fixed

- `list_count` now counts items separated by tabs and newlines as well as spaces.
  Repeated separators do not create empty items, and wildcard characters stay literal.

## [1.0.1] - 2026-12-18

### Fixed

- Normalise boolean words case-insensitively, including yes/no, on/off and 1/0. Review previously ignored truthy settings before upgrading.
  Replace checks such as `is_false "$?"` with a direct command test.
  Both predicates return 1 for unrecognised values.
- Support native zsh and sh emulation without changing caller options.
- Validate the exact stored CLI and environment values, including trailing newlines.
- Protect caller variables and help text during sourcing, parsing and helper calls.
- Reject missing option values, invalid declarations, overflowing integers,
  partial enum matches and invalid boolean values. Preserve comparison helpers.
- Treat defaults as data, avoid logging defaults and exported values, and
  validate variable names before indirect access.
- Correct literal delimiter and substring handling, assignment of trailing
  newlines, retry timing, route parsing and port checks.

When upgrading, use `-d "$HOME/files"` for expansion by the calling shell.
Single-quoted defaults stay literal. Use `string_match` for wildcard patterns.
Check settings such as `INSECURE=1` that previously evaluated as false.

## [1.0.0] - 2025-10-28

### Added

- Initial public release as standalone repository
- 70+ POSIX-compliant utility functions:
  - Argument parsing framework (`arg_*` and `parse_args()`)
  - Logging and error handling
  - String operations and validation
  - List and array operations
  - Variable management
  - File and network helpers
- Idempotent sourcing guard
- Automatic flags for parse_args: `--help/-h`, `--version/-v`, `--debug/-D`, `--verbose/-V`
- Example scripts (greeter, health, template)
- Docker examples (Dockerfile.basic, Dockerfile.production)
- Test suite with cross-shell compatibility tests (ash, dash, bash)
- CI/CD automation (tests, auto-release, dependabot)
- Comprehensive documentation

[1.0.2]: https://github.com/forbish/sh-helpers/releases/tag/v1.0.2
[1.0.0]: https://github.com/forbish/sh-helpers/releases/tag/v1.0.0
