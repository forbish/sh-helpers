# sh-helpers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![POSIX Shell](https://img.shields.io/badge/POSIX-shell-blue.svg)](https://pubs.opengroup.org/onlinepubs/9699919799/)
[![Tests](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml/badge.svg)](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml)

**A comprehensive POSIX shell function library for building robust CLI tools.**

Designed as a standardization framework for shell script development, abstracting common POSIX operations into self-documenting high-level functions, and providing structural conventions through consistent metadata and a flexible argument parser to ensure maintainable scripts across projects.

## Features

- ✅ **70+ utility functions** - Argument parsing, logging, string ops, validation, file ops, network helpers
- ✅ **100% POSIX-compliant** - Verified via CI/CD across current versions common POSIX shells ash, dash, and bash
- ✅ **Declarative argument parsing** - Type-safe CLI framework with validation
- ✅ **Idempotent sourcing** - Safe when scripts using sh-helpers source or exec each other
- ✅ **Lightweight** - Single 798-line file, ~30KB

## Quick Start

### Installation

```bash
# Download latest release
curl -fsSL "https://github.com/forbish/sh-helpers/releases/download/v1.0.0/sh-helpers" -o sh-helpers

# Optionally verify checksum
curl -fsSL "https://github.com/forbish/sh-helpers/releases/download/v1.0.0/sh-helpers.sha256" -o sh-helpers.sha256
sha256sum -c sh-helpers.sha256

# Make executable
chmod +x sh-helpers

# Or clone the repository
git clone https://github.com/forbish/sh-helpers.git
```

### Basic Usage

Source `sh-helpers` in your script

```bash
#!/bin/sh
. /sh-helpers
```

See `examples/` for complete working scripts demonstrating argument parsing, validation, dockerfile implementation alongside your script, and more.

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
| `require_arg VALUE MSG`       | Validates argument presence, suggests --help       |
| `exit_healthy [MSG]`          | Exits success with optional message (health check) |
| `exit_unhealthy [MSG]`        | Exits failure with optional message (health check) |
| `exit_success [MSG]`          | Exits success with optional message (generic)      |
| `exit_fail [MSG]`             | Exits failure with optional message (generic)      |
| `script_name`                 | Returns descriptive script name for logging        |

### Comparisons & Validation

| Function                 | Description                                                                |
| ------------------------ | -------------------------------------------------------------------------- |
| `is_int VALUE [MIN MAX]` | Checks if value is integer, optionally within a range (inclusive)          |
| `eq A B`                 | Numeric equality (A == B)                                                  |
| `ne A B`                 | Numeric inequality (A != B)                                                |
| `gt A B`                 | Greater than (A > B)                                                       |
| `lt A B`                 | Less than (A < B)                                                          |
| `ge A B`                 | Greater or equal (A >= B)                                                  |
| `le A B`                 | Less or equal (A <= B)                                                     |
| `str_eq A B`             | String equality                                                            |
| `str_ne A B`             | String inequality                                                          |
| `is_true VAL`            | Checks if value is "true"                                                  |
| `is_false VAL`           | Checks if value is "false"                                                 |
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
| `len STR`                                | Returns string length                     |
| `string_match PATTERN STR`               | Generic pattern matching (shell globs)    |
| `startswith PREFIX STR`                  | Checks string prefix                      |
| `endswith SUFFIX STR`                    | Checks string suffix                      |
| `contains HAYSTACK NEEDLE`               | Checks substring                          |
| `split_string DELIM STR VAR`             | Splits string into space-separated values |
| `split_and_join STR DELIM_OLD DELIM_NEW` | Splits and rejoins with new delimiter     |
| `encode STR`                             | Percent-style URL encoding                |
| `decode STR`                             | Percent-style URL decoding                |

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
| `setvar NAME VALUE`            | Safely assigns value to variable by name       |
| `expand_env NAME`              | Safely expands environment variable            |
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

| Function                            | Description                                |
| ----------------------------------- | ------------------------------------------ |
| `command_exists CMD`                | Checks if command is available in PATH     |
| `retry COUNT [CMD...]`              | Retries command with backoff               |
| `get_ip`                            | Gets first non-loopback IP address         |
| `wait_for_port HOST PORT [TIMEOUT]` | Waits for network port to become available |

### Argument Parsing

Build CLI tools with declarative argument definitions:

| Function                                                              | Description                                  |
| --------------------------------------------------------------------- | -------------------------------------------- |
| `arg_value -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-r]`                 | String value argument                        |
| `arg_int -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-g MIN] [-l MAX] [-r]` | Integer argument with range validation       |
| `arg_enum -v VAR -f FLAG [-e ENV] [-d DEFAULT] -o OPT1 -o OPT2 [-r]`  | Enum argument with constrained values        |
| `arg_bool -v VAR -f FLAG [-e ENV] [-d DEFAULT]`                       | Boolean flag argument                        |
| `arg_file -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-c] [-r]`             | File path argument with existence check      |
| `arg_dir -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-c] [-r]`              | Directory path argument with existence check |
| `arg_array -v VAR -f FLAG [-e ENV] [-d DEFAULT] [-r]`                 | Array argument (repeatable)                  |
| `parse_args "$@"`                                                     | Processes defined arguments                  |

**Common flags for `arg_*` functions:**
- `-v VAR` - Variable name to store value
- `-f FLAG` - Flag name (repeatable: `-f "--long" -f "-l"`)
- `-e ENV` - Environment variable(s) to check (repeatable, will apply first found)
- `-d DEFAULT` - Default value if not provided
- `-r` - Mark as required (fatal error if missing)
- `-c` - Check file/directory exists (arg_file/arg_dir only)
- `-g MIN` - Greater than or equal to (arg_int only)
- `-l MAX` - Less than or equal to (arg_int only)
- `-o OPT` - Valid option value (arg_enum only, repeatable)

**Resolution order:** CLI flag → Environment variable → Default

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

**Mitigation:** Source sh-helpers last, or use exclusively (designed to be comprehensive), or `unset -f` conflicting names.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md) for guidelines. Requirements: POSIX compliance, no external dependencies, documentation updates, backwards compatibility.

## License

MIT License - see [LICENSE](LICENSE) for details.

