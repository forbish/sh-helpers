# Contributing to sh-helpers

Thanks for your interest! This guide covers the essentials for contributing.

## Core Principles

### 1. POSIX Compliance Required

Test sh, dash, BusyBox ash, Bash, Bash POSIX mode, native zsh and zsh in sh emulation. Keep zsh-specific options guarded and scoped to a subshell.

**Avoid:** `[[`, `local`, arrays, `=~`, `<<<`, `source`, `function` keyword  
**Use:** `[`, direct assignment, space-separated strings, `grep`/`case`, heredocs, `.`, `name()` syntax

### 2. Test in Multiple Shells

```bash
sh tests/run-shell sh
sh tests/run-shell bash --posix
sh tests/run-shell zsh
sh tests/run-shell zsh --emulate sh
```

### 3. Zero External Dependencies

Network helpers may probe optional system tools such as nc. Keep core helpers limited to standard POSIX utilities such as `grep`, `sed`, `tr`, `cut`, `wc`, `awk`, `cat`, `printf`, `test`, `date`

Avoid: `jq`, `yq`, `realpath`, GNU-specific flags

### 4. Backwards Compatibility

Breaking changes require major version bump and migration guide.

## Contributing

### Releases

In the version pull request, update the script version, the changelog entry,
and both versioned README download URLs. The release workflow publishes the
tested commit after it reaches `main`.

### Bug Reports

Include:
- Shell version and OS
- Minimal reproduction script
- Expected vs actual behavior
- sh-helpers version

### Feature Requests

Include:
- Use case and problem it solves
- Proposed API/usage
- Backwards compatibility impact

### Pull Requests

**Checklist:**
- [ ] POSIX-compliant (tested in sh/dash/ash)
- [ ] No shellcheck warnings
- [ ] Updated README.md function reference
- [ ] Updated CHANGELOG.md
- [ ] Added example if new capability

**Code Style:**
```bash
# Good function names - descriptive, verb-based
is_empty() trim() parse_args()

# Brief comments for non-obvious logic
function_name() {
    arg1="$1"  # Named parameters
    # Explain complex operations
    result=$(operation)
    printf '%s\n' "$result"
    return 0
}

# Descriptive errors
is_int "$value" || fatal_arg "Port must be integer: $value"
```

**Testing:**
```bash
shellcheck sh-helpers
cd examples && for s in *; do ./"$s" --help > /dev/null || echo "FAIL: $s"; done
for sh in sh dash bash zsh; do command -v "$sh" > /dev/null && "$sh" ./sh-helpers --help > /dev/null || echo "FAIL: $sh"; done
```

If main advances after a tag is reserved, run **Auto Release** from protected
`main` with the existing tag as `release_tag`. Recovery requires the tag's
original commit to be on main with a successful GitHub Actions `test` check.
It reuses the existing tag.

## Adding Functions

Choose the right section (`# --- Section ---`), follow the pattern:

```bash
# Brief description
function_name() {
    arg1="$1"
    is_empty "$arg1" && fatal_arg "function_name requires argument"
    result=$(operation "$arg1")
    printf '%s\n' "$result"
    return 0
}
```

Update README function table and add example if significant.

## Versioning

Semantic Versioning:
- **MAJOR**: Breaking changes
- **MINOR**: New features, backwards compatible  
- **PATCH**: Bug fixes

## License

Contributions licensed under MIT.

