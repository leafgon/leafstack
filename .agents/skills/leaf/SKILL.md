---
name: leaf
description: Develop, inspect, execute, lay out, render, and author LEAF graph programs either offline in local JSON files or through direct leaf-server node/edge GraphQL persistence using public Leafgon routes and the GhostOS npm runtime. Use for LEAF graph JSON, browser-rendered graph captures, semantic or force-directed canvas coordinates, multi-domain or multi-app local graph workspaces, reviewed CRUD batches, graph-based coding, GhostOS graph reduction/execution, LEAFlisp authoring, leafelement selection, leafelement(token) account-token configuration, or validation of LEAF programs. Keep this skill self-contained and rely on public interfaces only.
---

# Program in LEAF

## Establish the working contract

Treat this skill and its references as the practical LEAF programming manual.
Ordinary graph authoring should not require private repository access.
Record generalized node contracts, safe topology patterns, version caveats,
and validation procedures here when runtime investigation reveals them.

1. Confirm whether the task is offline JSON authoring only or live leaf-server persistence, then capture the exact graph domain/app IDs and requested changes.
2. For live persistence work, confirm the leaf-server endpoint, environment, and authorization mechanism before any mutation.
3. Use this skill's bundled references as primary guidance for payload shape and safety checks.
4. Use the latest `ghostos` npm release unless the user or target project specifies an exact version.
5. Validate uncertain live API behavior through direct GraphQL query/mutation acknowledgement plus authoritative re-query.
6. Do not rely on private `leaf-server`, `ghostos`, or `piper` repositories for ordinary LEAF programming.

Run the environment survey before mutations when needed:

```sh
.agents/skills/leaf/scripts/inspect-leaf-workspace.sh
```

## Load only the needed model

- Read [references/architecture.md](references/architecture.md) for the direct agentic path, authority boundaries, npm version policy, and evidence sources.
- Read [references/leaf-server-api.md](references/leaf-server-api.md) before any live graph read or node/edge mutation.
- Read [references/graph-runtime.md](references/graph-runtime.md) for graph JSON, edge planes, component analysis, eta reduction, and execution.
- Default to top-down workflow design. Read [references/workflow-design.md](references/workflow-design.md) before composing spells, planning conditional routes, or designing workflows with undefined spells.
- Read [references/data-workflows.md](references/data-workflows.md) before designing multi-stage data workflows, reusable spells, routing, joins, stateful subflows, or anchor-based runtime exclusion and notes.
- Read [references/leafmemoryio.md](references/leafmemoryio.md) before authoring named memory slots, read/derive/write flows, reset paths, or virgin `forget` nodes.
- Read [references/leaflisp.md](references/leaflisp.md) before authoring or changing LEAFlisp.
- Read [references/jsonld-workflow.md](references/jsonld-workflow.md) when JSON-LD is the offline storage format and conversion to executable transport DTO JSON is required.
- Read [references/offline-validation.md](references/offline-validation.md) when validating task-pack contract DAG edges and acceptance vectors for offline authored graphs.
- Read [references/runtime-dto-authoring-kit.md](references/runtime-dto-authoring-kit.md) when authoring executable runtime DTO graph fixtures and avoiding declarative-schema drift.
- Read [references/runtime-dto-payload-contracts.md](references/runtime-dto-payload-contracts.md) for general runtime DTO payload contracts, including decoded base64 node/edge shapes and the reusable JSON template.
- Read [references/runtime-dto-failure-cookbook.md](references/runtime-dto-failure-cookbook.md) for first-fix recipes keyed by preflight/runtime error codes.
- Read [references/runtime-dto-submission-contract.md](references/runtime-dto-submission-contract.md) for strict accepted/rejected artifact-shape rules and completion gates.
- Read [references/runtime-dto-quickstart.md](references/runtime-dto-quickstart.md) for the shortest safe author-validate-preflight-stop loop.
- Read [references/leaflisp-gotchas.md](references/leaflisp-gotchas.md) before writing join-heavy `leaflisp`, especially when multiple edges feed one node.
- Read [references/bounded-debug-protocol.md](references/bounded-debug-protocol.md) to keep runtime triage bounded and token-efficient.
- Re-check `data-workflows.md` and `leaflisp.md` for version-qualified runtime caveats (for example `leafspell("{*}")` dispatch contract, `leaflabel("?<name>")` URL parsing, and strict-boolean LEAFlisp `if` conditions).
- Read [references/leafelements.md](references/leafelements.md) before choosing or configuring a `leafelement`, including `http` request/response bottle shape and browser CORS requirements.
- Read [references/spa-pattern.md](references/spa-pattern.md) before authoring or changing a browser-rendered single-page application, including its HTML host contract, assets, navigation, or release strategy.
- Read [references/browser-capture.md](references/browser-capture.md) when capturing the actual public Leafgon editor canvas as an image.
- Read [references/blob-storage.md](references/blob-storage.md) before storing files through a `leafelement(blob)` spelldef or reading blob metadata.
- Read [references/api-tokens.md](references/api-tokens.md) before creating, changing, rotating, revoking, or using a `leafelement(token)` pattern.
- Read [references/multi-graph-batches.md](references/multi-graph-batches.md) before offline JSON authoring, constructing local multi-domain/app graph files, or applying a CRUD batch.
- Read [references/spelldef-test-harness.md](references/spelldef-test-harness.md) when reproducing browser `leafspelldef` menu/test paths locally.
- Read [references/joker-runtime-test-harness.md](references/joker-runtime-test-harness.md) when you need a Joker-specific entrypoint with runtime context injection.
- Use `$leaf-blob-api` for direct leaf-server Blob HTTP requests; those HTTP
  method/path/body descriptors differ from `leafelement(blob)` bottles. The
  bottle contract and inline JSON examples are in
  [references/blob-storage.md](references/blob-storage.md).

