<p align="center">
  <img src="assets/icon.svg" width="128" alt="">
</p>

# sh-helpers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![POSIX Shell](https://img.shields.io/badge/POSIX-shell-blue.svg)](https://pubs.opengroup.org/onlinepubs/9699919799/)
[![Tests](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml/badge.svg)](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml)

A single file of functions for maintained `/bin/sh` scripts. Source it to give
your tools a common command-line interface, validation rules and diagnostics
across environments such as Debian and Alpine.

## When to use it

Use it when you expect to come back to a script, especially if people run it
by hand and automation configures it through environment variables. A reader
can review the flags, fallback variables, defaults and bounds together before
reading the work the script performs. A caller gets familiar help and version
flags, diagnostics on stderr and predictable exit codes for common errors.

The aim is to make checks you might otherwise skip cheap to include. For
example, one `arg_int` declaration describes a limit from either a flag or an
environment variable. A fix to that check can be tested once and adopted
across scripts when their pinned copies are updated.

Keep a one-off command or a bootstrap script self-contained when distributing
a second file costs more than the shared conventions save. If your interface
needs arbitrary lists of strings, nested data or several independent parsers
in one process, use a runtime that provides those types directly.

## Installation

Download the pinned release into an empty directory and verify its checksum
before sourcing it. Alternatively, use the copy in this checkout.

```sh
curl -fsSLO "https://github.com/forbish/sh-helpers/releases/download/v1.0.1/sh-helpers" &&
curl -fsSLO "https://github.com/forbish/sh-helpers/releases/download/v1.0.1/sh-helpers.sha256" &&
sha256sum -c sh-helpers.sha256
```

