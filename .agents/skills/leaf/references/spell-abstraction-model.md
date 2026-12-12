# LEAF spell abstraction model

Use this reference when authoring or debugging `leafspell` and `leafspelldef`
topology so callers, providers, and runtime behavior stay unambiguous.

## Core constructs

- `leafspelldef`: publishes a named reusable contract (`spellname`) into a
  namespace spellbook.
- `leafspell`: invokes a named spell on the data path.
- `leafgraph` (lambda plane): imports another namespace spellbook context for
  one or more spell calls owned by the same executable component.
- `leafinflowport`/`leafoutflowport`: explicit input/output boundaries for the
  implementation component attached to a `leafspelldef`.

## Invocation topology

### Same namespace call

For calls resolved in the current `<domain>/<appid>`, keep the call simple:

```text
upstream -> leafspell(spellname) -> downstream
```

No `leafgraph` import is required when the intended definition is local.

### External namespace call

For calls resolved in another namespace, lambda-link an explicit `leafgraph`
import to the `leafspell`:

```text
leafgraph(graphaddrstr=<provider-domain>/<provider-app>) => leafspell(spellname)
upstream -> leafspell(spellname) -> downstream
```

Address forms:

- `<domain>/<appid>`: cross-domain or explicit fully qualified provider.
- `/<appid>`: same domain, different app.

Use one import scope per owning executable component (or one main graph). Do
not share one `leafgraph` import node across unrelated owners.

## Data/input flow semantics

When a `leafspell` is cast, caller data entering the `leafspell` is forwarded
into the resolved callee default dataflow (`_default`).

Practical effect:

- If the callee implementation graph contains a `leafinflowport` on the active
  path, that node receives the caller payload.
- If no `leafinflowport` path is wired, the payload is not consumed by an
  explicit inport boundary and behavior depends on the remaining graph shape.

Treat spell invocation as dataflow composition, not RPC envelope translation.
Only change shape intentionally inside the callee graph.

## Current GhostOS name resolution order

Current runtime resolution for named `leafspell` calls is:

1. Lambda-reduced context connected to the call node (including imported
   `leafgraph` spellbooks on lambda edges).
2. User spellbook.
3. Standard spellbook.
4. Curated spellbook.

Implication: runtime does not enforce an explicit hard error like
"external call missing `leafgraph`" if another spellbook already exposes the
same `spellname`.

## Authoring rules to avoid ambiguity

1. Use local calls without `leafgraph` imports when the target is local.
2. For external calls, always attach exactly one explicit provider `leafgraph`
   import to the call owner.
3. Avoid duplicate `spellname` collisions across local and imported spellbooks
   within the same call owner.
4. Keep import ownership clear: one `leafgraph` import per owner boundary.
5. Record contract examples (input + expected output) in an anchored note on
   the owning `leafspelldef`.

## Debug checklist for unexpected call behavior

1. Verify `leafspell.args.spellname` exactly matches the intended export.
2. Inspect lambda edges into the `leafspell` and confirm `leafgraph` provider
   address is correct after relative-path resolution.
3. Confirm provider namespace actually exports that `spellname`.
4. Compare local harness and Joker harness results with the same bottle-shaped
   input.
5. If the wrong callee runs, check for spellname collisions and apply explicit
   import scoping.

## Joker/menu-test vs continuous listeners

The browser/Joker `leafspelldef` test path is a single invocation flow. It is
good for validating one input/output contract, but not sufficient on its own
for long-lived interactive listener behavior.

When a spell-defined UI flow must keep consuming repeated `elementio` events,
use a `leafloopyspell` pattern in the spell implementation component and drive
its `await` lambda explicitly:

- `await` returns `false`: keep subscription running.
- `await` returns `true`: exit current loop/subscription.

For unanchored main runtime components, host main-loop control already sustains
execution, so an extra loopy wrapper is usually unnecessary unless you need
per-iteration loop control semantics.

For wildcard runtime-node dispatch (`leafspell("{*}")`), see
`data-workflows.md#dispatch-by-runtime-node-uuid-with-leafspell`.