## Use the offline JSON authoring path

Use this path when the user wants file-based LEAF graph authoring without live
API writes.

1. Define every target `<domain-id>/<app-id>` and one local JSON graph file per address.
2. Model graph constructs either as `leaf.graph-batch.v1` operations or as JSON-LD source that compiles to transport DTO graph JSON.
3. Plan with `leaf-graph-batch.mjs` and review the digest.
4. Save reviewed results using `--write-local` and `--confirm`.
5. Require written graph files to use the LEAF transport DTO (`nodes[].uuid`, `leafnodetype`, base64 `data`, nested `out_edges`) so they run directly with `executeLEAFGraph`.
6. Inspect each written graph with `inspect-leaf-graph.mjs` and run focused GhostOS checks when behavior matters.
7. Hand off the updated JSON and batch files as the authoritative offline artifacts.

Plan first without writing:

```sh
node .agents/skills/leaf/scripts/leaf-graph-batch.mjs path/to/batch.json
```

Then save the reviewed change set locally:

```sh
node .agents/skills/leaf/scripts/leaf-graph-batch.mjs path/to/batch.json \
  --write-local \
  --confirm sha256:REVIEWED_DIGEST
```

Execute a local graph fixture with GhostOS `executeLEAFGraph`:

```sh
node .agents/skills/leaf/scripts/run-leaf-graph.mjs \
  --graph path/to/graph.json \
  --refnode target-node-uuid \
  --input path/to/input.json
```

Replicate browser `leafspelldef` menu/test invocation from local fixtures:

```sh
node .agents/skills/leaf/scripts/run-leafspelldef-test.mjs \
  --graph path/to/graph.json \
  --target-nodeuuid <leafspelldef-uuid> \
  --entry-spellname <test-spell-name> \
  --input path/to/input.json
```

Use the Joker-focused harness alias (defaults to browser `menu-test` variant):

```sh
node .agents/skills/leaf/scripts/run-joker-runtime-test.mjs \
  --graph path/to/graph.json \
  --target-nodeuuid <leafspelldef-uuid> \
  --entry-spellname <test-spell-name> \
  --input path/to/input.json \
  --runtime-config path/to/runtime-config.json
```

