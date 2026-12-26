This gpt_style..md file defines Pseudoscript, a deliberately loose, non-executable software definition language for human and agent collaboration.

**Pseudoscript is loose by design.** Write self-describing, code-shaped pseudocode in the spirit of `gpt_style.pseudocode.md`, not a new programming language, compilable specification, formal type system or implementation contract. Invent names and expressions that communicate intent; use familiar syntax where it helps and omit detail where it does not. Neither QA nor lint should demand declaration kinds, state-authority annotations, signatures, types, visibility, formal effects or executable method bodies. Improve the writing before adding notation or comments. Only explicit navigation has a small mechanical contract; everything else is interpreted semantically by humans and agents. An implementation may realise the same approved intent differently.

# Pseudoscript

## Purpose

Express software intent and structure in a compact, navigable, AI-interpretable form.
Pseudoscript is a software definition language, not an executable programming language
or a substitute for actual code. It builds on the readability principles of
`gpt_style.pseudocode.md` without imposing executable syntax or implementation detail.
The map transfers architectural understanding: ownership, invariants, meaningful
relationships, decisions and known uncertainty that an agent would otherwise have
to derive. Compress the reasoning needed to orient, not merely the number of
characters or apparent source lines. Preserve the unique information that enables
sound reasoning and informed, targeted source inspection.

Use the same notation for planned and actualised technical maps in adopting projects.
The containing artifact and path establish authority, not the language. Planned maps
can describe candidates and unresolved choices; actualised maps must reflect source.
See `gpt_brief.repo.md` for the document contract.

## Working notation (experimental v0.2/v0.3)

Name types, state and operations. Use indentation, braces and region labels where
they make containment and meaningful behaviour steps readable. None is a mandatory
expression grammar. Prefer self-describing names, assignments, calls and code-shaped
intent over prose or metadata that repeats their meaning. For example:

```pseudoscript
Transitions = GameManager.TransitionMgr
Trial = NestedControllerTrial

Slot : Anchor
    Place(item)
        base.AttachOrTransfer(item)

Treasure
    WorldPose => Parent.Pose * LocalPose
```

These are illustrative expressions, not prescribed constructs, storage layouts or
APIs. Do not manufacture types, signatures, bodies or annotations merely for
completeness. Ownership, derivation and relationship purpose should be evident in
the writing; use comments or prose Target clauses when the actual intent needs
more explanation, not a formal declaration or effect system.

Use `// Intent:` for non-obvious constraints or to identify the purpose of a
candidate, `// Experimental:` for unproven approaches, `// Undefined:` for missing
behaviour or decisions not represented by a reference, and ordinary comments where
more specific context helps. More than one intent or research candidate may coexist:

```pseudoscript
PhysicsSys { AnchoredPhysicsController = NestedPhysicsController; }

// Intent: Research candidate
NestedPhysicsController : AnchoredPhysicsController {}

// Intent: Alternative research candidate
OuterPhysicsController : AnchoredPhysicsController {}
```

A candidate is not a selected implementation merely because its definition can
be linked. The surrounding design and approved prose establish its status. In
actualised maps distinguish real source stubs from prospective operations; do
not invent an Actual or a definition to remove a declared gap.

## Explicit navigation

The three prefixes are an opt-in navigation convention, not a grammar for the
surrounding pseudocode. Use them at material definition/dependency seams; ordinary
unmarked calls, expressions and local reasoning remain free-form and unchecked.

| Prefix | Meaning |
| --- | --- |
| `@path` | Import a document's named definitions for this document. |
| `#Class` or `#Class.Member` / `#Class.Method(args)` | Established definition: the class and, when named, its member must resolve. |
| `?Class` or `?Class.Method(args)` | Declared composition dependency: the class does not yet exist in the indexed composition. Ignore the method and arguments completely. |

### Revision-specific resolution

