# Shell compatibility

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
  shells. See the [changelog](https://github.com/forbish/sh-helpers/blob/main/CHANGELOG.md) before updating a pinned copy.

## Known Function Name Overlaps

Uses common names (`log`, `info`, `debug`, `warn`, `error`, `help`, `version`, `trim`, `tolower`, `toupper`) that may overlap with other libraries.

Check for overlaps before combining libraries. Sourcing order determines which definition both libraries call.
