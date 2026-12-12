# SPA skill for end users

This guide is a public, end-user-facing playbook for building a browser SPA
with LEAF using `leafelement(html)` and ElementIO event bottles.

Use this when you want a practical path from content + graph wiring to a
working page in `https://www.leafgon.com/editor/<domain>/<appid>`.

## What this skill covers

- choosing an HTML delivery model for `leafelement(html)`;
- wiring click events through `doelementio`/`doscreenio`;
- routing navigation through gated bottles to `leafelement(href)`; and
- bootstrapping the browser bridge with `ghostos/elementio` or
  `@leafgon/elementio`.

For a full tutorial walk-through, see
`docs/TUTORIAL_WEB_APP_BREEZYFOREST_GUIDES.md`.

## Quick architecture pattern

```text
leaflisp(html source) -> leafelement(html) -> leafspelldef(app)
leafinflowport -> leafspell(app) -> gate(screenio) -> leafspell(show)
                                -> gate(elementio) -> transform -> gate(href-request) -> leafelement(href)
```

For spell-defined interactive listeners that must stay active across repeated
UI events, use `leafloopyspell`. Main (unanchored) runtime components already
run under host main-loop control and usually do not need this wrapper.

### `leafloopyspell` behavior reference

- Branch selection is mutually exclusive: if `_default` exists, it runs;
  `await` is used only when `_default` is absent.
- Default mode (no `bypass` label):
  `inport -> invoke(lambda) -> invoke output to outport`.
- `bypass` mode:
  `inport -> invoke(lambda) -> original inport data to outport`.
- `await` mode exit condition is:
  `await lambda returns true OR timeout reached`.
- `await` mode always has timeout enabled:
  - default: `60s`
  - override with `forever:60s`, `forever:1m`, `forever:2h`.
- `forever` in `_default` mode keeps listener semantics data-triggered
  (one invoke per incoming trigger) and still enforces timeout.

## Bridge bootstrap options

If your page JavaScript needs `doelementio`/`doscreenio`, install the bridge in
the HTML document loaded by `leafelement(html)`.

```js
import { installElementIOBridge } from "ghostos/elementio";
installElementIOBridge({ id: "app-frame" });
```

```js
import { installElementIOBridge } from "@leafgon/elementio";
installElementIOBridge({ id: "app-frame" });
```

```html
<script type="module">
  import { installElementIOBridge } from "https://esm.sh/@leafgon/elementio@0.2.41";
  installElementIOBridge({ id: "app-frame" });
</script>
```

```html
<script type="module">
  import { installElementIOBridge } from "https://cdn.jsdelivr.net/npm/@leafgon/elementio@0.2.41/+esm";
  installElementIOBridge({ id: "app-frame" });
</script>
```

Use pinned CDN versions. `jsDelivr` mirrors npm packages automatically.

## Event routing checklist

1. Emit a distinct bottle name from HTML (for example, `guide-nav`).
2. Gate by bottle name before transforms.
3. Normalize only approved href targets in transform logic.
4. Gate again before `leafelement(href)` (for example, `href-request`).
5. Re-query the graph after changes and verify no unrelated edge mutations.

## Prompt template (copy/paste)

> Build a minimal SPA in `<domain>/<appid>` using `leafelement(html)` and
> ElementIO navigation bottles. Use a reviewed local plan first, then apply a
> minimal patch: HTML emits `guide-nav` with `{topic, url}`, graph gates by
> bottle name, transforms to `href-request`, and routes to `leafelement(href)`.
> Keep naming stable and report changed node/edge UUIDs.

## Security reminders

- Keep API tokens in environment variables only (`LEAFGON_API_TOKEN`).
- Never paste token secrets into graph notes, prompts, or commits.
- Treat graph mutations as live-state updates; plan and review before apply.
