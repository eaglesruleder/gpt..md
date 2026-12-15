# Specification checker (pilot)

A dependency-free Node.js (20+) and Git utility for explicitly adopted **paired**
Hoard-style artifact layouts. Run from a pinned framework checkout; no packages to
install. The core deliberately indexes identifiable names, not a formal grammar.

```sh
node <framework>/tools/spec-check.mjs --repo . --root Game --view planned --version 0.2 --profile classic --rev HEAD
node <framework>/tools/spec-check.mjs --repo . --root Game --view planned --version 0.3 --profile compact --worktree --json
node <framework>/tools/spec-check.test.mjs
```

Replace the placeholder with the real path. Repeat --root for multiple domain
roots; use --root . only when the entire repository is the declared index.
--rev defaults to HEAD and reads tracked Markdown from that immutable Git tree.
--worktree reads tracked/indexed paths from disk (stage new files first); this is
local draft checking, not immutable revision evidence. Choose planned or actual
separately; the checker supports only paired bare .reqs/.gpt.md + .reqs/.git.md
or adjacent actual .gpt.md + .git.md. Other layouts, including one-file Rust
actualisation, still require project-specific checking. Classic retains existing
adopted sections; compact relaxes planned summary and brief sections. No automatic
migration or rewriting. Use --links scoped to limit link checks to selected pairs;
the default checks local inline Markdown links in tracked Markdown across the
repository. Exit 0 = supported checks pass, 1 = structural errors, 2 = bad input
or unavailable evidence.

--json returns definition/member locations, explicit reference edges, incoming
counts, errors, warnings and a discoverable list of Undefined comments,
absent-class dependencies and Open/Investigate mentions. Generate views on demand.
An operation with zero incoming marked references may have an external driver or
an ordinary unmarked caller. Gap mentions are leads for review, not a canonical
gap ledger, blocker decision, or semantic classifier.

Navigation checks recognise simple class-like declarations at fence top level
and direct named members, using indentation and familiar brace declarations in
Implementation fences labelled pseudoscript (or unlabelled). Multiple definitions
per heading/fence are supported. Ordinary free-form steps are unchecked. For
ambiguous shapes clarify the relevant named definition rather than invent grammar.
Named members include fields, derived views and operations; argument counts,
overloads, inheritance and types are not checked. v0.2 uses local/direct imports;
v0.3 tries unique whole-view names then exactly one local/direct-import match
for ambiguous names. Both check stale ? against the whole selected view.

The Markdown check covers inline relative links and Markdown heading fragments
outside code fences; external URLs, historical links, non-Markdown fragments,
reference-style links, HTML and custom anchors need separate checks as applicable.
It does not prove completeness of the link set, semantic coverage, authorisation,
trusted approval, task accounting, historical Origin, CI or runtime correctness.
Report those checks as pending unless actually established. Project governance
must still protect checker configuration and evaluate landing surfaces.

The 16 synthetic core fixtures passed during preparation. Historical pilot replay,
CLI testing on the actual project runner, mixed actualised layouts and trusted CI
integration are pending. The expected historical baseline is Hoard 12eddad,
v0.2/classic, 16 planned maps, 79 definitions, 113 established references and zero
unresolved dependencies; compare against independent pilot results, not just exit
status, before relying on the checker.
