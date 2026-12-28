# Domain docs

Read the root `GLOSSARY.md` and relevant decisions in `docs/adr/` when present.
Continue silently if absent. Create them only when a term or decision needs
recording. Use the glossary's vocabulary in tickets, tests and documentation.
Flag conflicting decisions by ADR number before proposing a change.

The library and its examples share one domain. A **destination** is the
caller's variable that receives a parsed value. An **environment fallback**
supplies input when the flag is absent. A **default** is literal. Keep these
roles separate when testing precedence.

`parse_args` reports how many words it consumed in `PARSE_ARGS_CONSUMED`.
The caller shifts its own arguments. Test that words after `--` survive
unchanged, including empty strings and values that look like flags.