Validate a task-pack DAG contract without counting spell support wiring:

```sh
node .agents/skills/leaf/scripts/validate-dag-contract.mjs \
  --graph path/to/graph.json \
  --required path/to/required-data-edges.json
```

Run acceptance vectors for the same executable graph:

```sh
node .agents/skills/leaf/scripts/run-acceptance-vectors.mjs \
  --graph path/to/graph.json \
  --vectors path/to/acceptance-vectors.json
```

Validate runtime DTO shape and run one bounded preflight gate:

```sh
node .agents/skills/leaf/scripts/runtime-dto-kit.mjs \
  --out path/to/graph.json \
  --skip-smoke

node .agents/skills/leaf/scripts/preflight-runtime-dto.mjs \
  --graph path/to/graph.json \
  --in1 11 \
  --out-key OUT1 \
  --out-kind any \
  --required path/to/required-data-edges.json \
  --vectors path/to/acceptance-vectors.json \
  --diagnose \
  --quiet \
  --log-file .tmp/leaf-preflight.log

node .agents/skills/leaf/scripts/runtime-dto-fastlane.mjs \
  --graph path/to/graph.json \
  --in1 11 \
  --out-key OUT1 \
  --out-kind any \
  --required path/to/required-data-edges.json \
  --vectors path/to/acceptance-vectors.json \
  --quiet \
  --log-file .tmp/leaf-fastlane.log

node .agents/skills/leaf/scripts/run-runtime-dto-smoke.mjs \
  --graph path/to/graph.json \
  --in1 11 \
  --quiet

node .agents/skills/leaf/scripts/explain-runtime-error.mjs \
  --stderr path/to/stderr.log \
  --graph path/to/graph.json
```

Preflight/fastlane defaults and guardrails:

- Treat `OUT1: null` as a failed output gate by default; set `--allow-null-out` only when the contract explicitly permits null output.
- Enforce deterministic sink wiring (`OUT1` must have an incoming producer edge).
- Block known high-risk LEAFlisp anti-patterns such as placeholder wait-bottle fallbacks, lossy list-to-zero coercion, and downstream root-input key re-read fallbacks.
- When `--required` and `--vectors` are provided, enforce DAG contract + acceptance-vector checks before reporting pass.
- Treat `completion.readyToSubmit=true` / `completion.stopNow=true` as smoke/static readiness unless task-level contract flags were included in that run (`--required` and/or `--vectors` when available).

Never store LEAF graphs in a custom top-level `nodes` + `edges` schema under
this skill. Use one of two allowed forms only:

1. Transport DTO graph JSON (`domain`, `appid`, `nodes[].uuid`, base64
   `data`, nested `out_edges`) for executable fixtures and persistence tooling.
2. JSON-LD source (`.jsonld`) for enriched semantic metadata/context that
   deterministically compiles to transport DTO graph JSON.

When JSON-LD is the source of truth, compile it before execution:

```sh
node .agents/skills/leaf/scripts/leaf-jsonld-build.mjs \
  --jsonld path/to/graph.jsonld \
  --out path/to/graph.json
```

For one-command JSON-LD flow (build, inspect, execute, optional roundtrip):

```sh
node .agents/skills/leaf/scripts/leaf-jsonld-workflow.mjs \
  --jsonld path/to/graph.jsonld \
  --graph-out path/to/graph.json \
  --refnode target-node-uuid \
  --input path/to/input.json
```

Make alias:

```sh
make leaf-jsonld-workflow ARGS="--jsonld path/to/graph.jsonld --skip-run"
```

Starter example files are included at
`references/examples/offline-batch.json` and
`references/examples/offline-graph.json`.

For reusable skill fixtures, keep graph/contract/vector files under
`references/examples/` instead of `artifacts/`.
JSON-LD starter source is `references/examples/offline-graph.jsonld`.

## Use the direct agentic persistence path

