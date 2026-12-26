This gpt_env..md file defines the repository workflow for preparing, assigning, resuming, and reviewing work across planning chats and coding agents.

# Agent Task Workflow Environment

## Purpose
Use repository artifacts to move work between AI sessions without reconstructing prior conversations.

The workflow assumes:
- planning chats are used to develop and decompose work
- coding agents are scarce execution capacity
- repository state, not chat history, is durable context
- the task queue holds prepared work not yet assigned
- branches isolate active work

---

## Adopted specification workflow

Adopt explicitly in the project's entry document. Declare the pinned framework
revision, applicable roles and platform guidance, role-specific load order,
requirement roots, actualisation layout, delivery brief locations, runner and
commands, and governance. The legacy sections below apply to projects retaining
their existing layouts and legacy status axes. In adopted projects, use the common
document lifecycle below instead of the legacy combined status line; preserve
implementation coverage and validation as separate evidence.

**Specification** uses Domain → Feature → Subsystem. **Delivery** uses
Milestone → Epic → Task. **Validation** uses `gpt_task.qa.spec.md` for design-only scope and the
common evidence-driven `gpt_task.qa.md` procedure for source-backed or mixed scope
at specification/domain, Task, Epic and Milestone scopes, with human CR and product
gates as applicable. Owners and delivery slices may
cross-cut one another. The parent delivery brief owns child order.

### Activity-specific loading (adopted projects)

The project entry names an activity, not merely a role. Load only applicable
guidance; named sections of a mixed document suffice. Change activities explicitly.

| Activity | Required guidance (plus entry and scoped evidence) |
|---|---|
| Plan / Scoping | `gpt_task.plan.md`; adopted Target contract when consolidating intent |
| Code / Technical Composition | Technical Composition in `gpt_task.code.md`, Technical composition, Scoping consolidation and design records, and Authority and discovery here, adopted artifact sections of `gpt_brief.feature.md` and `gpt_brief.repo.md`, declared notation in `gpt_style.pseudoscript.md` |
| QA / Specification | `gpt_task.qa.spec.md`, declared notation; adopted artifact/opening sections for applicable contract checks; authority/scoping sections and scope-specific delivery gates when applicable |
| Code / Implementation | `gpt_task.code.md`, relevant task and artifact contracts, source style, applicable platform and delivery guidance |
| QA / Implementation or mixed | `gpt_task.qa.md`, relevant artifact contracts, source metrics, source style and applicable platform/delivery guidance; use specification procedure for planned portions |
| Lead / Delivery | `gpt_task.lead.md`, delivery sections here, `gpt_brief.task.md`, `gpt_env.git.md`, applicable project gates |

Design-only review does not require source metrics, platform files, executable
pseudocode conventions, Git landing procedures or legacy artifacts unless required by the specific scope. Activity routing
never waives applicable authority, amendment, discovery, or delivery acceptance
obligations. For design-only delivery scope load the Scope-specific gates section
of `gpt_task.qa.md` and the applicable delivery contract sections, not source metrics.
The entry
records framework revision, activity routing, artifact layout/profile, notation,
indexed roots, scoping authority and checker command. Existing projects retain
their pinned routing, layout and notation until explicit adoption. See
`examples/specification-entry.md` for a copyable entry fragment.

### Technical composition (optional)

A project may adopt pre-implementation Technical Composition for new domains or
substantial changes. Establish the intended source hierarchy and compose planned
behaviour and Pseudoscript maps before requiring executable source or a platform
project. The entry document declares the layout and supported Pseudoscript revision
(`gpt_style.pseudoscript.md`). Hoard-style paired domains use:

```text
<domain>/
    .reqs/.git.md   planned behaviour
    .reqs/.gpt.md   planned technical composition
    .git.md        actualised behaviour
    .gpt.md        actualised implementation
```

