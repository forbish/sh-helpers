# sh-helpers Test Suite

## Scripts

- **functions** - Tests all sh-helpers functions
- **compatible** - Cross-shell compatibility testing via Docker

## Usage

```bash
# Quick test in current shell
./tests/functions

# Shell compatibility tests (requires Docker)
./tests/compatible
```

Both scripts exit with code `0` on success, `1` on failure (CI/CD ready).