Use this path only when the task explicitly requires live leaf-server writes.

Work in this order:

1. Query the authoritative graph from leaf-server `/qmgraphql`.
2. Decode node and edge payloads with the selected GhostOS npm release.
3. Inspect graph invariants and the affected component.
4. Author the smallest node/edge change locally.
5. Validate encoded payloads and, when possible, reduce or execute the graph locally with GhostOS.
6. Submit node/edge CRUD directly to leaf-server `/qmgraphql`.
7. Treat the GraphQL response as the mutation acknowledgement; reject top-level `error`, GraphQL `errors`, missing data, or unexpected IDs.
8. Re-query the graph and verify the authoritative postcondition. Do not rely on subscription convergence or client-local state for confirmation.

Inspect a graph fixture without executing it:

```sh
node .agents/skills/leaf/scripts/inspect-leaf-graph.mjs path/to/graph.json
```

Decode runtime DTO payloads for selected nodes/edges:

```sh
node .agents/skills/leaf/scripts/decode-runtime-dto-payloads.mjs \
  --graph path/to/graph.json \
  --node REQ_HTTP \
  --edge E02_REQ_TO_HTTP \
  --redact \
  --json
```

Capture a publicly browsable graph from the deployed Leafgon editor:

```sh
node .agents/skills/leaf/scripts/capture-leaf-editor.mjs \
  --domain breezyforest \
  --appid guides \
  --main \
  --output path/to/guides.jpg
```

Use `--spelldef <name>` instead of `--main` to isolate one exported spell graph.

Store a file through a named blob spelldef and verify it:

```sh
node .agents/skills/leaf/scripts/leaf-blob-storage.mjs store \
  --domain breezyforest \
  --appid guides \
  --spelldef storage \
  --file path/to/image.jpg \
  --description "Breezyforest Guides canvas image" \
  --token-env LEAFGON_API_TOKEN
```

Do not hand-edit encoded payloads without decoding them. Treat `nodes[].out_edges` as the runtime edge source unless current leaf-server and GhostOS evidence proves otherwise.

## Work across domains and apps

Treat `<domain-id>/<app-id>` as the complete graph address. Store one graph per
JSON file and declare every file and operation in a versioned batch manifest.
Plan without writes first:

```sh
node .agents/skills/leaf/scripts/leaf-graph-batch.mjs path/to/batch.json
```

Use the printed digest for an explicit local write or live apply. A live batch
is ordered orchestration across separate authorized `/qmgraphql` requests, not
an atomic cross-graph transaction. Re-query every affected address and stop on
the first failure.

For offline-only authoring, stop after local write plus local validation and do
not run live apply.

Set `graphs[].layout` in a local batch to run the bundled layout helpers after
every node/edge add or delete. The batch default is
`layout.algorithm: "semantic"` with a soft crossing penalty
(`crossingPenalty: 0.5`) unless overridden. Use
`layout.algorithm: "force-directed"` for the deterministic canvas-based
layout profile. These helpers update only encoded
`leaf.appdata.position.x/y`, using bundled editor-dimension heuristics to keep
rendered boxes in bounds and separated while returning geometry diagnostics for
review. Read
[references/multi-graph-batches.md](references/multi-graph-batches.md) for the
manifest shape and local-only boundary. When layout is enabled, start from a
full graph snapshot for each touched address (existing nodes plus planned
changes); do not run layout on a partial/new-only subset.

For mixed-plane human-readable topology, use the async
`scripts/lib/leaf-semantic-layout.mjs` helper with `elkjs@0.12.0`. It seeds only
the data plane with ELK, then constrains data edges left-to-right and lambda
and anchor edges top-to-bottom while running force dynamics between constraint
projections. It treats weak components across every edge type as separate graph
bodies. Its final compaction translates whole bodies without rotating them,
allows harmless component-envelope overlap, and preserves `boundaryPadding`
between every cross-body node rectangle and routed-edge segment. Use
`scripts/lib/leaf-topology-layout.mjs` when one global ELK Layered direction is
appropriate. Both helpers preserve non-coordinate node data and return local
route/geometry diagnostics. Treat routes as visualization output; leaf-server
currently persists node coordinates but has no routed-edge metadata contract.