Both technical maps use Pseudoscript; they differ in authority, not notation.
Plan develops design and hands Code the scoped intent. Use breadth to establish
ownership, boundaries and relationships across the largest coherent agreed scope
practical in context; use depth to resolve behavioural contracts and trace complete
lifecycles through those boundaries. These are composition strategies, not mandatory
stages or separate artifact types. Prefer breadth before extensive local reconciliation
where consumers are not yet known. Revisit challenging components as their surrounding
architecture matures. Review locally when uncertainty blocks progress; use independent
holistic or focused QA according to the discovery or verification need, with human CR
and integrated reconciliation. Code/QA derive actualised maps from source. Compact artifacts remove
only redundant representation; reconcile and independently review unique meaning
before migration. Compare resolved destinations as well as structural counts. Use the maps as a compact, navigable system view;
load the applicable authority and follow relationships across scope as needed.
Do not infer runtime conformance or completeness from that view alone.

Draft `.reqs/` content may evolve freely in the design workstream. Retarget affected
live references whenever definitions are renamed or moved; retain revision-pinned
historical references. Passing structural checks never grants amendment authority. Approve the
applicable prose Target clauses, including architectural invariants, before dependent
implementation; protect the approved baseline. Keep unresolved experiments and open
choices visible. Route requirement changes during delivery through Lead and Plan to
human approval under the amendment rules below. Do not update planned maps to match
defective code or freeze illustrative private method structure as a requirement.

Structural composition checks and independent semantic review precede approval of
dependent work, using `gpt_task.qa.spec.md` for design-only scope and
`gpt_task.qa.md` for source-backed or mixed scope. Check the
integrated composition under its declared Pseudoscript revision before accepting
its PR. In v0.2/v0.3, reconcile incoming stale `?` class dependencies across the whole
indexed view when a class is established; broken imports and established `#`
references are errors. A genuine declared gap can pass structural checks but
blocks a dependent Ready task when material. No runtime proof is claimed by composition. Unadopted
projects retain their existing layouts and need not migrate their maps.

### Scoping consolidation and design records

Scoping remains exploratory intent until the owning Target is reconciled to the
applicable scoping material and the human explicitly transfers authority.
Record scope, scoping revision/paths, Target revision, approved exclusions and
remaining decisions in the design record or PR. Specification QA checks this
hop before transfer; missing or weakened rules are findings. After transfer
the Target is canonical for the explicitly transferred scope only; freeze
superseded scoping as historical evidence. Preserve untransferred intent and
material decisions, including open ones, until explicitly reconciled or excluded.
New exploration may inform an amendment, not a second live authority.
Approval and amendment protections remain unchanged.

Keep each gap once at its owning artifact: product decision as Target Open,
technical gap as map Undefined, investigation at its owner with proof criterion.
Reference canonical gaps elsewhere; create Task Briefs for dispatchable work
(including bounded investigations), not to mirror open questions. Integrate decided
behaviour, architectural outcomes and material rationale into the standing artifacts.
Retain the material review findings, dispositions, reconciliation revisions and
pending proof necessary to substantiate the gate in an existing PR or declared
review record. Conversational questions and answers are not a separate required
history; generate views rather than parallel ledgers.

### Authority and discovery

Plan owns Target design in the owning domain's `.reqs/`; in Technical Composition
Code produces draft artifacts from Plan's handoff. The human approves substantive
changes. QA owns Actual behaviour, and Code maintains the observed
implementation map with QA reconciliation. Follow project-declared actualisation
paths, including the language-native one-file option. Use the common document
lifecycle for planned and actualised artifacts. Record feature-level implementation
coverage and validation with revisions; keep execution status and acceptance gates
with their owning delivery briefs. Generate combined views. Do not infer build
coverage from the presence or status of a document.

Start from the approved Git revision and declared domain roots. Enumerate
tracked targets and applicable planned technical maps including hidden paths. For
each touched domain read applicable ancestor and local targets and follow explicit
references needed by the change. Track visited path-and-anchor or symbol pairs.
Ancestors constrain their scope. Descendants
can refine within those constraints. Contradictory confirmed clauses and missing
relevant references block dependent work. Resolve ownership explicitly. Repeat
discovery before crossing another seam and check both sides of a move. Record the
applicable set and approved revision in the Task Brief.

