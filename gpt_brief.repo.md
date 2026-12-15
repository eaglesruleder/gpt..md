This gpt_brief..md file defines the structure and content expectations for an In-Repo Doc — a compact, durable `.gpt.md` file that lives inside a feature's source folder and serves as the primary reference for both human readers and AI sessions.

# In-Repo Doc

## Purpose
An In-Repo Doc is a standing folder artifact, not a task document or transient planning record. In adopting projects it can describe planned or actualised software structure.

Its examples are Vintage Story-flavoured (C#, engine ticks), but the structure fits any product domain, game or app — read *player* as *player or user*.

It captures **what a domain, feature or subsystem is and how it is structured** in the most compressed form that remains useful — a tight summary followed by a technical map. Planned maps express intended software; actualised maps reflect source.

It sits between a Feature Brief and the source code itself:
- more concrete than a Feature Brief
- far denser than prose documentation
- grounded in agreed intent for planned maps, in source for actualised maps

It lives in the feature's source folder in the repo. **The extension depends on what the language already gives you**, and the two layouts are not interchangeable:

- **Two files** — `<feature>.gpt.md` is the AI-facing implementation map, sibling to `<feature>.git.md`, the human/wiki-facing Feature Brief (`gpt_brief.feature.md`). `.gpt.md` maps *how it is built*; `.git.md` says what it *is and does*. Use this where the language offers no first-class place for per-file rationale.
- **One file** — `<feature>.git.md` is the In-Repo Doc and takes every live-system definition, while the language's own file headers carry the per-file rationale and the Feature Brief lives with the project's standing design rather than in the source folder. **Rust is the worked case:** `//!` module headers are already the AI-facing per-file map, rustdoc renders and link-checks them, and a `.gpt.md` beside them would be a third unverified copy. See `gpt_style.rust.md`.

Give each kind of live description one owner. In the two-file layout, the Feature
Brief owns observed behaviour and this map owns implementation shape. Adopting Unity
projects use the bare names `.git.md` and `.gpt.md`. In either layout, link to the
applicable Target. Record observed rules, state transfers, implemented delegated
decisions and significant implementation dead ends here. An observed defect remains
a defect when the map accurately describes it.
It is consumed by Code as cheap standing context, by QA as the implementation-shape reference, and by humans browsing the folder.

Target compression is **80–90% pseudocode, 10–20% prose** — compact enough to be cheap AI context and fast human orientation, not a substitute for reading the code but a reliable map of it.

An actualised In-Repo Doc evolves when the feature's mechanics or implementation shape change meaningfully. Code is its primary updater; QA reconciles it against source (see `gpt_task.qa.md`). Planned maps evolve through the design lifecycle below.

---

## Planned and actualised maps

Projects may explicitly adopt Pseudoscript (`gpt_style.pseudoscript.md`) for both
maps. In the paired layout, paths distinguish their authority:

| Path relative to the owning domain | Role |
|---|---|
| `.reqs/.git.md` | Planned behaviour (Target Feature Brief) |
| `.reqs/.gpt.md` | Planned technical composition, produced by Code from Plan's design |
| `.git.md` | Actualised behaviour, derived by QA |
| `.gpt.md` | Actualised implementation map, maintained by Code and reconciled by QA |

The planned map describes candidate types, state ownership, boundaries, operations
and relationships before implementation exists. It may deliberately leave local
behaviour, experiments and dependencies unresolved. The actualised map describes
source as it exists, including genuine gaps; it must not silently inherit planned
behaviour. Both technical maps use the same Pseudoscript notation. For a language-native
one-file actualisation layout, retain the declared actual map path and use the same
notation in its implementation section if adopted.

The maps should be dense enough that an agent can load all relevant technical
maps across a domain or dependency scope and understand the system before opening
source. Aim for roughly one tenth of the equivalent source-reading token cost
where practical; this is an aspiration, not a coverage or correctness metric.
Follow explicit relationships, then inspect source at the affected seams. Neither
map replaces source inspection for implementation or independent QA.

Approved prose Target clauses define requirements, including binding architectural
invariants. Pseudoscript describes design and supports early software-quality review;
its symbols, signatures and private structure are not independently contractual.
Code may choose better implementations within approved boundaries; changes to
protected requirements go through Lead and Plan.
Retain planned maps as the governed design baseline, not as a second copy of actual
source. Renames and moves reconcile affected incoming and outgoing live links;
permission to change the planned map depends on its lifecycle and approval status,
not whether the linker passes. See `gpt_env.agent_workflow.md`.

## Opening contract

For lint, require the title `# Doc — <Name>`, a blank line, then the bold fields
`Scope`, `Domain`, `Status` in order and H2 `Summary` and `Implementation`.
The path determines the variant. The classic profile retains the structure below.
For planned maps under the opt-in compact profile, Summary requires Goal; State
may be omitted only when its meaningful information is evident from definitions
or linked canonical clauses. Lifecycle and Rules are not required
and should not duplicate behavioural clauses or the map. Actualised maps retain
their existing contract, including declared one-file layouts.

| Field | Planned | Actualised |
|---|---|---|
| Scope | Domain, Feature or Subsystem | Domain, Feature or Subsystem |
| Status | `Draft`, `Accepted` or `Superseded` | `Draft`, `Active` or `Superseded` |
| Goal | Intended responsibility | Observed responsibility |
| Lifecycle | Classic profile; optional in compact | Observed flow |
| Rules | Classic profile; link owning Target in compact | Observed rules and constraints |
| State | Prospective state; optional in compact | Observed state |
| Implementation | Planned Pseudoscript | Source-grounded Pseudoscript |

Use the common document lifecycle in `gpt_env.agent_workflow.md`, e.g.
`**Status:** Draft`, with the enum in inline code. Status describes the document,
not implementation coverage or validation. An Active map may accurately describe
source that fulfils only part of Target. For unadopted legacy layouts retain their
existing Feature/Subsystem scope, status and pseudocode convention until explicit
adoption. Keep trivial domains compact.

## Structure

Classic template below; compact planned maps omit Lifecycle and Rules by default,
and State when definitions suffice. Group definitions naturally, including multiple
under one heading or in one fence. Generate incoming marked references rather
than duplicate them manually. Retain meaningful caller, callback, scheduler,
input and dynamic-dispatch relationships not recoverable from the index. Before
removing any summary, reconcile unique constraints, ownership, state and normal
or interrupted lifecycle information into the canonical Target or technical map.
Remove duplicate representation, not unique information. Retain explanatory prose
when it communicates otherwise missing meaning.

```md
# Doc — <Feature Name>

**Scope:** Domain | Feature | Subsystem
**Domain:** <owning domain>
**Status:** `Draft`

---

## Summary

**Goal:** One sentence. Intended or observed responsibility in functional or mechanical system terms.

**Lifecycle:**
1. <player or system action>
2. <next step>
3. ...

**Rules:**
- <intended rule for planned maps / observed rule for actualised maps>
- <hard constraint>
- ...

**State:** `Stored: x, y, z — Derived: a, b — Persisted: on save`

---

## Implementation

### DefinitionName
One line — what this definition owns or is responsible for.

```
MethodName() — one-line purpose if not obvious from name
  #region step description
  #region step description
  #region step description

MethodName()
  #region step description
  #region step description
```

### AnotherDefinition
...

---
```

---

## Summary Section Rules

### Goal
One sentence in system terms. Not player experience language, not design rationale.

Good:
> Converts organic inputs into compost over time, driven by nutrition, moisture, and aeration values.

Bad:
> Lets players make compost to improve soil and feel like a real farmer.

### Lifecycle
The happy-path interaction sequence. 4–7 steps maximum.
Write in terse imperative form — player or system action per line.
Do not describe internal mechanics here — that belongs in the Implementation body.

```
1. Place block
2. Fill inputs — browns, inoculum, nutrition source
3. Maintain moisture
4. Wait — tick progression runs while moisture in band
5. Turn — dig with shovel to restore aeration
6. Harvest — shovel when ready, resets pile state
```

Bad: prose paragraph describing the same sequence. Terse steps only.

### Rules
3–6 bullets. Constraint language only.
For planned maps record intended constraints and distinguish unsettled choices. For
actualised maps record what source enforces; cite the Target for approved constraints.
One rule per bullet. No elaboration.

### State
One line. Three categories at most: Stored, Derived, Persisted.
Omit Persisted if everything stored is always persisted.

---

## Implementation Section Rules

### Named definitions
Use meaningful names for types, components, traits, operations and state, not just
classes. Group related definitions at the owning scope; use headings where helpful.
Add a one-line purpose when the name alone is ambiguous.

### Operation entries
For Pseudoscript adoption follow `gpt_style.pseudoscript.md`: express definitions,
relationships and behavioural steps compactly, with gaps explicit in planned maps.
For legacy maps use applied pseudocode skeletons. In both cases follow the
region-step conventions in `gpt_style.pseudocode.md`:
- region labels describe behaviour steps, not code fragments
- prefer: require → resolve → apply → return
- one region per meaningful step

Add a one-line purpose note after the method name only when the name alone is ambiguous.

Use `// Intent:` annotations alongside a skeleton or region for non-obvious rules, invariants, or operator choices that fall outside region labels but would be easy to accidentally break.

```
Update()
  // Intent: | not || — both UpdateState and ProcessCompost must always run
  #region require fully loaded chunk
  #region run UpdateState and ProcessCompost
```

Omit trivial getters, setters, and pass-through methods unless they carry a non-obvious rule.

Group methods by their natural region grouping if the class uses `#region` sections:
```
### BECompostpile

// #region Tick
OnGameTick()
  #region require server side
  #region accumulate delta
  #region require threshold reached
  #region run progression step

// #region Input
TryAddNutrition()
  #region require nutrition props
  #region cap by nutrition room
  #region resolve nutrition per input
  #region apply nutrition gain
  #region return consumed qty
```

Use `// #region` comment markers to show file-level region grouping without breaking the doc's own markdown.

---

## Production

Plan develops the intent and hands the requested composition to Code. Code produces
the planned map in Technical Composition mode (`gpt_task.code.md`), including
before source exists. Actualised maps are produced from source by Code or
reconciled by QA. The following production guidance concerns actualised maps.

**Filename convention:** bare `.gpt.md` for adopting Unity projects, otherwise `<feature>.gpt.md` — or `<feature>.git.md` under the one-file layout above — placed in the feature's source folder.
Use the feature name, not the class name — `compostpile.gpt.md`, not `BECompostpile.gpt.md`.
If a subsystem warrants its own doc, use `<feature>.<subsystem>.gpt.md`.

When to produce one:
- when a feature has completed its first working implementation
- when a feature is complex enough that future sessions would benefit from a map of the code
- when QA or Code sessions repeatedly need to re-orient to the same implementation

When to update one:
- when a mechanic loop changes meaningfully
- when a class is added, split, or removed
- when a hard rule is changed by design decision

When not to update one:
- after a refactor that preserves all behaviour — update only if the pseudocode shape changed
- to record bugs or change history — those belong in issue tracking

---

## Consumption

**By Code** (`gpt_task.code.md`):
- read at session start alongside the Task Brief as cheap orientation context
- gives Code the implementation map before it opens any files
- reduces the need to scan unfamiliar code before making changes

**By QA** (`gpt_task.qa.md`):
- reveal the planned map after independent behavioural interpretation; assess design coherence
- reveal the actualised map after cold source observation; check shape, rules and drift
- follow the staged evidence passes in `gpt_task.qa.md`; reconcile Actual only against source

**By Plan** (`gpt_task.plan.md`):
- read when planning changes to an existing feature to understand current implementation scope
- helps Plan avoid re-litigating what is already built

**By humans browsing the repo:**
- primary orientation artifact for anyone unfamiliar with the feature
- should be readable without opening any source files

---

## Example — compostpile.gpt.md (partial, legacy layout)

```md
# Doc — CompostPile

**Scope:** Feature
**Domain:** wildfarm
**Status:** Active

---

## Summary

**Goal:** Converts organic inputs into compost over time, driven by nutrition, moisture, and aeration values.

**Lifecycle:**
1. Place block
2. Fill inputs — browns, inoculum, nutrition source
3. Maintain moisture
4. Wait — tick progression runs while moisture in band
5. Turn — dig with shovel to restore aeration
6. Harvest — shovel when ready, resets pile state

**Rules:**
- Output room checked before any mutation
- Progression stalls outside moisture band
- Aeration resets to zero on harvest
- Nutrition clamped between 0 and maxNutrition

**State:** `Stored: nutrition, moisture, aeration, tickAccumulator — Derived: conversionRate, outputRoom, progressFraction`

---

## Implementation

### BECompostpile
Owns pile state and drives tick progression.

// #region Tick
OnGameTick()
  #region require server side
  #region accumulate delta
  #region require threshold reached
  #region run progression step

// #region Input
TryAddNutrition()
  #region require nutrition props
  #region cap by nutrition room
  #region resolve nutrition per input
  #region apply nutrition gain
  #region return consumed qty

// #region Harvest
TryHarvest()
  #region require ready state
  #region drop output stack
  #region reset pile state
  #region mark dirty

### CompostpileInventory
Manages input slots and acceptance rules.

TryAdd()
  #region require valid item type
  #region require slot room
  #region apply to slot
  #region mark dirty
```

---



## What Good Looks Like

- Summary section readable in under 15 seconds
- Lifecycle makes the feature immediately graspable before reading any code
- Rules are concrete enough for QA to check a change against
- Planned Pseudoscript represents the intended structure and declares gaps; actualised maps reflect source
- A new session can orient from this doc without reading full source files
- Total doc fits in low token count — stays cheap as context

## What Bad Looks Like

- Summary creeps into design rationale or player experience language
- Lifecycle becomes a prose paragraph instead of terse steps
- Pseudocode skeletons are too vague to distinguish what each method actually does
- Implementation section lists every method including trivial ones — becomes noise
- An actualised map drifts silently from source, or a planned map is silently changed to match source
- Prose explanations replace region skeletons where pseudocode would be denser and clearer
- Transcribes exact tokens the reader will grep — line numbers, serialization keys, index notation — instead of staying a behavioural map
