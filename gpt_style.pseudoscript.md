This gpt_style..md file defines Pseudoscript, a lightweight non-executable software definition language for human and agent collaboration.

# Pseudoscript

## Purpose

Express software intent and structure in a compact, navigable, AI-interpretable form.
Pseudoscript is a software definition language, not an executable programming language
or a substitute for actual code. It builds on the readability principles of
`gpt_style.pseudocode.md` without imposing executable syntax or implementation detail.

Use the same notation for planned and actualised technical maps in adopting projects.
The containing artifact and path establish authority, not the language. Planned maps
can describe candidates and unresolved choices; actualised maps must reflect source.
See `gpt_brief.repo.md` for the document contract.

## Working notation (experimental v0.1)

Name types, state and operations. Use indentation and region labels to express
containment and meaningful behaviour steps. Write the surrounding pseudocode in the
smallest form that communicates the idea. Prefer names and code-shaped intent over
prose, but do not manufacture types, signatures or bodies merely for completeness.

Use an explicit `@` relationship when a reader or linker needs to navigate to an
external definition. Its surrounding expression carries the meaning (use, call,
state, composition); do not introduce separate read/write/call keywords. A candidate
notation uses document-relative paths and named symbol fragments; the precise
declaration and resolution grammar must be proven against pilot examples before
it becomes a mandatory lint contract.

```pseudoscript
Treasure
    InstanceId
    PhysicsState

    AnchorTo(anchor = null)
        #region ResolveCurrentMembership()
        #region ValidateDestination()
            @../../Furniture/.reqs/.gpt.md#Anchor::CanAccept(this)
        #region TransferMembership()
            // Open: Select one committing owner
        #region ApplyPoseAndMomentum()

    Warm()
        if(!Cold) return
        // Experimental: Native physics activation
        // Undefined: RestoreIndependentPhysics()
```

This is an illustrative planned map, not a selected API or runtime implementation.
Use `// Intent:` for established constraints, `// Experimental:` for unproven
approaches, `// Undefined:` for missing operations, and ordinary comments where
more specific uncertainty or context helps. Do not invent a definition just to
remove a declared gap. In an actualised map distinguish a real source stub from a
planned operation that does not exist.

## Structural linking and semantic review

Keep the formal syntax as small as the useful deterministic checks require.
Resolve explicit relations to unique declarations or behavioural clauses. Report
declared unresolved design separately from malformed or dangling established
references. Do not parse arbitrary expressions, require executable control flow,
or claim that a resolved relation proves semantic correctness. A relation cycle
is not automatically an execution cycle. Generate indexes and dependency views
rather than maintain duplicate maps.

Renaming or relocating a definition requires retargeting affected live references
and rechecking the composition. The linker's result checks integrity, not authority:
draft changes may evolve freely within scope; approved requirements change through
the existing amendment lifecycle. Do not introduce a second contract syntax.

Agents interpret meaning: trace normal and interrupted lifecycles, ownership,
state transfer, dependencies and invariants. Review planned composition using
applicable software-quality principles (single source of truth, coupling, cohesion,
separation of responsibilities, duplication and lifecycle consistency) to discover
architectural defects before implementation. Assess design evidence, not invented
runtime measurements or source-quality scores. Structural linking is mechanical;
architectural assessment is semantic. Apply the same principles to actualised maps,
then inspect executable source and runtime evidence for implementation QA.

Pseudoscript is a design tree, not a prescribed API or enforcement structure.
Operations and regions may be extracted, combined, renamed or implemented through
other private structures; do not require signatures, visibility or exact method
boundaries merely to mirror the design. Preserve approved intent and reconcile
live references when maps change. Binding behavioural or architectural invariants
belong in explicit prose Target clauses; a Pseudoscript declaration or relation
is not itself a new requirement.

## Evolution

Pilot the notation in real compositions before expanding grammar. Add a language
construct only where free-form pseudocode plus explicit relations cannot support
a valuable check or communication need. Keep maps cheap to read across a whole
relevant scope, not just a single file. A shared definition may inform multiple
language actualisations; equivalent behaviour must be demonstrated separately.
