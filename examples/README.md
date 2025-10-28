# sh-helpers Examples

Working scripts demonstrating sh-helpers features.

## Scripts

- **greeter** - Argument parsing, string operations, loops
- **health** - Network helpers, retry logic, command detection
- **template** - Boilerplate for new sh-helpers scripts

## Usage

```bash
./examples/greeter --message "Hi" --times 3 Alice
./examples/health --url http://localhost:8080
```

See individual script `--help` for full options, or use `template` as a starting point for new scripts.

## Docker Integration

- **Dockerfile.basic** - Simple example using latest sh-helpers
- **Dockerfile.production** - Production-ready with version pinning and labels
