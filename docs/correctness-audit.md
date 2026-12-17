# Compatibility audit for v1.0.1

The target is a maintained, single-purpose CLI sourced into a non-interactive
POSIX shell. The most important contract is what the caller can observe after
a helper returns. Existing comparison names remain part of the public interface.

## What failed in v1.0.0

The baseline passed all 34 original assertions on dash, Bash in POSIX mode
and BusyBox ash. The following cases exercised different paths.

| Area | Reproduction or observation | Change |
| --- | --- | --- |
| Caller state | `arg_value -v type -f --type -r` followed by `parse_args --type yaml` left `type=bool`. Sourcing also replaced help text and scratch names such as `context`. | Keep library help in direct execution. Reserve a scratch namespace for stateful helpers and isolate output-only work. |
| Composition | `retry 1 true` replaced a caller's `retries`. Port polling changed `host`, `port`, `timeout` and `count`. | Keep retry counts in function arguments, preserve callback side effects, and use private polling variables. |
| Parser termination | A final value-taking flag without a value reached `shift 2`. Without errexit, ash and Bash POSIX mode exceeded the test deadline. | Check arity first and exit 2 for both scalar and repeated options. |
| Declaration errors | `arg_int -v x -z` logged an error but registered a partial rule. Bash nounset could lose a required declaration when logging unset OPTARG. | Propagate builder failure and validate names and bounds. Remove argument dumps. |
| Numeric validation | A 25-digit value passed an upper bound of 10. Invalid ranged predicates could exit the script. | Check decimal representation and shell comparison support. Predicates return failure. CLI validation exits 2. |
| Choice validation | An option named `New York` allowed `York`. Arbitrary non-empty boolean values passed. | Compare whole encoded members and normalise recognised boolean inputs. |
| Value integrity | Pipe characters split defaults, percent sequences decoded twice, and dollar-containing defaults were evaluated. Indirect assignment stripped trailing newlines. | Escape delimiters, decode once, pass data literally and validate identifier syntax before indirection. |
| String helpers | Splitting `a*b` on `*` failed to advance. Counting `*` depended on directory contents. | Match literal delimiters, reject empty ones, and disable globbing inside the list counter. |
| Diagnostics | Debug output included declaration defaults. Verbose exports printed values. | Omit rule dumps and log only exported names. Application logging remains the caller's responsibility. |
| Network and retry | A direct route with `src 10.0.0.2 uid 1000` returned 1000. A failed final attempt still slept. | Read the field after `src`, bound individual nc attempts and sleep only between command retries. |

## Upgrade checks

1. Look for defaults that relied on a second shell expansion. Replace
   `-d '$HOME/files'` with `-d "$HOME/files"` when declaration-time expansion
   is intended. Verify boolean settings, including environment files.
2. Reserve the names listed in the [README](../README.md). The library
   shares the shell's function namespace. Source it from a trusted path.
   Use ordinary writable scalar destinations, never identifiers supplied by
   users or shell control variables. Avoid exporting the parser state with
   `set -a`. The direct-execution check assumes the filename `sh-helpers`.
3. Use `string_match` for patterns. Prefix, suffix and substring tests now
   match literally. `default` accepts a leading dash. `is_int` recognises
   non-negative decimal integers that fit the shell. Validate before using
   numeric comparison helpers, which still forward the shell test status.
4. Parse once per invocation. Repeated calls no longer append built-ins but
   retain prior destination values. Empty values still permit fallback.
   Repeated options form a space-separated string. Avoid them for opaque
   values that may contain whitespace. Use single-line defaults and enum
   members. The parser validates the exact CLI and environment values. File reads still strip trailing newlines.
5. Port polling requires an nc implementation supporting `-z -w 1`. The
   attempt count is not a hard wall-clock deadline. Test the actual target
   image if relying on this helper. Address detection is best effort.

## Compatibility decisions

The named comparison helpers and declaration syntax remain available. This
patch treats the documented boolean, literal string and default-value
contracts as authoritative. Code relying on the old accidental behaviour
needs the checks above. In particular, `-d '$HOME/files'` now passes the
literal dollar sign. The library no longer interprets that data as code.
Review existing settings before upgrading. Previously `is_true` matched only
`true`. It now also recognises `1`, `yes` and `on` in any case. This can enable
options previously ignored. False equivalents are `false`, `0`, `no` and `off`. Replace a pattern such as
`startswith 'a*' "$name"` with `string_match 'a*' "$name"` if the star was
intended as a wildcard. For a literal prefix keep `startswith`.

## Verification and remaining work

Run `sh tests/run-shell dash` from the repository root. Substitute `bash`,
`bash --posix`, `busybox ash`, `zsh` or `zsh --emulate sh` for dash.
Each run exercises 70 assertions, direct help and version output, and
separate strict-mode processes for success and expected early termination.
The strict test runs outside the regression harness so the harness cannot
suppress errexit. Run `bash tests/release` for the release inputs.

Local checks covered those six configurations on Debian, including BusyBox
1.37.0. They included the README preview, help paths and greeter. Network
tests substitute controlled hostname, route, nc and sleep functions. They
exercise success and exhaustion without contacting external services.

A separate replay used Docker commit `d132c73a`. It extracted 157 declarations
including the two conditional definitions in `env-localise` from 20 tools
and `images/build`. It checked destinations and consumed counts with
synthetic inputs under dash, Bash, Bash POSIX mode, ash and zsh in sh
emulation. All 105 combinations passed. Docker scripts target sh. The
replay did not run their workload commands or evaluate dynamic defaults.
Their command substitutions for hostname and IP already run in the
calling shell. No Docker files or vendored copies were changed.

Two existing aliases deserve separate review. In `launch-tika`, `-h` selects
help even though the script also declares it for host. Use `--host`. In
`backup-borgmatic`, `-V` selects volumes. Use `--verbose` for logging.
The patch preserves both behaviours.

The parser counts a standalone `--` and leaves later words for the wrapper.
Redis passes them to its entrypoint. Tika replaces the positional parameters
when building the Java command. Borgmatic expects the next word to be a
subcommand. The delimiter therefore cannot disambiguate the two wrapper
aliases above.