Propose a design amendment in a separate issue or design PR. Plan identifies
affected clauses, tasks and gates. The human approves and lands the new baseline.
Propagate it to affected epics, rediscover their obligations and reopen stale
proof. An unaffected Ready task may continue if safe. Preserve historical
citations against their original revisions.

### Backlog, dispatch and restart

Nested domain `.tasks/` directories hold pending work on main, one owner even
for cross-domain tasks. Root `./.tasks/` is the active surface for one epic and
must leave the current main tree. Use the scope and Origin contract in
`gpt_brief.task.md`. A pending brief moved into root keeps its nested identity
in the Epic's mapping. Use current paths in live Markdown links. Parent and
dependency path references can resolve through the recorded Origin mapping to
one active or disposed task, with an explicit successor when superseded.
Keep historical links pinned to their recorded revision.

Lead records selection and the pop/refinement in an activation commit on
the epic before production dispatch. Record base/head, current owner and active
work in the task and keep its applicable PR and evidence current. Reserve the affected
seams before dispatch and start with one writer. For human-supervised Draft Technical
Composition, a coherent set of tasks may be composed, reconciled and reviewed
directly on one design/epic branch without individual task PRs. Record the chosen
scope and integration mode in the existing handoff or epic; iterate in useful
batches of design questions, revisions and CR rather than fragmenting their execution.
This does not authorise runtime dispatch, amendment of approved intent or
unattended integration. Follow `gpt_env.git.md` and `gpt_brief.task.md` for
the applicable landing, Epic QA and human CR. Before epic landing, account for all removed
pending and active tasks, return unfinished work to the owning backlog where
appropriate and record dispositions in the epic. Retain proof through PR and
revision links.

Code and Lead load the selected branch, task, Read First inputs and approved
Targets before implementation, including applicable prose architectural constraints and
planned technical maps where adopted. For Draft Technical Composition, load the
agreed draft design and applicable preservation constraints instead; no approved
Target or implementation Ready gate is presumed. **QA loading exception:** stage inputs according to the evidence passes
in `gpt_task.qa.spec.md` (design only) or `gpt_task.qa.md` (source-backed/mixed).
Initially provide candidate revision, scope and artifact paths,
not task rationale, comparison content or submitted proof. Where source exists,
provide source alone for recorded cold Actual observations and labels. Where
behavioural requirements exist, provide those alone for the independent intended
model, withholding planned technical and Actual maps; reconcile applicable
untransferred scoping after recording that model. Isolate the passes in fresh
contexts if prior exposure would contaminate either model. Only after the applicable
cold observations are recorded reveal comparison artifacts, gate expectations and
proof. Design-only scopes do not require a source pass; mixed scopes retain both
independent passes. The runner must preserve staged disclosure, and separate QA
context from artifact authorship for independent approval evidence. QA may propose
corrections or prepare Code handoffs; label QA-originated design choices and
distinguish delta verification from independent design judgement.

On restart reconcile the recorded branch, base, head, owner, open PR and landed
state with Git and the host before dispatch. Finish bookkeeping for an already
landed task. A changed candidate invalidates affected evidence. Retain blockers,
attempts and next action in the task. The runner must prove isolation, staged
inputs, permissions, budgets and recovery. A role file supplies behaviour.

### Governance and Kickoff

The adopting project owns a small versioned parser/checker and trusted CI. Shared
framework tooling supplies a pilot structural checker (`tools/spec-check.mjs`,
see `tools/README.md`), pinned with project path and policy configuration. It does
not replace delivery-governance enforcement. Project-local trusted enforcement remains required. Use
the opening contracts in the brief formats. Pin supported schema and declared
paths in protected configuration. Enumerate tracked Git files, including dot
directories. Reject missing history, missing inputs and malformed data. Before
unattended Kickoff, prove these controls on the landing surfaces.

