# Changelog

All notable changes to sh-helpers will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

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

[1.0.0]: https://github.com/forbish/sh-helpers/releases/tag/v1.0.0

