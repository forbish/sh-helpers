# Function reference

Use [argument parsing](arguments.md) for the `arg_*` declarations and `parse_args`.

## Logging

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

## Comparisons & Validation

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

## String Operations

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

## List Operations

| Function                | Description                                      |
| ----------------------- | ------------------------------------------------ |
| `is_in ITEM LIST`       | Checks if item exists in space-separated list    |
| `first_in LIST1 LIST2`  | Finds first item from LIST1 that exists in LIST2 |
| `default [ARG...]`      | Returns first non-empty argument                 |
| `list_count LIST`       | Counts items split by spaces, tabs or newlines   |
| `join DELIM [ARG...]`   | Joins arguments with delimiter                   |
| `append_csv VAR VAL`    | Appends value with comma separator               |
| `append_psv VAR VAL`    | Appends value with pipe separator                |
| `append_spaced VAR VAL` | Appends value with space separator               |

## Variable Management

| Function                       | Description                                    |
| ------------------------------ | ---------------------------------------------- |
| `setvar NAME VALUE`            | Assigns a value by trusted variable name       |
| `expand_env NAME`              | Reads a trusted shell variable name            |
| `export_if_changed NAME VALUE` | Exports variable only if value differs         |
| `validate_var_name NAME CTX`   | Validates variable name pattern                |
| `var_from_heredoc NAME`        | Reads heredoc into variable                    |
| `get_env_var_names [PATTERN]`  | Gets environment variable names matching regex |

## File Operations

| Function                          | Description                                  |
| --------------------------------- | -------------------------------------------- |
| `is_file PATH`                    | Checks if path is a regular file             |
| `is_non_empty_file PATH`          | Checks if file exists and is not empty       |
| `is_dir PATH`                     | Checks if path is a directory                |
| `is_non_empty_dir PATH`           | Checks if directory exists and has content   |
| `is_executable PATH`              | Checks if file is executable                 |
| `read_file_value PATH VAR [DESC]` | Reads file into variable with error handling |

## Command & Network Helpers

| Function                            | Description                                    |
| ----------------------------------- | ---------------------------------------------- |
| `command_exists CMD`                | Checks if command is available in PATH         |
| `retry COUNT [CMD...]`              | Up to COUNT attempts with fixed 1 s sleeps     |
| `get_ip`                            | Guesses an address, falling back to 127.0.0.1  |
| `wait_for_port HOST PORT [TIMEOUT]` | Polls with nc -z -w 1, TIMEOUT limits attempts |
