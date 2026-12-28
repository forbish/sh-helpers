# Contributing to sh-helpers

Search [existing issues](https://github.com/forbish/sh-helpers/issues) first.
Report vulnerabilities through the [security policy](SECURITY.md).

For a bug, include the operating system, shell and library versions, a small
script that reproduces it, and the expected and actual output and exit status.
Remove credentials and private paths.

For a new helper, show the repeated task, a proposed call and how existing
scripts would be affected. Explain which checks or portability fixes the
helper would centralise.

## Pull requests

- Add a regression case that reproduces the bug or demonstrates the new behaviour.
- Follow the [developer guide](DEVELOPERS.md) and report which shells you tested.
- Update the [function reference](README.md#function-reference) and changelog
  for user-visible changes. Include a working example for new functionality.
- Explain how callers should migrate if compatibility changes.

Contributions are licensed under the [MIT licence](LICENSE).

