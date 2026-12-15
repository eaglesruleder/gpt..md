This gpt_brief..md file defines the structure and content expectations for a Feature Brief — a concise, user- or gameplay-facing summary of a feature that serves as the QA session opener and standing context for Code and Plan.

# Feature Brief

## Purpose
A Feature Brief is a stable reference artifact, not a task document.

Its language and examples lean game/Vintage Story, but the structure fits any product domain, game or app — read *player* as *player or user*, and *gameplay loop* as the feature's core/user loop.

It captures **what a feature is and how it moves** — the core loop, the driving values, the system shape — in the most compressed form that remains immediately useful.

It is the opener for every QA session. A reader should be able to identify the feature, understand what drives it, and know what the player does with it before reading a single line of code or findings.

In the legacy two-file layout, it is the source for the feature's **git-wiki page**, persisted in the repo as `<feature>.git.md`. It is the human-facing, gameplay-facing summary — distinct from the `.gpt.md` In-Repo Doc (`gpt_brief.repo.md`), which is the lean, AI-facing implementation map. The two are siblings: `.git.md` says what the feature *is and does*; `.gpt.md` maps *how it is built*.

In the legacy layout it is produced in planning chat, lives in the solution repo, and is kept current by QA each review session.
It is consumed by QA as the session opener, by Code as standing context, and by Plan as the canonical gameplay summary.

Observed rules and risks are derived from source. The Target variant defines approved rules in adopting projects.

A Feature Brief does not change per session. It evolves when the feature's gameplay loop or system shape changes meaningfully.

---

## Authority and placement

In projects adopting the specification workflow in `gpt_env.agent_workflow.md`,
a Feature Brief uses one shared core and has one of two authorities. The tracked
path determines authority. The required `Authority` header confirms it for readers
and lint.

| Variant | Where | Status and writer |
|---|---|---|
| Target | Behaviour brief in the owning domain's `.reqs/` (e.g. `.reqs/.git.md`) | Draft, Accepted or Superseded. Plan owns intent; Code may produce drafts in Technical Composition. The human approves substantive changes. |
| Actual | The declared actualisation path, such as folder-local `.git.md` | Draft, Active or Superseded, with optional revision-bound feature evidence. QA derives and reconciles from source. |

In projects adopting the paired folder layout, `.reqs/.git.md` describes planned
behaviour and the adjacent source-folder `.git.md` describes actualised behaviour.
The companion `.reqs/.gpt.md` is the planned technical map, not a second behaviour
brief; the adjacent `.gpt.md` maps actualised implementation. See
`gpt_brief.repo.md` for the technical pair and `gpt_env.agent_workflow.md` for
approval and amendment. Drafts may evolve during composition; approved requirements
remain authoritative until amended.

Actual describes what runs, even when it diverges from the Target. Keep observed
implementation rules in the In-Repo Doc and conformance findings in QA and delivery
records. Never reconcile an approved Target to defective code. The two-file layout
uses distinct actual behaviour and implementation docs. The language-native
one-file layout follows `gpt_brief.repo.md`. The legacy template and production
guidance below continue to apply in non-adopting projects.

## Adopted opening and target clauses

Use `# Brief — <Name>` followed by a blank line and these bold-field lines in order:
`Scope`, `Domain`, `Authority`, `Status`. Target uses `Draft`, `Accepted` or
`Superseded`; Actual uses `Draft`, `Active` or `Superseded`, with the enum in
inline code. Use the common document lifecycle in `gpt_env.agent_workflow.md`.
An Active Actual describes what exists; implementation coverage and validation
are separate revision-bound evidence, not document statuses.
The classic profile requires `What it is`, `Core Loop`, `Driving Values` and
`Responsibilities`. The opt-in compact profile applies to planned Targets only; Actual retains
its classic adopted contract. In compact Targets require `What it is` and use
other headings when they carry information. Preserve every meaningful behaviour,
core flow, driving value, responsibility and acceptance obligation in the
owning clause or an explicit reference to its canonical home. Reconcile unique
information before removing a section; optional headings do not make their
substantive obligations optional. Include a central gate, output resolution
or user loop where useful; do not manufacture sections to satisfy a template. A responsibility can belong to a domain, component, role
or deliberately settled class.

Target briefs may add `Rules & Invariants`, `Relationships`, `Acceptance` and
`Decisions`. Give each external rule one canonical owner and link to it. Make
acceptance observable and name its evidence method (test, inspection, empirical
check or human gate). Mark material decisions **Confirmed**, **Delegated**,
**Investigate** or **Open**. Investigate names the question, proof criterion and
decision owner. Open names the owner and blocks only dependent work. Keep a decision once in its
owning artifact, link rather than restate it, and prefer one sentence per source
line in substantive clauses. A Confirmed decision is not document approval.
Unspecified
private implementation choices are ordinarily delegated.

Use a unique H3 heading whose entire text is a lowercase ASCII kebab-case slug
(`[a-z][a-z0-9]*(?:-[a-z0-9]+)*`) for every externally cited clause, for example
`### preserve-item-identity`. Cite it as a Markdown link to the file and fragment
(`[identity](../.reqs/item.md#preserve-item-identity)`). Resolve links relative
to the containing file against the reviewed Git tree. Keep slugs stable when prose
changes. Retarget live references when moving a clause and preserve historical ones
at their recorded revisions. No global clause IDs.

Before scoping authority transfer, reconcile the Target to its source material
with Plan and specification QA. After human transfer, maintain the Target rather
than rewriting the superseded scoping record. See `gpt_env.agent_workflow.md`.

## Scope Field

Every Feature Brief declares one of three scopes:

