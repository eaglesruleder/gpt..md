This gpt_env..md file defines Unity-specific implementation risks and verification expectations.

# Unity Environment

## Lifecycle and wiring

- Check object activation, Awake/OnEnable/Start ordering, scene transitions and
  disable/destroy cleanup. A subscription must have a corresponding lifecycle
  boundary and repeated entry must preserve valid state.
- Check static state and event handlers across domain reload, including sessions
  with reload disabled. Verify first entry and successive entries to Play Mode.
- Inspect serialized field renames, default values, references, prefab overrides,
  scene bindings and missing scripts. Keep asset and `.meta` changes together so
  GUID references survive a fresh checkout. Verify assembly definition references,
  package dependencies and separation of Editor-only and runtime code.
- Check that normal scenes, input and builds reach changed paths. Keep game rules
  in seams that can be checked directly when helpful and use thin Unity adapters
  where the boundary makes state or verification clearer.

## Physics and presentation

- Check the boundary between input, rendered frames and fixed physics steps.
  Inspect ownership and order of rigid-body state changes, sleep/wake and support
  changes, trigger and collision delivery, and contact aggregation. Verify
  placement and contact outcomes in actual Play Mode under ordinary controls.
- Review state-driving events independently of presentation. Use visual and audio
  checks for readability, jitter, feedback and handling feel. Capture the scene,
  input sequence and build revision for a reproducible human play check.

## Foundation and evidence

Pin editor and package versions in the project. Prove a licensed editor on the
actual runner, clean import, compile, ordinary launch and standalone build.
Verify that the importer ignores the chosen dot-prefixed folder docs and produces
no unintended tracked files. Keep vendor sources apart from project-owned wrappers.
Check authorised runner access, permitted storage, actual imported contents and
renderer compatibility before making licensed content a dependency. Start with
owned greybox assets when suitable.

Use targeted EditMode tests for engine-light logic and PlayMode tests for
behaviour requiring scene wiring or physics. Verify headless invocation on the
pinned version. Keep a test result, log and exit status for the reviewed revision.
Confirm a test actually ran and treat an unavailable Editor, missing result or
unrun test as pending evidence. Use the standalone build and an interactive
session for rendering, sound and product judgement as applicable. Document exact
commands, platform, asset restoration and human checks in the project entry.