If you keep a copy in Git, [Contractor](https://github.com/forbish/contractor)
can track releases and update the file with Renovate. In the
[setup wizard](https://forbish.github.io/contractor/), choose GitHub releases
for `forbish/sh-helpers`, select `sh-helpers` from the tagged repository,
and set the destination to the path your scripts source, such as
`tools/sh-helpers`. Review and commit the generated manifest and pinned copy.

## Quick start

Keep a reviewed, pinned copy of [sh-helpers](sh-helpers) beside the script.
Source it with `.` in the current shell. The file only needs to be readable.
For example, save this as `preview` beside the library.

```sh
#!/bin/sh
set -e
. "$(dirname "$0")/sh-helpers"

tool_name=preview
tool_version=1.0.0
var_from_heredoc help_doc <<'EOF'
Usage: preview [--lines N] FILE
  --lines, -n N   Lines to print (1–100, PREVIEW_LINES, default 10)
  --help, -h      Show this help
  --version, -v   Show the version
  --verbose, -V   Log progress
  --debug, -D     Enable debug and verbose logging
EOF

preview_lines=''
arg_int -v preview_lines -f --lines -f -n -e PREVIEW_LINES -d 10 -g 1 -l 100
parse_args "$@"
shift "$PARSE_ARGS_CONSUMED"

eq "$#" 1 || fatal_arg "Expected one file"
is_file "$1" || fatal_arg "Expected a regular file"
info "Reading $1"
head -n "$preview_lines" < "$1"
```

Try `sh preview --help`, `PREVIEW_LINES=3 sh preview README.md` and
`sh preview -n 0 README.md`. The last command should exit with status 2.
The author writes the help text. Keep it next to the declarations and test
both when changing an option.

## Shell compatibility

Use `#!/bin/sh` for scripts intended to run on multiple systems. A zsh login
shell can run those scripts directly. The shebang selects their interpreter.

You can also source the library in a native zsh script. CI exercises native
zsh and `zsh --emulate sh`, alongside ash, dash, Bash and Bash POSIX mode.
Native zsh keeps its own semantics in your code. For example, an unquoted
scalar does not normally split into words. Use braces in expressions such
as `"${name}:active"` and avoid special destinations such as `status` and
`path`. Set `tool_name` explicitly for consistent log labels. The library
enables zsh pattern expansion only inside the `string_match` subshell.

The core functions use POSIX shell syntax. Network discovery depends on
available system utilities. Port checks require an nc variant with
`-z -w 1` support. A missing nc returns failure.

## Conventions for maintained scripts

- Source once near the top. Set `tool_name`, `tool_version` and `help_doc`
  before parsing. Use the comparison helpers when they make a condition
  easier to read. Validate numeric input with `is_int` before comparing it.
- Initialise argument destinations to empty and parse once. The parser
  writes your destinations, `debug`, `verbose` and `PARSE_ARGS_CONSUMED`.
  Reserve `arg_rules`, `_shh_*` and `_sh_helpers_idempotency_check` for
  the library. Use distinct names for environment inputs and destinations.
- Pass trusted shell identifiers for variable names. Defaults are literal.
  Use `-d "$HOME/files"` for expansion by the calling shell. Use `-e` for
  runtime fallback. Avoid secrets in defaults and command lines.
- Reserve the built-in flags. An option that takes a value consumes the
  next word even if it starts with a dash. Use `--` before positional
  arguments that start with a dash.
- Test help, a successful invocation and a rejected input on the target
  shells. See the [changelog](CHANGELOG.md) before updating a pinned copy.

## Function Reference

### Logging

| Function                      | Description                                        |
| ----------------------------- | -------------------------------------------------- |
| `log LEVEL MSG`               | Logs message with level and timestamp              |
| `info MSG`                    | Logs informational message (when `verbose=true`)   |
| `debug MSG`                   | Logs debug message (when `debug=true`)             |
| `warn MSG`                    | Logs warning message                               |
| `error MSG`                   | Logs error message                                 |
| `fatal CODE MSG`              | Logs error and exits with code                     |
| `fatal_arg MSG`               | Fatal error for invalid arguments (exit 2)         |
| `fatal_error MSG`             | Fatal error for runtime errors (exit 1)            |
| `fatal_command_not_found CMD` | Fatal error for missing commands (exit 127)        |
| `require_arg VALUE ENV FLAGS` | Validates argument presence, suggests --help       |
| `exit_healthy [MSG]`          | Exits success with optional message (health check) |
| `exit_unhealthy [MSG]`        | Exits failure with optional message (health check) |
| `exit_success [MSG]`          | Exits success with optional message (generic)      |
| `exit_fail [MSG]`             | Exits failure with optional message (generic)      |
| `script_name`                 | Returns descriptive script name for logging        |

### Comparisons & Validation

| Function                 | Description                                                                |
| ------------------------ | -------------------------------------------------------------------------- |
| `is_int VALUE [MIN MAX]` | Checks representable non-negative integers and inclusive bounds            |
| `eq A B`                 | Numeric equality (A == B)                                                  |
| `ne A B`                 | Numeric inequality (A != B)                                                |
| `gt A B`                 | Greater than (A > B)                                                       |
| `lt A B`                 | Less than (A < B)                                                          |
| `ge A B`                 | Greater or equal (A >= B)                                                  |
| `le A B`                 | Less or equal (A <= B)                                                     |
| `str_eq A B`             | String equality                                                            |
| `str_ne A B`             | String inequality                                                          |
| `is_true VAL`            | Accepts true, yes, on or 1                                                 |
| `is_false VAL`           | Accepts false, no, off or 0                                                |
| `is_empty STR`           | Checks if string is empty                                                  |
| `is_non_empty STR`       | Checks if string is non-empty                                              |
| `is_pattern STR REGEX`   | Validates string against regex                                             |
| `charset NAME`           | Returns character sets (alnum, hex, base64, ascii, env-var, password-safe) |

### String Operations

| Function                                 | Description                               |
| ---------------------------------------- | ----------------------------------------- |
| `trim STR`                               | Removes leading/trailing whitespace       |
| `tolower STR`                            | Converts to lowercase                     |
| `toupper STR`                            | Converts to uppercase                     |
| `len STR`                                | Returns byte count                        |
| `string_match PATTERN STR`               | Generic pattern matching (shell globs)    |
| `startswith PREFIX STR`                  | Checks string prefix                      |
| `endswith SUFFIX STR`                    | Checks string suffix                      |
| `contains HAYSTACK NEEDLE`               | Checks substring                          |
| `split_string DELIM STR VAR`             | Splits string into space-separated values |
| `split_and_join STR DELIM_OLD DELIM_NEW` | Splits and rejoins with new delimiter     |
| `encode STR`                             | Escapes selected rule characters          |
| `decode STR`                             | Decodes selected rule escapes             |

### List Operations

| Function                | Description                                      |
| ----------------------- | ------------------------------------------------ |
| `is_in ITEM LIST`       | Checks if item exists in space-separated list    |
| `first_in LIST1 LIST2`  | Finds first item from LIST1 that exists in LIST2 |
| `default [ARG...]`      | Returns first non-empty argument                 |
| `list_count LIST`       | Counts elements in space-separated list          |
| `join DELIM [ARG...]`   | Joins arguments with delimiter                   |
| `append_csv VAR VAL`    | Appends value with comma separator               |
| `append_psv VAR VAL`    | Appends value with pipe separator                |
| `append_spaced VAR VAL` | Appends value with space separator               |

### Variable Management

| Function                       | Description                                    |
| ------------------------------ | ---------------------------------------------- |
| `setvar NAME VALUE`            | Assigns a value by trusted variable name       |
| `expand_env NAME`              | Reads a trusted shell variable name            |
| `export_if_changed NAME VALUE` | Exports variable only if value differs         |
| `validate_var_name NAME CTX`   | Validates variable name pattern                |
| `var_from_heredoc NAME`        | Reads heredoc into variable                    |
| `get_env_var_names [PATTERN]`  | Gets environment variable names matching regex |

### File Operations

| Function                          | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `is_file PATH`                    | Checks if path is a regular file             |
| `is_non_empty_file PATH`          | Checks if file exists and is not empty       |
| `is_dir PATH`                     | Checks if path is a directory                |
| `is_non_empty_dir PATH`           | Checks if directory exists and has content   |
| `is_executable PATH`              | Checks if file is executable                 |
| `read_file_value PATH VAR [DESC]` | Reads file into variable with error handling |

### Command & Network Helpers

| Function                            | Description                                    |
| ----------------------------------- | ---------------------------------------------- |
| `command_exists CMD`                | Checks if command is available in PATH         |
| `retry COUNT [CMD...]`              | Up to COUNT attempts with fixed 1 s sleeps     |
| `get_ip`                            | Guesses an address, falling back to 127.0.0.1  |
| `wait_for_port HOST PORT [TIMEOUT]` | Polls with nc -z -w 1, TIMEOUT limits attempts |

### Argument Parsing

Build CLI tools with declarative argument definitions:

| Function                                                              | Description                                      |
| --------------------------------------------------------------------- | ------------------------------------------------ |
| `arg_value -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-r]`                 | String value argument                            |
| `arg_int -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-g MIN] [-l MAX] [-r]` | Integer argument with range validation           |
| `arg_enum -v VAR -f FLAG [-e ENV] [-d DEFAULT] -o OPT1 -o OPT2 [-r]`  | Enum argument with constrained values            |
| `arg_bool -v VAR -f FLAG [-e ENV] [-d DEFAULT]`                       | Boolean flag with canonical true or false output |
| `arg_file -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-c] [-r]`             | With -c, requires a non-empty regular file       |
| `arg_dir -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-c] [-r]`              | Directory path argument with existence check     |
| `arg_array -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-r]`                 | Repeatable, joined with spaces (boundaries lost) |
| `parse_args "$@"`                                                     | Processes defined arguments                      |

**Common flags for `arg_*` functions:**

- `-v VAR` - Variable name to store value
- `-f FLAG` - Flag name (repeatable: `-f "--long" -f "-l"`)
- `-e ENV` - Environment variable(s) to check (repeatable, will apply first found)
- `-d DEFAULT` - Default value if not provided
- `-r` - Mark as required (fatal error if missing)
- `-c` - Require a non-empty regular file or an existing directory
- `-g MIN` - Greater than or equal to (arg_int only)
- `-l MAX` - Less than or equal to (arg_int only)
- `-o OPT` - Valid option value (arg_enum only, repeatable)

Boolean words are case-insensitive. `arg_bool` accepts `true/yes/on/1` and
`false/no/off/0` from environment variables and defaults. It stores `true` or
`false`. Empty inputs allow fallback. Other values exit 2 and satisfy neither
`is_true` nor `is_false`. A CLI flag sets true without consuming a value.

Both predicates return status 0 for a match and 1 otherwise. For example,
`is_true orange` and `is_false orange` both return 1. Only `arg_bool` rejects
that input with status 2. Test command success directly with `if command`
because shell status 0 means success while boolean input 0 means false.

At an option boundary, `--` stops parsing and counts towards
`PARSE_ARGS_CONSUMED`. The first positional word also stops parsing but
remains unconsumed. A value-taking option still consumes its next word.
For a wrapper invoked as `wrapper --verbose -- --port 6380`, use:

```sh
parse_args "$@"
shift "$PARSE_ARGS_CONSUMED"
exec server "$@"
```

The server receives `--port 6380`. Forwarding depends on the wrapper passing
the remaining arguments through before replacing its positional parameters.

For initially empty scalar destinations, a non-empty CLI value wins, followed by the first non-empty environment value, then the default. A pre-existing non-empty destination skips environment and default resolution.

**Automatic flags:** `--help/-h`, `--version/-v`, `--debug/-D`, `--verbose/-V`

**Positional args:** Use `shift "$PARSE_ARGS_CONSUMED"` after `parse_args` to access remaining positional arguments or pass to chained commands via `"$@"`.

## Examples

See `examples/` for complete working scripts:

- **greeter** - Argument parsing, string operations, loops
- **health** - Network helpers, retry logic, command detection
- **template** - Standardised script design for consistency
- **Dockerfile.basic** - Quick start example for development and testing
- **Dockerfile.production** - Hardened example with versioning, verification, and non-root user

Run `./examples/greeter --help` to get started.

## Known Function Name Overlaps

Uses common names (`log`, `info`, `debug`, `warn`, `error`, `help`, `version`, `trim`, `tolower`, `toupper`) that may overlap with other libraries.

Check for overlaps before combining libraries. Sourcing order determines which definition both libraries call.

## Contributing

See [Contributing](CONTRIBUTING.md) to report a problem or propose a change.
The [developer guide](DEVELOPERS.md) covers shell compatibility, tests and releases.

## License

MIT License - see [LICENSE](LICENSE) for details.
