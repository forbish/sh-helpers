# Developing sh-helpers

## Keep the caller's shell intact

Use POSIX shell syntax and standard utilities in the core library. Avoid
`local`, arrays, `[[`, here strings and GNU-only flags. Guard optional tools
such as `nc` and document what happens when they are missing.

Use a subshell for helpers that only print a value or return a status.
Subshells inherit readonly variables. Reserve function-specific `_shh_` names
for scratch variables even there. This example
leaves the caller's `value` untouched.

```sh
has_value() (
    _shh_has_value_input=${1-}
    [ -n "$_shh_has_value_input" ]
)
```

Functions that assign a caller's destination must run in the current shell.
Validate the destination, reserve function-specific `_shh_` names for scratch
variables and test collisions with caller variables. Preserve intentional
outputs such as `PARSE_ARGS_CONSUMED`. See the
[calling conventions](site/compatibility.md#conventions-for-maintained-scripts).

Keep zsh-specific options inside a guarded subshell. Explain portability
workarounds and narrowly scoped ShellCheck exceptions where they occur.

## Test from the repository root

```sh
shellcheck sh-helpers
sh tests/run-shell sh
sh tests/run-shell bash --posix
sh tests/run-shell zsh
sh tests/run-shell zsh --emulate sh
```

The runner exercises functions, regressions, help, version and strict mode.
Use `tests/compatible` with Docker for Alpine ash and Debian dash and Bash.
Add focused cases to `tests/regressions`. Check exit status, stdout and stderr
separately. For parser changes, cover defaults, environment input, flags,
invalid values and the arguments left after `--`.

The required `test` job builds the production example when its Dockerfile,
greeter or test workflow changes. To reproduce that check with Docker, run
these commands in a fresh shell. The build downloads the pinned release.
The container runs offline.

```sh
set -e
docker build --pull -f examples/Dockerfile.production -t greeter-test examples
output=$(docker run --rm --network none greeter-test CI)
printf '%s\n' "$output" | grep -Fx 'Hello, CI!'
```

## Releases

Use a patch for fixes, a minor version for compatible features and a major
version with migration instructions for breaking changes. Update the script
version, changelog and both pinned README download URLs together. Run
`bash tests/release`. The [release workflow](.github/workflows/auto-release.yml)
publishes the tested commit after merge to protected `main`.

If `main` advances after tag reservation, run **Auto Release** from protected
`main` with the existing tag as `release_tag`. Recovery reuses that tag and
requires its original commit on `main` with a successful GitHub Actions
`test` check. Never move the tag to a newer commit.

## Documentation portal

From `site/` with Node.js 24, run `npm ci --ignore-scripts`, then
`npm run build` and `npm run preview`. Open
[the local preview](http://127.0.0.1:4173/sh-helpers/). Use `npm run dev`
while editing. The installation example comes from the README's
`install` region so the release check covers both copies.

The [documentation workflow](.github/workflows/pages.yml) builds proposed
changes without deploying them. To publish after review, configure GitHub
Pages to use GitHub Actions, set the repository variable `SHH_PAGES_ENABLED`
to `true` and run **Documentation** from `main`. Verify the live site before
replacing the README's relative guide links with Pages URLs.