| Scope | Meaning | Example |
|---|---|---|
| `Domain` | A broad gameplay or system domain spanning multiple features | Farming, Agriculture, Storage |
| `Feature` | One self-contained player-facing or system-facing feature | CompostPile, Brazier, Plowland |
| `Subsystem` | A supporting technical subsystem owned by a feature or domain | CompostPile Inventory, Plowland Ticking |

Use the smallest scope that is honest. Do not scope to Domain when the work is really one Feature.

---

## Structure (legacy non-adopting projects)

```md
# Brief — <Feature Name>

**Scope:** Domain | Feature | Subsystem
**Domain:** <domain, e.g. wildfarm or oddform>
**Status:** Design `Proposed|Draft|Confirmed|Superseded` - Build `Unbuilt|Partial|Built|Retired` - Validation `Untested|Tested|Benchmarked|Gate pending|n/a`
**Status detail:** <which slice shipped, which gate is pending, which open question is owed>

---

**On the status line.** Three axes, because one field cannot answer three questions without drifting
— see `gpt_env.agent_workflow.md`. The trap it prevents is a `Confirmed` design being read as
working software. Never infer one axis from another, and be strict with Validation: `Gate pending`
names a real gate that has not been run.

---

## What it is
One line. System terms only. Not player experience language.

---

## Core Loop

```
Step → Step → Step → Step
```

Inputs: **x** (role), **y** (role), **z** (role)
Output: **result** — note what is lossy and what is recovered.

One sentence on tick cadence or timing if relevant.

---

## Driving Values

| Value | What drives it | What it does |
|---|---|---|
| ... | ... | ... |

---

## <Central Gate or Formula> — include only if the feature has one named mechanic worth surfacing
One line on what it is, then the formula or condition.

---

## <Output Resolution> — include only if processing has a meaningful split or cascade worth naming

---

## Gameplay / User Loop

| Input | Action | Reward | Risk |
|---|---|---|---|
| ... | ... | ... | ... |

---

## Responsibilities

| Owner | Owns |
|---|---|
| ... | ... |
```

---

## Section Rules

### What it is
One sentence in system terms. Not player experience language, not design rationale.

Good:
> A tick-driven organic simulation. Inputs decompose into compost over time. Four environmental axes interact to set the rate.

Bad:
> Lets players make compost to improve their soil.

### Core Loop
The happy-path flow as a single arrow chain. Then inputs and output on separate lines.
Note lossiness explicitly — what does not come back on harvest is a hard rule worth stating here.
One sentence on tick cadence if the feature is time-driven.

### Driving Values
One row per value axis. Three columns: the value name, what moves it, what it gates or affects.
Keep language close to behaviour — not design rationale.
Omit derived display values and trivial pass-throughs.

### Central Gate or Formula
Only include if the feature has one named mechanic that is the primary progression gate.
Name it explicitly. Give the formula or stall condition in one block.

### Output Resolution
Only include if the processing step has a meaningful split, cascade, or overflow rule.
One short paragraph or arrow chain. Not a full pseudocode skeleton — that lives in the In-Repo Doc.

### Gameplay / User Loop Table
One row unless interactions are genuinely distinct and mutually exclusive.
Four columns: Input, Action, Reward, Risk.
Cells may contain multiple values as line-separated entries.
This is the player/user-facing view. Keep it honest about what is always lost and what is conditional.

### Responsibilities
One row per owner. One-line ownership statement.
Not an implementation map — that lives in the In-Repo Doc.

---

## Production

In adopting projects, Plan owns Target design; Code may draft the Target from Plan's handoff in Technical Composition. QA produces the Actual independently. The legacy production guidance below applies to the legacy layout.

Feature Briefs are produced in **planning chat** using `gpt_task.plan.md` Mode B, or extracted by **QA** cold from code at the start of a review session.

When to produce one:
- when a feature has enough gameplay throughput to be worth a stable reference
- before handing off to a first implementation session in Claude Code
- when QA cold-produces one and it is worth anchoring as a standing artifact

When to update one:
- when the gameplay loop changes meaningfully
- when the driving value set changes
- when the class responsibility split changes

When not to update one:
- after a refactor that preserves gameplay behaviour
- to record rules, risks, or findings — those belong in QA output

---

## Consumption

For adopted layouts, Plan and Code use the Target as intent. Code uses Actual for
orientation. QA independently interprets behavioural requirements and, where source
exists, cold-derives Actual before comparison; follow the staged evidence passes
in `gpt_task.qa.md`. Reconcile only the declared Actual paths against source.

For legacy layouts:

**By QA** (`gpt_task.qa.md`):
- produced cold from code at session start — this is the QA opener
- reconciled against the persisted `.git.md`: divergence is a finding, and QA updates `.git.md` to match the code
- printed to chat, with the QA-specific output (ratings, verdict, findings, tests) appended after it

**By Code** (`gpt_task.code.md`):
- read as standing context before the Task Brief
- tells Code what the feature does before it reads what needs to change

**By Plan** (`gpt_task.plan.md`):
- acts as the canonical gameplay summary of what has been designed
- keeps the plan record from re-litigating settled design

---

## What Good Looks Like

- Readable in under 30 seconds
- Core Loop makes the feature immediately graspable
- Driving Values table tells you what levers the player and system are pulling
- Gameplay Loop table is honest about losses and risks
- Responsibilities table gives Code the system map without implementation detail
- Target rules are explicit where material. Actual briefs keep to observed behaviour and responsibilities.

## What Bad Looks Like

- Treats observed behaviour as approved intent or duplicates a rule owned elsewhere
- Contains implementation detail — that belongs in the In-Repo Doc
- "What it is" line uses player experience language instead of system terms
- Core Loop becomes a prose paragraph instead of a step chain
- Driving Values rows are vague or describe UI rather than mechanics
- Written once then silently drifts from what was actually built