## Use GhostOS from npm

Resolve the release at task time:

```sh
npm view ghostos@latest version
```

Install `ghostos@latest` with the target project's package manager when no version is pinned. If a version is specified, install and record that exact version. Load public APIs from `ghostos` or `ghostos/core`. Check [references/architecture.md](references/architecture.md) for selected-release module compatibility before choosing ESM import versus CommonJS require.

Run LEAFlisp against an installed npm version:

```sh
node .agents/skills/leaf/scripts/run-leaflisp.mjs \
  --code path/to/program.leaflisp \
  --input path/to/input.json
```

Pass `--version X.Y.Z` when the task pins GhostOS. The runner fails if the installed package does not match the resolved requested release.

## Preserve graph and runtime safety

- Preserve node UUID, graph identity, provenance, encoded `leaf.logic`, and source/target identity across CRUD operations.
- Keep `leafnodetype` aligned with decoded `leaf.logic.type`.
- Use `leafdataedge`, `leaflambdaedge`, and `leafanchoredge` only for their distinct planes.
- For every `leaflambdaedge`, keep the source dataflow component isolated from
  the target dataflow component: nodes in those two groups must not share a
  `leafoutflowport`.
- When a named bottle feeds LEAFlisp and its name should remain explicit, use a
  keyed `leafmixflow` join (for example `dictionary`, or runtime-equivalent
  `merge` where validated), then read payload values by key directly in the next
  LEAFlisp stage. Avoid repeated generic `isbottle`/`:_content` unwrap chains
  unless the local contract explicitly requires envelope handling there. Use
  `leafunbottle` only when the downstream contract is intentionally the
  anonymous raw content.
- Treat every unanchored construct that is not lambda-attached to a
  `leafspelldef` as part of the namespace's main graph. A
  `<domain-id>/<app-id>` namespace may have zero or one main graph, never
  multiple disconnected main graphs. Main runs while that graph page is open
  in a browser session; importing the namespace through `leafgraph` exposes
  its spellbook without activating main.
- Keep data work data-triggered; do not let generic control/config ticks replay latched side effects.
- Require explicit identity, bounded retry, and suitable idempotency for side-effecting elements.
- Do not use blocked `leafelement` names or assume a source file means an adapter is wired.
- Never print credentials, tokens, cookies, authorization headers, secret-bearing node data, or unredacted graph payloads.
- Never mutate an unspecified environment or graph. Treat production graph CRUD as a live-state mutation requiring explicit task scope.
- Keep node and edge UUIDs globally unique across a multi-graph batch because update/delete authorization resolves targets by UUID.

Stop for tech-lead direction before introducing a breaking DTO, edge type, GraphQL schema, auth, or deployment change.

## Validate proportionally

- Run the graph inspector before and after local graph edits.
- Run focused LEAFlisp or GhostOS execution tests using the resolved npm version.
- Re-query leaf-server after each live mutation group and assert IDs, payloads, topology, and component shape.
- For offline-only authoring, require reviewed batch digest, successful `--write-local`, post-write graph inspection for each changed file, and at least one `run-leaf-graph.mjs` execution check on changed executable fixtures.
- For offline task packs with explicit dependency specs, require a passing `validate-dag-contract.mjs` run plus passing `run-acceptance-vectors.mjs` results.
- If a task includes runtime/library code changes outside this skill, run that target project's documented checks.
- For ordinary LEAF programming, treat mutation acknowledgement plus authoritative re-query as the required persistence verification.

Validate this skill package after editing it:

```sh
.agents/skills/leaf/scripts/validate-skill.sh
```

At handoff, report summary, files changed, commands run, GhostOS version, graph/environment targeted, whether work stayed offline or touched live APIs, mutation acknowledgements (if any), verification results, and remaining risks.
