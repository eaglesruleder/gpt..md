# Example: project entry fragment

Adapt this fragment to the project's entry document (e.g. AGENTS.md).
It is not an additional mandatory file. Pin the framework checkout and declare:

- Framework revision: actual pinned commit.
- Layout: paired Domain/Feature/Subsystem `.reqs/.git.md` (Target) and
  `.reqs/.gpt.md` (planned map); adjacent actualised files when source exists.
- Indexed roots: project-owned source hierarchy (e.g. Game).
- Artifact profile: classic for existing adopters; opt into compact after review.
- Pseudoscript: v0.2 or opt-in v0.3.
- Scoping authority: paths/revisions still awaiting consolidation, or recorded
  human authority-transfer decision and its Target revision.
- Checker: pinned framework `tools/spec-check.mjs`, explicit indexed roots,
  view, profile and notation. See tools/README.md for supported invocations.
- Review record: existing design PR or project-declared durable record.
- If using the supervised Draft composition option, record the shared branch
  integration mode and scope in the existing epic or handoff.

## Load by activity

- Plan / Scoping: gpt_task.plan.md; gpt_brief.feature.md adopted contract.
- Code / Technical Composition: gpt_task.code.md Technical Composition;
  gpt_env.agent_workflow.md Technical composition, Scoping consolidation and
  design records, Authority and discovery; adopted brief/map contracts and
  gpt_style.pseudoscript.md.
- QA / Specification: gpt_task.qa.spec.md; gpt_style.pseudoscript.md;
  relevant adopted artifact contract sections for checks; authority/scoping and
  scope-specific delivery gates when applicable. Stage Targets,
  untransferred scoping, maps and proof as directed. Do not load source metrics, platform or unrelated Git delivery guidance for
  design-only scope. For a specification Task/Epic/Milestone load applicable
  scope-specific gates and delivery contract sections.
- Code / Implementation, QA / Implementation and Lead: use the applicable
  existing task, source, delivery and platform guidance in the workflow table.

Keep the project's existing human approval, actualisation, runner and delivery
governance declarations. Never silently migrate an approved baseline.