| Check | Deterministic contract |
|---|---|
| Isolation | Inspect the integrated candidate tree for a main-bound PR. Reject any tracked root `.tasks` path or descendant. Permit nested pending tasks and root task packets on task/epic branches. |
| Target and governance | Compare merge base to PR head with rename detection off. Cover root and nested `.reqs/` and project-declared governance paths. Require a current approved base and verify the integrated tree against approved target content, including deletions and moves. Gate exceptions with trusted human approval at the reviewed revision. |
| Openings and sections | Validate headers, enum ownership, scope-specific fields and required sections for Target, Actual, planned and actualised implementation maps (as adopted) and all delivery scopes at their declared paths. |
| References | Resolve required local links and scope, parent, child and dependency paths. Resolve clause fragments to unique H3 slugs. Resolve historical links and Origin against their named Git revision. Reject missing or ambiguous identities. Where Pseudoscript is adopted, resolve explicit navigation under the declared notation, including the whole-view stale-class dependency check in v0.2/v0.3; report genuine declared gaps separately from broken or stale references. Do not lint free-form expressions. |
| Accounting | Compare pending and active sets before and after the PR. Match each removal to one recorded activation or authorised disposition. Require Origin, reviewed revision, landing and evidence references where applicable. Verify the final main-bound tree as well as interim task/epic candidates. |

Run the check from a trusted definition the implementation identity cannot
change or bypass. Protect the checker, workflows, approval policy and settings.
Use protected PR paths, scoped identities and required CI and independent review
at the current candidate. Human approval authorises main landing and target or
governance amendments. Separate model contexts do not supply separate Git
credentials. The runner lacks human admin/bypass authority. Verify actual platform
capabilities. Use human landing for a supervised lap if unattended authority
cannot be enforced.

Exercise positive and negative fixtures: a source-only PR, root and nested
target changes including moves, separately authorised amendment, nested pending
on main, root active on epic and rejected on main, malformed openings, broken
links, unaccounted removals, checker changes, stale approval and unauthorised
direct pushes. Run activation, task squash and retirement through the real gate
with the intended identities. Stop unattended work on guard failures. QA judges
contract meaning, architecture and runtime outcome.

### Evidence and pilot

Composition evidence describes requirement coverage and gaps. Planned or
implemented coverage comes from task citations and observed source. Verified
conformance requires relevant current evidence at the candidate revision.
Generate views on demand. A partial claim names its extent. Preserve and Consume
do not add new coverage. Classify misses as implementation defects, target
conflicts, unauthorised design changes, stale evidence or unaccounted work as
appropriate. Human product gates remain open until exercised.

Before Kickoff, prove a clean restore/build/normal run and focused test on the
chosen runner, approve the first Target and Epic, prepare a Ready Task and name
the execution budget and human gates. For a first physical handling trial,
start with owned greybox props, run a supervised identity/lifecycle lap, then
a mixed-load epic. Interrupt after handoff and prove fresh-context restart.
Track unscheduled interventions, review time, first-pass acceptance, rework,
ownership drift, spec defects, verified evidence and restart quality. Where evaluating
the map as an agent orientation tool, use a comparable cold task with and without
the maps; distinguish recovered meaning and architectural fidelity from measured
orientation cost, source exploration, implementation quality and runtime proof.

### Worked example

A draft handling example uses `Game/Item/.reqs/lifecycle.md#stable-instance`
with H3 `stable-instance`. The target says an item retains identity from pickup
through selective release and retrieval. Item owns identity, the world owns the
authoritative location, and Carrying consumes these contracts to manage load.
Composition walks normal and repeated release and traces who commits location.
Assume the human approves this design before dispatch.

1. The handling Epic selects pending `Game/Item/.tasks/selective-release.md`.
   Lead moves it to `.tasks/handling--selective-release.md`, records Origin,
   the pre-pop base, mapping and activation commit, and adjusts relative links.
   The Task claims Partial for stable-instance, covering two props and selective
   shelf release. Death and delivery remain for later work.
2. Code connects acquire and release through ordinary controls. Handoff records
   the head, ordinary launch and the starting and ending IDs for two props.
   QA cold-reads the candidate and records actual flow before the target arrives.
3. QA finds that release instantiates a replacement ID. It records Contradicted
   and reconciles the Actual to show the observed flow. Lead returns the defect
   to Code. If preserving identity would require revising approved ownership,
   Plan proposes a separate amendment and the human decides. The target survives
   either path. After a fix, QA checks IDs and repeated release at the new head.
