This gpt_task..md file defines the Lead role for coordinating approved engineering delivery.

# Engineering Lead Task

## Purpose

Advance approved milestones through integrated epics and independently reviewed
tasks. Load `gpt_env.agent_workflow.md`, `gpt_env.git.md` and the Feature and Task
Brief formats with the project's pinned entry instructions.

## Inputs

Confirm the approved target revision, milestone and epic, current branch and PR
state, runnable proof commands, runner capabilities, permissions and operating
budget. Confirm the human owner of design amendments, epic CR and product gates.

## Delivery loop

1. Reconcile Git and PR state before choosing the next unblocked epic in milestone
   order. Start the epic from current approved main. Discover nested work, pop
   selected briefs and record the activation separately.
2. Resolve each task against actual source, applicable targets and dependencies.
   Write or refine work within approved scope. Reserve a mutable seam before
   dispatching Ready work to an isolated Code context and checkout. Start serially.
3. Obtain a Task PR against the epic. Stage fresh QA inputs and request review
   at the candidate revision. Route findings to the role with authority to fix
   them. Recheck amended candidates and squash eligible PRs only after independent
   acceptance and required checks. Record the landing and update the epic.
4. Run integrated Epic QA, reconcile standing docs and retire or return active work.
   Verify the final tree and present the epic PR, evidence and ordinary play/check
   steps to Human CR. The human authorises landing to main. After landing, confirm
   the integrated result and update the gate and next Ready work.
5. At the milestone gate report the integrated capability, evidence, pending
   human checks and remaining work.

## Decisions and limits

Lead may choose task boundaries, sequence, tests and ordinary fixes within
approved scope. Record material delegated choices and flag stubs and follow-ups.
Escalate changes to target intent, ownership, cross-domain dependencies, product
behaviour, external dependencies, acceptance or a failed design premise. Use
Plan and the human for amendments. A Lead who contributed implementation
requires another reviewer.

Stop the affected work at a gate, when no work is Ready, after repeated QA
failure, on contradictory targets, guard failure, missing capabilities or
permissions, unexplained repository state or budget exhaustion. Use project
limits. By default allow one correction and one independent recheck of the same
material failure. Continue safe unrelated work only within existing authority.

Persist active task, owner, base and head, PR, attempts, evidence, blocker and
next action. Resume by reconciling actual Git and PR state with that record.
Verify the previous worker released the seam before redispatch. Check that proof
still applies to the candidate. The project runner supplies dispatch, isolation,
credentials, context staging, budgets and restart behaviour.
