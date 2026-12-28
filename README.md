<!-- markdownlint-disable MD033 MD041 -->
<p align="center">
  <img src="assets/social-preview.png" height="320" alt="A terminal with the sh-helpers prompt">
</p>
<!-- markdownlint-enable MD033 MD041 -->

# sh-helpers

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
[![POSIX Shell](https://img.shields.io/badge/POSIX-shell-blue.svg)](https://pubs.opengroup.org/onlinepubs/9699919799/)
[![Tests](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml/badge.svg)](https://github.com/forbish/sh-helpers/actions/workflows/run-tests.yml)

Write maintained shell scripts with consistent flags, help, logging and
validation. Source one file from POSIX `sh`, Bash or zsh.

**[Documentation](https://forbish.github.io/sh-helpers/)** · [Quick start](https://forbish.github.io/sh-helpers/guide.html) · [Argument parsing](https://forbish.github.io/sh-helpers/arguments.html) · [Function reference](https://forbish.github.io/sh-helpers/reference.html) · [Examples](https://forbish.github.io/sh-helpers/examples.html)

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

For automatic updates, [pin the library with Contractor](https://forbish.github.io/sh-helpers/guide.html#installation).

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

[Shell compatibility](https://forbish.github.io/sh-helpers/compatibility.html) · [Contributing](CONTRIBUTING.md) · [Developer guide](DEVELOPERS.md) · [MIT licence](LICENSE)
