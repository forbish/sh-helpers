# Issue tracker

Use GitHub Issues in `forbish/sh-helpers` for specifications and work items.
Check `gh repo view --json nameWithOwner` before filing. Search open and closed
issues with `gh issue list --state all --search "…"` and read the discussion
with `gh issue view NUMBER --comments`.

Use `gh issue create` for a new ticket. Include a minimal reproducer, shell
and library versions, expected behaviour and a test that would demonstrate
the fix. Keep sensitive details out of public tickets. Follow the
[security policy](../../SECURITY.md) for vulnerabilities.

Use GitHub sub-issues and blocking relationships. If unavailable, put
`Part of #N` or `Blocked by #N` at the top of the issue. Check that blockers
are closed before starting. Apply [triage labels](triage-labels.md) with
`gh issue edit`. Comment with the result and evidence before closing.

**PRs as a request surface: no.**

## Local work

Keep private notes and one-off reports in `.scratch/<feature>/`. Use `spec.md` and numbered `issues/NN-slug.md` tickets with a Status line, acceptance examples, checks and blockers. Keep secrets out.

Before writing in each clone, locate the local exclusion file with `git rev-parse --path-format=absolute --git-path info/exclude`. Preserve its entries and add `/.scratch/` once. Linked worktrees share this file. Stop if `git ls-files -- ':(icase,literal).scratch'` lists anything or `git check-ignore -v .scratch/probe` fails to confirm the local rule. Keep personal paths out of shared `.gitignore`. Ignored notes need a separate backup.
