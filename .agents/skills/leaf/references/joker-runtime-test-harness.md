# Joker runtime test harness (local)

Use this harness to emulate browser **Joker menu → test** execution while
running through `ghostos.executeLEAFGraph` (no direct Blob API calls).

Script:

```sh
node .agents/skills/leaf/scripts/run-joker-runtime-test.mjs ...
```

Internally this delegates to `run-leafspelldef-test.mjs` with `--variant menu-test`.

## Inputs and context

- **Input payload**: pass the exact Joker payload you want under `--input`.
- **Runtime context**: pass host/runtime overrides through `--runtime-config`.
  For Blob delegated tests this is where `blobExecutionContext` goes.

Cross-namespace blob example files:

- `.agents/skills/leaf/references/examples/joker-runtime-input.blob-fetch-report.json`
- `.agents/skills/leaf/references/examples/joker-runtime-context.blob-cross-namespace.json`

## Example: `test2 -> test1` delegated Blob fetch

```sh
node .agents/skills/leaf/scripts/run-joker-runtime-test.mjs \
  --graph sessions/breezyforest-test2.graph.json \
  --target-nodeuuid 381f5785-2303-4d2f-aadc-3b3187ed7ae5 \
  --entry-refnode afe338fe-d749-4f7c-84a0-51eb78e01338 \
  --input .agents/skills/leaf/references/examples/joker-runtime-input.blob-fetch-report.json \
  --runtime-config .agents/skills/leaf/references/examples/joker-runtime-context.blob-cross-namespace.json
```

If provider policy allows the caller namespace, the expected output schema is:

- `ghostos.blob_data_file.v1` for allowed objects (for example `objectId=report`)

Expected denial shape for disallowed object IDs:

- `ghostos.blob_failure.v1` with `code=storage_denied`

## Notes

- Keep Joker input bottle-shaped for blob fetch tests (`_bname` + `_content`).
- Prefer setting `callerLeafspellNodeId` in runtime context.
- `callerLeafgraphNodeId` is optional with current server/runtime behavior.
