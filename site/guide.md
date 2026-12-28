# Your first script

## Installation

<!--@include: ../README.md#install-->

If you keep a copy in Git, [Contractor](https://github.com/forbish/contractor)
can track releases and update the file with Renovate. In the
[setup wizard](https://forbish.github.io/contractor/), choose GitHub releases
for `forbish/sh-helpers`, select `sh-helpers` from the tagged repository,
and set the destination to the path your scripts source, such as
`tools/sh-helpers`. Review and commit the generated manifest and pinned copy.

## Quick start

Keep a reviewed, pinned copy of [sh-helpers](https://github.com/forbish/sh-helpers/blob/main/sh-helpers) beside the script.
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

## Where the library fits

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

Next, [declare and validate options](arguments.md).
