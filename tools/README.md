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
adopted sections; compact relaxes planned summary and brief sections. Compact applies to planned maps and Targets only; Actual retains the classic
contract. No automatic migration or rewriting. Use --links scoped to limit link checks to selected pairs;
the default checks local inline Markdown links in tracked Markdown across the
repository. Exit 0 = supported checks pass, 1 = structural errors, 2 = bad input
or unavailable evidence.

--json returns definition/member locations, explicit reference edges, incoming
counts, errors, warnings and a discoverable list of Undefined comments,
absent-class dependencies and Open/Investigate mentions. Generate views on demand.
An operation with zero incoming marked references may have an external driver or
an ordinary unmarked caller; preserve such meaningful relationships in the map. Gap mentions are leads for review, not a canonical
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

## Revision comparison

Use `--compare <prior-reviewed-revision>` with the normal candidate invocation
to compare resolved explicit relationships and local inline Markdown links.
For a notation or profile migration, supply `--base-version 0.2` and/or
`--base-profile classic` if they differ from the candidate. Example:

```sh
node <framework>/tools/spec-check.mjs --repo . --root Game --view planned --version 0.3 --profile compact --worktree --compare de7b991 --base-version 0.2 --base-profile classic --json
```

The comparison groups explicit uses by source path, owning definition and symbol,
and Markdown links by source path and label. It compares destination identities
and multiplicity rather than line offsets. It surfaces added, removed, changed
destinations and counts, including unchanged callers redirected by a new
definition/import. Treat these as review leads, not automatically defects.
Renames/moves can appear as added/removed uses. A source move, changed owner or
label cannot always be matched as the same use; human review still compares
meaning, unmarked calls and obligations. A comparison with structural errors in
either view is incomplete and returns exit 1. Legitimate relationship changes
are not structural errors. Record their disposition in QA. The comparison
cannot establish that prose compaction preserved unique information.

## Pilot evidence

The initial checker core passed 16 synthetic positive/negative fixtures. It was
then executed against the complete historical Hoard Markdown trees reconstructed
from revision-pinned comparison patches (all added-line counts checked) and
directly retrieved remaining documents. Both v0.2 and v0.3 with the classic
profile returned these identical results:

| Hoard candidate | Maps | Definitions | Established refs | Local inline links | Errors |
|---|---:|---:|---:|---:|---:|
| 12eddad | 16 | 79 | 113 | 504 | 0 |
| 51bf409 | 17 | 82 | 124 | 545 | 0 |
| de7b991 | 17 | 84 | 131 | 551 | 0 |

All three have zero absent-class dependencies and zero warnings; the reference
and link counts reproduce the independent author/QA pilot reports. Gap discovery
on de7b991 reports 151 locations (mentions and comments, not 151 unique blockers).
An additional in-memory v0.3/compact trial removed all 57 imports and the planned
map Lifecycle/Rules summaries from de7b991; all 131 references and 551 links
still resolved with zero errors. No Hoard files or Gitlinks were changed.

The semantic-preservation follow-up passed all 23 synthetic fixtures, including
a silent v0.3 retarget between two structurally clean indexes, unchanged line
moves, link retargets, reference multiplicity, and Actual-profile preservation.
The de7b991 in-memory migration was replayed with the new comparator: all 131
explicit uses and 551 local links retained their resolved destinations and
multiplicities; the comparison was complete with zero changes. No claim is made
that the deleted prose contained no unique meaning: that requires independent
semantic migration review before adoption.

These are checker-core results, not an independent semantic QA, a production
linker guarantee, or a test of the Node/Git CLI against a local checkout.
The actual runner CLI test, additional real-world declaration shapes, larger
and mixed actualised layouts, and trusted CI integration remain pending.
Before project adoption run the pinned checker and its fixtures on the project
runner; compare the counts as well as the exit code. Retain project-specific
checks for unsupported contracts and layouts.