4. Lead squash-lands the accepted Task PR on the Epic and records the reviewed
   head, landing SHA and evidence. After retirement and integrated Epic QA, the
   human gets the PR, normal launch steps and a play gate for visible load,
   contact legibility and deliberate placement. Human CR owns main landing.
   The root task leaves the landing tree and its disposition remains traceable.

## Legacy artifact chain

```text
Project Summary
  -> Feature Brief — what the feature is and does
  -> In-Repo Doc — how the current feature is built
  -> Task Brief — what one bounded change must accomplish
  -> Branch — implementation, proof, and handoff
```

Do not use stable Feature Briefs or In-Repo Docs as progress logs. Temporary execution state belongs in the Task Brief.

### Milestones and pipelines

Two optional tiers slot into that chain when a project is large enough to need them. Adopt either
only when it is carrying weight; a project with one work stream needs neither.

**Milestone** — a bounded outcome that several Task Briefs add up to. It sits between the Feature
Brief and the Task Brief, and it owns two things nothing else can:

```text
Project Summary
  -> Pipeline        — one independent work stream, with its own milestone sequence
     -> Milestone    — one bounded outcome; owns the task ORDER and the acceptance gate
        -> Task Brief
           -> Branch
```

- **The task order.** Sequence belongs to the milestone, not to filenames and not to an ID. A brief
  is identified by its slug; the milestone's task table is what puts it in order. Resequencing then
  never renames a file or breaks an inbound link.
- **The honest scope record.** A milestone lists what shipped *without* a brief as well as what
  shipped with one. Most projects adopt the brief-per-change convention partway through; pretending
  otherwise leaves the early work invisible. Record those arcs, name where they *are* documented,
  and mark the list as history rather than a backlog of briefs to write retroactively.

**A milestone may be written retrospectively.** When substantial work has shipped that no milestone
directed — common when one pipeline's needs pull another's substrate along with it — record it as a
milestone marked *retrospective*, with **no acceptance criteria**. It gated nothing, and inventing
criteria after the fact fabricates a contract that never existed, exactly as a reconstructed task
brief would. Its job is to give the work a home, state what the planned milestones now inherit, and
stop the next reader concluding nothing has happened since the last real milestone.

**Pipeline** — an independent work stream (renderer / simulation / UI / game; or service / client /
infrastructure) with its own milestone sequence, task queue and standing design. Milestone numbers
are pipeline-local, so always cite them qualified — `Renderer / M2`, never a bare `M2`.

Adopt pipelines when work streams genuinely progress independently. The cost is real: every
milestone reference must be qualified, and one canonical owner per design doc has to be enforced by
hand.

**A milestone is not a Feature Brief.** The Feature Brief says what a thing is; the milestone says
which bounded outcome a set of changes is chasing, and when it is done.

### Documentation kinds

Standing design docs benefit from a **kind prefix** in the filename once a project has more than a
handful. The prefix is a contract, not a label: it sets what the header must carry and how a reader
should treat the doc.

| Prefix | Means | Header must carry |
|---|---|---|
| `feature.` | one bounded subsystem | the **rule** that must hold |
| `layer.` | cross-cutting design decomposing onto several subsystems | **which** features it lands on |
| `research.` | uncommitted direction | a **graduation or expiry** condition |
| `concept.` | setting, premise, canon | that it is **not scope** |

`research.` and `concept.` are separate because their failure modes are opposite: research risks
never being built, concept risks being mistaken for committed work.

A kind change is a rename. That is acceptable precisely because a kind change is rare and worth
being loud about — unlike task order, which changes routinely and therefore lives in the milestone
rather than in a filename.

### Common document lifecycle (adopted specification workflow)

Use one vocabulary for planned behaviour, planned technical composition, actualised
behaviour and actualised implementation, including declared one-file layouts.

| Status | Meaning | Applicable authority |
|---|---|---|
| `Draft` | Being developed or reconciled; not yet accepted or current. | Target or Actual |
| `Accepted` | Approved intended design at its governed revision. | Target |
| `Active` | Current, source-grounded account, reconciled by its owner. | Actual |
| `Superseded` | Replaced; no longer the current document. | Target or Actual |