v0.2 retains mandatory local/direct-import visibility. v0.3 resolves a unique
class across the selected indexed view without imports. If multiple classes
share the name, exactly one local or directly imported candidate disambiguates;
otherwise the reference is ambiguous. Invalid imports remain errors. Imports are
optional navigation/disambiguation, never recursive re-exports. Import visibility
and reference resolution are not instructions to eagerly load every referenced map.
Follow material relationships selectively, widening the read scope when the task
or review requires it; the structural checker still indexes the whole declared
view. Both revisions link distinguishable named members (fields, derived views and operations);
arguments, overloads, inheritance and types remain unchecked. No new expression
syntax or declaration taxonomy is introduced.

For either revision:

Place document-relative `@path` imports once at the top of the Pseudoscript
Implementation section/block, one path per line. In v0.2 a document's local and directly imported definitions form its resolution
scope; v0.3 uses that scope only for disambiguation.
Imports do not automatically re-export their own imports. Resolve paths relative
to the containing document, not the repository root; imports must exist and refer
to technical maps in the selected composition. Use ordinary Markdown links for
behavioural clauses, historical evidence and other prose references; they are
not class imports.

```pseudoscript
@../../Furniture/Anchors/.reqs/.gpt.md
@../../Physics/.reqs/.gpt.md

Treasure
    AnchorTo(anchor = null)
        if(anchor && !#Anchor.CanAccept(this)) return
        #region TransferMembership()
        #PhysicsSys.RefreshSupport(this)

    Deliver()
        if(!?GameManager.CheckAllocation(this)) return
        AnchorTo(null)
        Retire()
```

Here the example assumes Anchor.CanAccept and PhysicsSys.RefreshSupport are
already defined in the imported maps, and no GameManager class is established
in the composition. The method names tell the reader what each relationship
does. Do not add separate call/read/write/ownership keywords or a mandatory
relationship-description comment. This example is illustrative, not a chosen
Hoard API or sequence.

A `?` is **not** an exemption for a missing method on an existing class, an
unimplemented runtime method, an experimental algorithm, or an arbitrary open
design decision. It specifically anticipates a class not yet defined in the
Pseudoscript composition. The method spelling expresses intended usage without
establishing or checking a signature. As soon as the class is defined anywhere
in that composition, every incoming `?` for it is stale, even if the new document
is not yet imported or the proposed method has not been defined. Reconcile the
caller and target, add an import if required by the declared revision, and use `#` when the named
definition exists. Change the design/reference if the anticipated call was wrong;
never add a fictitious method merely to pass lint.

## Structural linking (pilot contract)

Keep formal syntax limited to the useful deterministic navigation checks.
Index the full declared project composition at the candidate revision, including
unchanged maps and hidden paths, not just changed files or imported documents.
Keep planned and actualised views distinct: a planned declaration must not
satisfy an Actual reference, nor an Actual declaration silently settle a Target
dependency. A project adopting a mixed or language-native layout declares the
corresponding view. In an Actual map a declared dependency may describe a missing
map for a source-grounded relationship, not an invented future call.

Use a two-pass index/check model:

1. Collect map paths, imports, identifiable named class-like definitions, their
   named members and explicit references. Use `class` here in the loose sense
   of a named class-like definition, including a service, component or candidate,
   not a required keyword or declaration kind. A linkable definition must have a
   distinguishable name and its linkable members a distinguishable owner/name;
   a bare name, familiar declaration or brace/indentation form is sufficient.
   A linkable operation need not spell out arguments, return type or a body.
   Do not require every line or declaration to be mechanically indexed.
2. Resolve each `@` against the document paths. Resolve each `#` under the declared revision:
   local/direct imports in v0.2; whole view in v0.3 with local/direct imports for
   disambiguation. Exactly one class and, if named, a named member must exist. Match names,
   not overloads, argument counts, parameter types, inheritance semantics or
   execution. Resolve each `?` class name against the **whole indexed view**,
   ignoring its method and arguments. Zero matches is a declared dependency;
   any match is a stale dependency error. Missing/ambiguous established names
   and invalid import paths are errors, not declared gaps.

