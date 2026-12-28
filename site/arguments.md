# Argument parsing

Declare each option before calling `parse_args`. Initialise destinations to empty strings so environment values and defaults can take effect.

## Declarations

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

## Declaration flags

- `-v VAR` - Variable name to store value
- `-f FLAG` - Flag name (repeatable: `-f "--long" -f "-l"`)
- `-e ENV` - Environment variable(s) to check (repeatable, will apply first found)
- `-d DEFAULT` - Default value if not provided
- `-r` - Mark as required (fatal error if missing)
- `-c` - Require a non-empty regular file or an existing directory
- `-g MIN` - Greater than or equal to (arg_int only)
- `-l MAX` - Less than or equal to (arg_int only)
- `-o OPT` - Valid option value (arg_enum only, repeatable)

## Boolean values

Boolean words are case-insensitive. `arg_bool` accepts `true/yes/on/1` and
`false/no/off/0` from environment variables and defaults. It stores `true` or
`false`. Empty inputs allow fallback. Other values exit 2 and satisfy neither
`is_true` nor `is_false`. A CLI flag sets true without consuming a value.

Both predicates return status 0 for a match and 1 otherwise. For example,
`is_true orange` and `is_false orange` both return 1. Only `arg_bool` rejects
that input with status 2. Test command success directly with `if command`
because shell status 0 means success while boolean input 0 means false.

## Forwarding arguments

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

## Value precedence

For initially empty scalar destinations, a non-empty CLI value wins, followed by the first non-empty environment value, then the default. A pre-existing non-empty destination skips environment and default resolution.

**Automatic flags:** `--help/-h`, `--version/-v`, `--debug/-D`, `--verbose/-V`

**Positional args:** Use `shift "$PARSE_ARGS_CONSUMED"` after `parse_args` to access remaining positional arguments or pass to chained commands via `"$@"`.
