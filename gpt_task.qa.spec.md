# Specification QA

Review prospective software architecture, not executable conformance. Work
against a named candidate and the intended scope/maturity. Use the declared
Pseudoscript revision and project artifact contract. No source metrics, platform
files or legacy templates are required for design-only scope. Load applicable
delivery gates only when the review includes a Task, Epic or Milestone.
For mixed/source-backed work use `gpt_task.qa.md` for the source evidence passes.

## Evidence passes

1. **Discover:** record revision, scope, declared roots, artifact paths, scoping
   authority and identity of the applicable acceptance gate. Withhold its detailed
   expectations, submitted proof, approved comparison baseline and maps until
   the relevant later pass;
   do not mistake document presence for coverage.
2. **Interpret:** derive and record the intended model from Targets alone,
   before opening technical maps or the author's rationale. Reconcile the
   applicable original scoping material before authority transfer: identify
   omitted, weakened or conflicting intent. After human transfer the Target is
   canonical; historical scoping is evidence, not a competing requirement.
3. **Compare:** reveal planned maps. Assess each applicable obligation as Met,
   Partial, Missing, Contradicted, Unproven or Out of scope. Maintain evidence
   traceability, without requiring a full obligation table in the human report.
4. **Compose:** trace across owners and consumers, normal and interrupted
   transitions, restoration, and observable acceptance. Assess state ownership,
   single source of truth, hidden policy, coupling and whether abstractions earn
   their existence. Challenge duplication and unnecessary structure; do not
   demand formal syntax, exact private APIs or speculative execution mechanisms.
   In particular ask:
   - Does each material operation have a caller or named driver?
   - Do multi-step effects remain coherent when interrupted or reconstructed?
   - Is each applicable brief rule represented in the composition?
5. **Verify:** reveal the gate expectations, submitted evidence and applicable
   approved baseline. Resolve the binding clauses at that exact revision. If
   they differ from those interpreted in pass 2, independently derive the
   intended model from that baseline before assessing compatibility or
   conformance; use a fresh context where earlier exposure would contaminate it.
   Draft coverage is not approved conformance. Apply the scope-specific gates
   below, including preserved obligations.
   Check navigation and document contracts under declared revisions; run the
   shared pilot checker and project-specific checks where applicable. A missing
   explicit incoming reference is a lead for semantic review, not proof of
   unreachability. Distinguish structural errors, semantic defects, Open
   decisions, Investigate candidates and delegated implementation details.
   A genuine gap may pass linking and still block dependent Ready work.
6. **Report:** give a scope-calibrated verdict, material findings with exact
   evidence, consequence and resolution route, unresolved blockers and actual
   check results. Report unavailable proof as pending, not passed. Do not invent
   Actual maps, numerical source ratings or runtime evidence.

## Scope-specific acceptance

Artifact maturity selects the evidence procedure; delivery scope independently
selects the acceptance obligations. Domain-only prospective review needs no
delivery machinery. For a specification Task, Epic or Milestone, load the
Scope-specific gates section of `gpt_task.qa.md` and relevant delivery contract
sections; verify preserved behaviour, integrated acceptance, task dispositions,
revision-bound proof and human gates as applicable. Do not waive those obligations
because the candidate is design-only, or invent runtime evidence where no source
is required. A mixed review retains both independent intended and cold Actual
evidence passes.

## Independence and reconciliation

Keep the requirements-only interpretation independent of map authorship; use
fresh contexts if previous exposure would contaminate it. Record qualifications
rather than claiming isolation that did not occur. Route Target omissions or
conflicts to Plan and human CR, composition defects to Code, and dispatch defects
to Lead. QA may propose fixes and draft handoffs; label any QA-originated design
choice. Verifying its application is not independent validation of that choice.
Human approval remains required for binding design and amendments.

Prefer holistic review after the largest coherent breadth pass practical in
context; local review is useful when uncertainty blocks composition. Distinguish
discovery (fresh holistic QA, valuable even after earlier reviews when a cold
read is inexpensive), verification (focused delta QA of rulings and affected seams),
and acceptance (whether the named gate is satisfied). These are review purposes,
not mandatory sequential passes. Preserve independent interpretation in fresh
discovery; use prior unaffected evidence for verification or acceptance only
while its scope and revision remain valid. Do not repeatedly reopen settled
choices without new evidence or material consequences.

Following CR and integrated reconciliation, review the changed head, changed
clauses and all affected seams. Compare generated resolved-reference destinations
against the prior reviewed revision, including unchanged callers; surface retargets,
added/removed relationships and unresolved comparisons for semantic review. Widen
to holistic review when changes invalidate the affected-scope judgement. Verify
the exact candidate submitted for the gate, including relevant retirement changes
for delivery scope; do not claim acceptance of a later unreviewed material change.

An optional executable design model can expose contradictions or test an invariant
under stated assumptions. Assess what it actually exercises, including whether its
expectations are still current and who authored them. It is not runtime proof or
independent confirmation of the author's design.

## Information preservation

For artifact compaction or notation migration, independently compare the previous
and candidate content for all behavioural obligations, architectural invariants,
state ownership/derivation, normal and interrupted lifecycles, relationships,
open decisions and investigations. Reconcile unique information into its canonical
home before deleting any section. Check reference destinations as well as counts.
Exact wording, section headings and duplicate descriptions need not survive;
meaning must. A passing structural checker is not semantic migration evidence.

## Review output

Lead with Safe / Mostly safe with risks / Not safe for the stated gate and a
short rationale. A Draft can continue evolving with blockers; do not confuse
breadth coverage with approval readiness. Report findings once, grouped by root
cause, with severity, location/revision, expected versus composed behaviour,
impact and route. Give a short account of what holds, acknowledged gaps and
structural proof. Use qualitative architecture judgement, not source metrics.
Keep the analysis thorough but the human-facing report exception-led; include
an exhaustive obligation ledger only when a gate or the human requires it.

Keep sufficient durable review evidence in the existing PR or declared review
surface: candidate, material findings, their dispositions/decisions, reconciliation
SHAs, revised verdict and pending proof. Integrate agreed outcomes and material
rationale into the owning artifacts; a full transcript of questions, responses
and iterations is not required. Open product questions belong to the owning
Target; technical gaps to the map; dispatchable work to a Task Brief. Do not
maintain duplicates.
Do not approve or amend requirements during independent QA.