Recognise the prefixes only in explicit reference positions inside Pseudoscript,
not Markdown headings, ordinary prose, strings, comments or example text outside
the technical map. `#region` / `#endregion` remain region markers (references
inside their labels may still be intentional); postfix `?`, `?.`, `??` and ternary
operators remain ordinary pseudocode. Separate ternary operators from their
operands with whitespace when they would otherwise resemble a prefix. A linker
need not parse arbitrary expressions; ambiguous lexical/declaration shapes should
be clarified in the map rather than resolved by inventing a type or expression
grammar. Duplicate visible names must not be silently resolved by import order.
Prefer unambiguous names/imports; defer additional disambiguation syntax until
a real pilot requires it.

### Expected checks

The original table exercises v0.2. In v0.3 a unique established name needs no
import; ambiguous names need exactly one visible candidate or must fail.

Assume Anchor.CanAccept exists in an imported map; GameManager does not yet exist
unless noted.

| Reference / change | Expected result |
| --- | --- |
| `@existing-map.md` | Pass import check |
| `@missing-map.md` | Error |
| `#Anchor` | Pass |
| `#Anchor.CanAccept(this)` | Pass; arguments ignored |
| `#Anchor.MissingMethod()` | Error |
| `#GameManager.CheckAllocation(this)` | Error; class missing |
| `?GameManager.CheckAllocation(this)` | Declared class dependency; method ignored |
| Add GameManager to a non-imported map | All indexed `?GameManager...` become stale errors |
| `?GameManager.CheckAllocation(this)` with GameManager defined but no method | Error; stale dependency, not a method exemption |
| Import GameManager and use `#GameManager.CheckAllocation(this)` with method defined | Pass |
| Two visible Anchor declarations | Error on ambiguous established reference |
| `TransferMembership(anchor)` | Unchecked ordinary pseudocode |

An in-flight composition can temporarily contain failures while related maps are
being reconciled. Before a completed composition PR is accepted, check the
integrated candidate view and reconcile stale `?`, broken `#` and invalid
imports; do not waive these failures merely because work is exploratory.
A genuine absent-class dependency may pass structural linking, but remains
visible and blocks dependent Ready work when material. Generate indexes,
incoming relationships and unresolved dependency views rather than maintain
duplicate maps. Passing a link check does not prove semantic correctness;
a relation cycle is not automatically an execution cycle.

Renaming or relocating a definition requires retargeting affected live references
and rechecking the composition. The linker's result checks integrity, not authority:
draft changes may evolve freely within scope; approved requirements change through
the existing amendment lifecycle. Do not introduce a second contract syntax.

## Semantic review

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

v0.2 is an experimental successor to v0.1's inline
`@relative/path.md#Class::Method` notation. Existing projects retain their declared
revision until deliberately migrated. For v0.2, collect technical paths into
document imports, replace established inline symbol links with `#Class.Method`,
and migrate prose-clause relations to ordinary Markdown links. Use `?` only for
genuinely absent classes; do not mechanically convert every open operation.
Recheck the whole composition after migration, including resolved destinations.
Compare the prior and candidate generated reference graphs: a new duplicate
name or changed import can silently redirect an otherwise valid v0.3 reference.
Surface destination changes, additions and removals for semantic review across
all indexed maps, including unchanged callers. Intentional moves or renames
remain permissible when reconciled; matching counts alone are not evidence of
preserved relationships.

v0.3 is an opt-in navigation pilot, independent of the compact artifact profile.
Migrate deliberately: select v0.3, check the full view, remove unnecessary imports,
recheck both planned and actualised views separately, including their applicable
reference destinations and semantic obligations. Retain v0.2 for projects
that rely on explicit scope. Use the shared pilot checker in `tools/spec-check.mjs`
(see `tools/README.md`); it does not parse arbitrary pseudocode or prove semantics.
Pilot on larger and mixed actualised architectures before universal adoption.
Add a language construct only where free-form pseudocode plus explicit navigation
cannot support a valuable check or communication need. Keep maps cheap to read
across a whole relevant scope, not just a single file. A shared definition may
inform multiple language actualisations; equivalent behaviour must be demonstrated
separately.
