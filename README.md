<p align="center">
  <img src="assets/social-preview.png" height="320" alt="A terminal with the sh-helpers prompt">
</p>

# sh-helpers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![POSIX Shell](https://img.shields.io/badge/POSIX-shell-blue.svg)](https://pubs.opengroup.org/onlinepubs/9699919799/)
[![Tests](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml/badge.svg)](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml)

Write maintained shell scripts with consistent flags, help, logging and
validation. Source one file from POSIX `sh`, Bash or zsh.

**[Quick start](site/guide.md)** · [Argument parsing](site/arguments.md) · [Function reference](site/reference.md) · [Examples](examples/README.md)

## Installation

<!-- #region install -->

Download the pinned release into an empty directory and verify its checksum
before sourcing it. Alternatively, use the copy in this checkout.

```sh
curl -fsSLO "https://github.com/forbish/sh-helpers/releases/download/v1.0.1/sh-helpers" &&
curl -fsSLO "https://github.com/forbish/sh-helpers/releases/download/v1.0.1/sh-helpers.sha256" &&
sha256sum -c sh-helpers.sha256
```

<!-- #endregion install -->

For automatic updates, [pin the library with Contractor](site/guide.md#installation).

## One option, three ways to set it

```sh
#!/bin/sh
. "$(dirname "$0")/sh-helpers"

port=''
arg_int -v port -f --port -f -p -e PORT -d 8080 -g 1 -l 65535
parse_args "$@"
printf 'Listening on port %s\n' "$port"
```

Save this as `listen` beside the library. Try `PORT=9000 sh listen -p 3000`.
The flag wins. Without it, the script uses `PORT` or falls back to `8080`.
Out-of-range values exit with status 2.

[Shell compatibility](site/compatibility.md) · [Contributing](CONTRIBUTING.md) · [Developer guide](DEVELOPERS.md) · [MIT licence](LICENSE)