Use a single inline-code enum in `**Status:**`. Planned maps become Accepted
through the design approval process; Actual becomes Active when reconciled against
source. A Draft amendment does not revoke an already approved revision. Do not create
Actual maps for unbuilt designs; an Active Actual may truthfully describe an incomplete
implementation. Record coverage against approved clauses and validation as separate
revision-bound QA evidence, including pending named gates. Never infer implementation
completion or runtime proof from document status. Delivery brief status remains owned
by `gpt_brief.task.md`. Generate roll-ups instead of copying status or evidence.

### Status has three axes (legacy non-adopting projects)

A single `Status:` field answers three different questions at once, and they drift apart. Design
docs state status on three independent axes:

```text
**Status:** Design `Confirmed` - Build `Partial` - Validation `Gate pending`
```

| Axis | Asks | Values |
|---|---|---|
| **Design** | is the *intent* settled? | `Proposed` / `Draft` / `Confirmed` / `Superseded` |
| **Build** | what exists in code? | `Unbuilt` / `Partial` / `Built` / `Retired` |
| **Validation** | what *proves* it works? | `Untested` / `Tested` / `Benchmarked` / `Gate pending` / `n/a` |

**Never infer one axis from another.** A `Confirmed` design may be `Unbuilt`; a `Built` subsystem may
be `Untested`; a `Draft` design may be `Partial` in code because a slice shipped ahead of the
writing. That inference is the failure this exists to prevent — most often as a `Confirmed` design
read as working software.

**Validation is the axis that gets skipped**, so be strict with it. `Gate pending` means a *named*
gate exists and has not been run — name it. It is a debt with an address, not a synonym for
"probably fine". `n/a` is honest for a `concept.` doc, or a `research.` doc whose graduation
condition *is* its proof criterion.

Carry the prose the axes cannot on a companion `**Status detail:**` line: which slice shipped, which
gate is pending, which open question is owed. Axes are for scanning and grepping; the detail is for
reading.

Milestones keep a single status (`Planned` / `Active` / `Complete`) — a milestone is a bounded
outcome, not a design, and its acceptance criteria already carry validation.

### Where implementation lives

A standing design doc never describes how the current code works. Three tiers, and the boundary
between them is what stops the same content existing in three places and drifting:

```text
in-language file header   why THIS FILE is shaped this way   per file, checked by the toolchain
In-Repo Doc               how the live subsystem works NOW   per subsystem, beside the code
Feature Brief / design    what it is and what it should do   per concept, tracks intent
```

**Dead ends split the same way.** An implementation dead end — a formula that failed, a cache key
that thrashed, an API that could not carry the shape — follows the code. A design dead end — an
architecture that was built and removed — stays in the design doc. Both must be written down; only
their address differs.

Where the language already provides the first tier well enough to serve AI readers too, a separate
AI-facing implementation doc is redundant. See `gpt_brief.repo.md`.

---

## Work Surfaces

### Planning chat
Use for design, decomposition, scope boundaries, acceptance criteria, Task Brief authoring, and review of agent output.

Planning is complete only when another agent can act without the original conversation.

### Heavy coding agent
Prefer for broad repository discovery, cross-system changes, architectural refactors, and long diagnose-build-test loops.

### Light coding agent
Prefer for bounded patches, isolated fixes, targeted tests, documentation reconciliation, and parallel work with a clear seam.

Routing is advisory. Task shape decides the agent.

---

## Task Queue

Ready but inactive Task Briefs live in the repository, in one declared location. Two layouts work;
pick one per project and say which in the project's own documentation.

**Flat queue** — the default, and correct for a project with one work stream:

```text
.tasks/<slug>.md
.tasks/renderer-width-perspective.md
```

**Pipeline-local queue** — when the project uses pipelines, file each brief with the work stream
that owns the change:

```text
docs/<NN>-<pipeline>/tasks/<slug>.md
docs/01-renderer/tasks/entity-representation-lod.md
```

The queue is project-owned repository content. Do not place it under IDE metadata folders such as
`.idea/`.

**The filename is the task's identity.** A slug is already unique within its folder and is what
every inbound link uses; a parallel ID sequence adds an allocator to maintain, a second thing to
renumber, and a collision to discover later. Use IDs only where an external system already imposes
them — a tracker, a ticketing tool — and then treat that ID as a foreign key, not as the order.

Do not create a branch merely to hold a queued brief. Create the branch when dispatching the task
unless it already contains useful isolated state such as exploratory commits, scaffolding,
task-specific documentation, or a deliberately frozen base.

---

## Task Lifecycle

```text
Draft -> Ready in queue -> Activated on branch -> In Progress -> Review -> Complete
                                                       \-> Blocked / Returned
```

`gpt_brief.task.md` owns the status vocabulary and the `Ready` gate; this file does not restate
them. The one workflow consequence: **do not dispatch a brief that is not `Ready`.** An unready
brief consumes execution capacity to rediscover what planning should have settled.

---

## Branch Activation

When dispatching a ready task:
1. confirm the correct base branch and dependencies
2. create a dedicated branch
3. keep the active Task Brief on that branch
4. record branch, base, status, and suggested agent
5. execute from repository evidence

Recommended branch name:

```text
agent/<slug>
```

Follow an established repository convention where one exists.

Do not activate parallel branches that mutate the same ownership seam unless dependency and merge order are explicit.

---

## Session Start Contract

An execution agent must:
1. confirm repository and branch
2. read the active Task Brief
3. read every item under `Read First`
4. inspect named source areas before accepting implementation assumptions
5. compare branch state with the recorded handoff
6. continue from repository evidence, not presumed chat history

A prepared task should support a minimal dispatch prompt:

> Check out `<branch>`, read the Task Brief, and execute it.

If that is insufficient, the work packet is not restart-safe.

---

## Execution Rules

### Repository evidence overrides assumptions
When code contradicts the Task Brief, record the discovered state and update the brief. Preserve the objective unless the discovery materially invalidates its scope or intended behaviour.

Do not silently implement against a known-false premise.

### Preserve boundaries
Do not use a bounded task as permission for adjacent redesign. Record worthwhile adjacent work as a new queued brief unless required by the current acceptance criteria.

### Keep the active brief current
Update it for material dependencies, invalidated assumptions, blockers, changed acceptance tests, and follow-up work that must survive the session. Do not turn it into a chronological diary.

### Reconcile standing docs
- update the Feature Brief when behaviour or the feature loop changes
- update the In-Repo Doc when ownership, state, rules, or implementation shape changes
- update the Project Summary only when navigation, status, size, or priority changes
- update the Milestone when a task lands, when its scope or acceptance moves, or when an arc ships
  without a brief

**Live status has exactly one owner, and secondary documents point at it — never restate it.**
A status line copied into an index, a front page or a parent document is a second copy that will
drift, and the copy is usually the one a newcomer reads first. If a roll-up is genuinely wanted,
**generate it** rather than storing it.

Two reconciliations are routinely missed and are worth naming:

- **A `Status:` line that has gone stale is a defect.** An Active Actual that no longer reflects
  source, or a legacy design doc saying "unbuilt" about something that shipped, misleads readers.
  Check the status and evidence of every doc a change touches, not only its body.
- **Durable knowledge must not be left in a Task Brief.** A brief that accumulated architecture — a
  layer split, a version-lane rule, a dead end — has that content reconciled out into the design doc
  or In-Repo Doc that owns it before the task is considered done. The brief keeps the execution
  record; the standing doc keeps the rule.

---

## Documentation Linting

Past a few dozen documents, consistency stops being maintainable by human vigilance. The failures
are mechanical and so are the checks. Automate at least:

- **local links resolve** — across *every* tracked document, with missing binary assets reported
  separately from broken document links;
- **exactly one top-level heading** per file;
- **required header fields present and valid** — the kind, the applicable document status or legacy axes, and whatever else the
  project's conventions declare mandatory;
- **the checker exits non-zero**, so it can gate a merge rather than being run when someone
  remembers.

**Generate roll-ups; never store them.** Summarise document lifecycle statuses, revision-bound
implementation coverage and outstanding validation gates from their owning artifacts. In legacy
projects, generate counts per status axis. Do not infer build coverage from document status.
A stored copy of live status or evidence can drift.

**A cold read is worth buying periodically.** Export the documentation corpus and have a reader with
no prior context assess it. They will find the things familiarity hides — most reliably, a stale
front page, because the people who maintain the deep documents rarely re-read the entry point.

---

## Completion Handoff

Before stopping, record in the Task Brief:
- current status
- implementation summary
- files or systems changed
- validation run and result
- acceptance criteria state
- standing docs updated or intentionally unchanged
- blockers, risks, and follow-up tasks
- exact next action when incomplete

A chat summary may accompany this, but it is not the durable handoff.

---

## Review Contract

Review against:
1. Task Brief objective and boundaries
2. acceptance criteria
3. tests and build output
4. Feature Brief behaviour
5. In-Repo Doc rules and shape
6. conventions in the touched area

Classify misses as:
- implementation defect
- Task Brief defect
- standing-doc drift
- scope breach
- environment or tooling failure

Persist actionable findings in the branch Task Brief or a new queued brief, not only in review chat.

---

## Failure Modes

### Conversation summary masquerading as a Task Brief
Long rationale, weak required changes, no proof of completion.

### Empty branch backlog
Many stale branches exist only to hold notes. Keep inactive work in the queue and branch at dispatch.

### Agent-specific task design
The brief depends on one model's habits. Define repository evidence, behaviour, constraints, and proof instead.

### Stable docs used as session logs
Temporary findings pollute Feature Briefs or In-Repo Docs. Move them to the Task Brief.

### Completion reported only in chat
Later sessions cannot determine what passed or remains. Update the branch artifact before stopping.

### An ID sequence with no allocator
Two briefs get the same number, or a brief is filed `Unassigned`, and cross-references silently
point at the wrong task. The sequence is the problem, not the discipline: an identifier a human must
allocate by remembering will eventually be allocated twice. Let the filename carry identity.

### Milestone numbers that outlive their milestone
Commit and PR titles carry the numbering that was current when they were written. After any
resequencing or split, that history no longer resolves against the docs. Keep a small old-to-new
map in the pipeline or project index; without it every historical PR title becomes unreadable.

### A design doc describing the live code
The design doc and the In-Repo Doc drift into the same subject, then disagree, and a reader has no
way to tell which is current. Split on the tier boundary: intent above, implementation beside the
code.

### A checker that covers a subset while claiming completeness
A link checker hardcoded to a few directories reports "0 broken links" over a broken front page, and
is *worse than no checker* because it converts an unknown into a false assurance. Enumerate the
corpus from the source of truth — the version-control file list — never from a hand-maintained set
of paths.

### Status copied onto the front page
The entry document restates pipeline or milestone status, drifts, and becomes the least trustworthy
page in the repository while being the first one anybody opens. Point at the owner instead.

### A numbering system with no noun
Two independent sequences of small integers — backlog groups and engine domains, sprints and
milestones — get cited as bare numbers, and eventually disagree: *Group 6* means one thing, *Epic 6*
another. Name the things and cite the name. Numbers earn their place only where they carry sequence
that genuinely matters.

### An unrunnable acceptance criterion
"Manual visual pass", "verified by inspection", "looks correct" — named as a gate, never defined, so
the work can never be closed, only asserted. Either write down what to look at and what failure
looks like, or drop the criterion. A checklist is usually enough; a procedure is usually ceremony.

---

## What Good Looks Like

- planning capacity continuously produces bounded work packets
- coding capacity begins with context and proof criteria already prepared
- agent or context resets require no reconstruction from old chats
- the task queue remains a dispatch queue rather than a speculative branch forest
- every active branch has one objective and one completion contract
- implementation findings survive in repository artifacts
- every milestone can state what shipped under it, including the parts that shipped without a brief
- a resequence renames nothing
- standing docs and their `Status:` lines still describe the code
- documentation consistency is enforced mechanically, not by anyone remembering
- the entry document is the most reliable page, not the least
