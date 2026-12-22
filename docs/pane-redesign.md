# Pane redesign — small Cursor Agents Window

**Canonical for:** Orion’s desk UI as a usable replica of the live Cursor / Grok Build Agents Window on Linux. The owner wants those UI elements themselves: plain chrome, new-agent home, workspace chip and picker, tab strip, composer, and companion surfaces (Files, Changes, Terminal, Browser) in the same pane.  
**Scope:** the Agents Window UI the owner can sit down and test. Engine, Settings, keys, and `/v1` wiring stay. Own Orion UI only. Builder owns how (`docs/recipe-trap.md`).  
**Related:** `docs/workspace-open.md`, `docs/product.md`, `docs/ui-lock.md`, `docs/chat-surface.md`, `docs/live-preview.md`, `docs/settings-clarity.md`, `docs/the-job.md`, `docs/from-here.md`.  
**Doc index:** `docs/README.md`.  
**Evidence:** live Linux captures in `docs/references/cursor-agents-window-20261220/`, taken 2026-12-20 against Grok Build / Cursor **3.35.11**.

This is a **redesign of the pane UI**. Engine, sessions, providers, Settings, browser host, terminal, review, and companion tabs stay. The shell the owner uses should be those Agents Window elements, close enough to test by hand.

The builder owns how. This file locks the outcome, the rails, and the done-when checks.

---

## Owner intent (do not drop)

- The goal is a literal replica of the Cursor / Grok Build Agents Window UI elements, so the desk is easier to use and the owner can test it personally.
- After those pieces are in, the owner wants to use Orion the way they already use Grok Build: same home, same small-window motion, same chat chrome, same tabs.
- Cursor on Linux is the look: color, type, buttons, spacing, quiet chrome.
- The small Cursor window is the layout model, including phone-sized use.
- Opening the app lands on that same home: workspace chip, picker, composer. Workspace pick is one of those UI elements (`docs/workspace-open.md`).
- Chat, Files, Changes, Terminal, and Browser live as tabs in **one** pane.
- A small window shows one surface at a time. Chat stays one tap away.
- On a small window, merge the companion surfaces and the agent/session tabs into that same strip, so agents, files, Changes, Terminal, and Browser can all be switched around like the Grok Build captures.
- Above the composer sit the live bubbles from the captures: Working, Plan, Browser, Changes, and the rest of that row.
- A running terminal should be openable inside that same window, with live status, so daily work does not need an extra desktop terminal.
- Agent work and the in-desk browser must still run against this redesigned pane, including using that browser while redesigning Orion itself.
- Keep what is already wired: OpenCode engine, Settings, custom `/v1` keys, sessions, streaming, Keep/Undo, terminal, in-desk Chromium.

Workspace pick and the Agents Window UI ship as one usable front, so the owner tests the same chrome they will use every day.

---

## What stays wired

Do not rip out working desk machinery to restyle the shell.

| Already true | Where it lives |
|---|---|
| OpenCode engine, sessions, streaming, modes | bridge + `src/App.tsx` + chat stream |
| Settings, providers, keys, custom `/v1` | `src/components/SettingsSurface.tsx`, `docs/settings-clarity.md`, `docs/the-job.md` |
| Composer, attach, models, stop/steer | `src/components/Composer.tsx`, `docs/chat-surface.md` |
| Companion tabs: Context, Code, Review, Terminal, Browser, Settings | `src/components/CompanionCanvas.tsx` |
| In-desk Chromium (`WebContentsView`), agent browser MCP | `docs/live-preview.md`, `desktop/browser-host.ts` |
| Keep / Undo / Review | chat review bar + Review pane |
| Health / Ping / engine supervision | desk chrome + `docs/engine-supervision-research.md` |
| Chat-side swap preference | Settings → Engine → Preferences |

Context vitals, cost, raw ledger, and system prompt stay honest OpenCode surfaces. They may move into the same tab system; they do not get replaced with fake telemetry.

---

## North star — live Cursor Agents Window on Linux

Observed on this machine, not from memory.

The window title is **Grok Build 3.35.11**. The package is still `cursor`. The UI is the Agents Window: File / Edit / View / Help, a single tab strip, one working surface, a quiet composer.

### Compact chat

Reference: [`chat-running.png`](references/cursor-agents-window-20261220/chat-running.png), [`chat-compact.png`](references/cursor-agents-window-20261220/chat-compact.png)

- Window around **548×842**. Chat fills the pane.
- Tabs sit in one row and truncate. One capture shows `Compan…`, `Files`, `Orion`. Another shows `Compan…`, `Changes`, `bash`.
- Transcript is plain text on a near-black field. Tool progress is muted (`Exploring 12 files…`).
- Composer is a rounded bar: `+`, placeholder, model chip (`Auto`), mic, send/stop.
- Footer is quiet: branch, machine.
- A **Browser** pill can sit above the composer when a browser surface exists.

### Mobile-size chat chrome

Owner captures, 2026-12-20, **500×800**: [`mobile-chat-working.png`](references/cursor-agents-window-20261220/mobile-chat-working.png), [`mobile-chat-review-plan.png`](references/cursor-agents-window-20261220/mobile-chat-review-plan.png), [`mobile-chat-review-plan-followup.png`](references/cursor-agents-window-20261220/mobile-chat-review-plan-followup.png).

These show the same Agents Window after it has been shrunk to a phone-like size. It is still one app:

- Tab strip stays at the top: truncated tabs, `+`, close.
- Chat fills the pane. Tool lines stay muted under the reply.
- A **1 New Message** chip can float over the stream.
- Action pills sit in one row above the composer: **Changes** with file count, **Plan**, **Create Branch & Commit** or **Commit & Push**, **Browser**, and a jump-to-bottom control.
- A **Review Plan** card can sit in the stream, with View Plan / Build Locally.
- Composer stays at the bottom: `+`, Send follow-up, model chip, mic, send/stop.
- Footer stays quiet: branch, This Computer.

Orion’s mobile-size window should keep this same chrome. Shrinking should not hide the rest of the desk or turn the window into a different layout.

A fixture of these elements lives in `template/` and can be opened at `http://127.0.0.1:5180`. 500×800 is the smallest size; the shell can expand. It is a complete clickable shell, including Orion’s browser new-tab pane. Agent thinking is gray and expandable. Features stay off. Existing Orion browser features will be configured into this shell later. The owner said that template looks right for a mobile app. It is the place to mark elements before migrating them into the live desk.

### Chat components: screenshot, subagent, Browser tab

Owner capture, 2026-12-20, **500×800**: [`chat-browser-screenshot-subagent.png`](references/cursor-agents-window-20261220/chat-browser-screenshot-subagent.png).

This is the same small Agents Window while chat is working. Three components sit together in that one pane:

- **Browser tab.** The tab strip includes a live Browser tab named from the page, here `Orion`, truncated with the other tabs. Opening that tab is the in-window browser; the current chat capture is still on the conversation.
- **Screenshot card.** In the stream, a rounded card shows a thumbnail of the page or window the agent looked at, the title `Orion`, the address `127.0.0.1:5173`, and an **Open Browser** button. That button is how the owner jumps from the chat preview into the Browser tab.
- **Subagent row.** A nested worker appears as a quiet stream row: a short id, the child title (`OpenCode Job 20 terminal`), a muted model/role chip (`Auto`), and one live status line (`Searching files…`). It is readable at a glance and sits in the same chat as the parent reply. Orion already has stream `SubagentCard`s (`docs/chat-surface.md`); the redesign should keep that visibility in this Agents Window chat chrome.

The same capture also shows the rest of the mobile chat chrome already listed above: **1 New Message**, muted tool progress, a **Working** status pill, **Plan** and **Browser** action pills, jump-to-bottom, rounded composer, and the quiet branch footer.

These pieces belong with the replica the owner will test by hand. Phase one remains Job 20 (home and workspace picker). The screenshot card, subagent row, and Browser tab are owner checks on the later chat and Browser jobs.

### Tabs as the small-window system

References: [`changes-tab.png`](references/cursor-agents-window-20261220/changes-tab.png), [`bash-owner.png`](references/cursor-agents-window-20261220/bash-owner.png), [`files-tab.png`](references/cursor-agents-window-20261220/files-tab.png), [`bash-tab.png`](references/cursor-agents-window-20261220/bash-tab.png)

On a small window, the active tab takes the whole pane:

- **Changes** shows the file / diff full width.
- **bash** shows the terminal full width.
- **Files** shows search, New File, and the tree.
- **Browser** shows the in-window page full width.
- **Chat** returns to the conversation.

That is the mobile-capable model: one active surface fills the small pane, and the rest of the desk stays one tab away. Tabs truncate. A close `×` sits on the active tab. `+` opens another surface.

The live Grok Build strip already mixes those kinds of tabs: the agent chat (`Compan…`), a file (`from-h…` / `Change`), `bash`, `Files`, and Browser (`Orion`). Orion today keeps session tabs on the chat island and companion tabs on the other island. On a small window those should come together, so switching an agent and switching a companion surface is the same tab motion.

### Built-in browser

References: [`browser-empty.png`](references/cursor-agents-window-20261220/browser-empty.png), [`browser-orion.png`](references/cursor-agents-window-20261220/browser-orion.png), [`browser-annotate.png`](references/cursor-agents-window-20261220/browser-annotate.png), [`browser-overflow.png`](references/cursor-agents-window-20261220/browser-overflow.png)

Live pass on 2026-12-20:

- Browser is a tab in the same strip, inside the Agents Window. The live chat capture [`chat-browser-screenshot-subagent.png`](references/cursor-agents-window-20261220/chat-browser-screenshot-subagent.png) shows that tab named `Orion` while chat still holds a screenshot card and **Open Browser**.
- Empty tab: back / forward / reload, URL field, Recents (Orion at `127.0.0.1:5173`). The follow-up composer stays at the bottom of that empty Browser tab.
- Loaded page: Orion desk rendered inside the Agents Window browser, with a floating **Working** bar over the page.
- Toolbar: **Annotate**, device toggle, more menu.
- Annotate: pick an element, “Describe the change”, Batch edits, dictate. Hint: hold Space to use the page, Esc to cancel.
- More menu: Copy URL, Capture Screenshot, Hard Reload, Clear Browsing History, Clear Cookies, Clear Cache.
- While Files or bash fills the pane, a **Working** pill stays visible so chat work is still reachable.

Orion already has in-desk Chromium. The redesign puts that browser in this tabbed pane, still under `docs/live-preview.md` (real `WebContentsView`). This live pass used that same Cursor Browser tab to load Orion itself, which is the “agent browser can work on this redesign” check.

Live Files and bash captures: [`files-tab.png`](references/cursor-agents-window-20261220/files-tab.png) shows search, New File, Recents, and the workspace tree. [`bash-tab.png`](references/cursor-agents-window-20261220/bash-tab.png) shows a real terminal filling the pane with the Working pill still on screen. [`changes-tab.png`](references/cursor-agents-window-20261220/changes-tab.png) shows an uncommitted diff filling the pane, with commit chrome at the top.

### Look sampled from the live window

These are observations for matching, not a token contract.

| Surface | Live Cursor sample |
|---|---|
| Main field | `#141414` `(20,20,20)` dominant |
| Deeper chrome / gutter | `#101010` / `#131313` / black window edge |
| Raised chip / tab | `#1f1f1f` |
| Hairline / hover | `#262626`–`#333333` |
| Primary text | `#f5f5f5` |
| Muted text | ~`#c1c1c1` / `#b9b9b9` |
| Type | system UI sans; terminal mono |
| Buttons | quiet icon buttons, circular send/stop, pill chips |

Current Orion tokens (`src/styles/orion.css`) sit nearby (`#121212` desk, `#0c0c0c` islands, 13px sans) but the **composition** is heavier: two bordered islands, denser top strip, health/pipe pill, Context board always in view. The owner called Cursor’s Linux UI plain and finished. The redesign should close that feel gap.

---

## Current Orion pane

Reference: [`orion-desk-before.png`](references/cursor-agents-window-20261220/orion-desk-before.png)

Live desk on 2026-12-20:

- Electron window **1440×920**, **min 960×620** (`desktop/main.ts`). The real app cannot shrink to the Cursor compact size.
- Owner check after the Job 20 home landed: the live Orion window sat at **960×920** and read as a square. The owner could not make it skinny. The live Grok Build window at the same time was **532×842**. Orion needs to shrink toward that skinny Agents Window size.
- Two islands: Context companion + chat. Chat-on-right preference is in use.
- Companion already has tabs (Context, Settings, New tab, Review, Terminal, Code, Browser).
- Below 860px the page hides the companion; the packaged window never reaches that width.
- Reopening companion under 860px puts chat and companion side by side in a narrow window.

The engine and tools are ahead of the pane. The missing piece is the Agents Window UI the owner can test: home and workspace picker, one tabbed surface, Cursor-plain chrome, small-window chat-and-tabs.

Wide-desk two-island use can remain available if it still feels right. Small-window use must become the Cursor tab model. The builder decides the wide layout; the small-window outcome is locked.

---

## Rails

- Own Orion UI. No Cursor iframe, no OpenCode iframe, no stock web chat embed.
- Stay in-repo. Do not modify Objectwire or sibling desks.
- No second agent runtime beside OpenCode.
- Keep Settings, keys, `/v1`, sessions, streaming, Keep/Undo, terminal, and in-desk Chromium working.
- Browser product path stays real `WebContentsView` (`docs/live-preview.md`).
- Do not clone Cursor branding, Auto routing, cloud billing, or proprietary assets. Match the plain Agents Window feel in Orion’s own chrome.
- Chat-side preference stays swap-only if it remains; island interiors stay unmirrored (`.cursor/plans/chat_side_setting_24d94b3b.plan.md`).
- No personal names in UI copy or docs.

---

## Pointers

- Live Cursor evidence: `docs/references/cursor-agents-window-20261220/`
- Current Orion desk: `src/App.tsx`, `src/styles/orion.css`, `src/components/*`
- Window min size: `desktop/main.ts`
- Vision / previous visual lock: `docs/product.md`, `docs/ui-lock.md`
- Chat / composer: `docs/chat-surface.md`
- Browser rails: `docs/live-preview.md`, `docs/agent-browser-v1-plan.md`
- Settings stay: `docs/settings-clarity.md`, `docs/the-job.md`
- Anti-recipe: `docs/recipe-trap.md`
- Cursor Agents Window docs (behavior, not a clone spec): [Agents Window](https://cursor.com/docs/agent/agents-window), [Browser](https://cursor.com/docs/agent/browser)

Objectwire kit (`~/Objectwire/.../template/orion`) is not present on this Linux machine. Prefer the live Cursor captures above over missing kit files.

---

## Done when

The owner can verify these without reading a plan:

1. **Same UI elements.** Opening Orion shows the Agents Window elements from the captures: quiet chrome, new-agent home, workspace chip, picker, composer, tab strip. The owner can use those controls without hunting through the current two-island desk.
2. **Workspace front.** From that home, a person picks a workspace folder and lands in that workspace’s sessions, as locked in `docs/workspace-open.md`.
3. **Look.** The pane reads as plain as the small Cursor Agents Window: near-black field, simple composer, restrained buttons.
4. **Keep.** A real OpenCode session still streams; Settings still manages keys and `/v1` providers; Browser, Terminal, Review, Files/Code, and Context still work.
5. **Tabs.** Chat, agent sessions, Files, Changes/Review, Terminal, and Browser can sit in one tab strip. `+` can open another surface. Closing a tab does not kill the session.
6. **Small window.** The Orion window can shrink toward phone size. At that size, the active tab fills the pane. Chat is one tab away. Companion surfaces and agent tabs can be switched in that same strip. Companion surfaces take the full pane when they are the active tab.
7. **Browser.** From that small window, Browser opens as a tab, can load a local URL such as Orion itself, and stays the in-desk Chromium pane.
8. **Agent + browser.** An Orion agent can still use the in-desk browser after the redesign. The redesigned pane is usable while that work is happening.
9. **Wide desk.** On a large window the desk remains a coding workplace: chat plus companion surfaces, without losing the tab model.
10. **Owner test.** The owner can open the live Orion window, pick this repo, start a session, switch tabs, open the in-window terminal, and use Browser, without a walkthrough. Daily use should feel like using Grok Build.

Human verification is the owner using the live Orion window.

---

## Owner-test order

Issue-only jobs live in `docs/from-here.md` §7. Each job is one owner check. The builder owns how.

| Job | Owner checks |
|---|---|
| 20 | Open Orion, see the Agents Window home, pick this repo, start a session |
| 21 | Run a real chat in that compact pane, including the mobile-size captures, Working / Plan bubbles, the screenshot card, and a live subagent row |
| 22 | Switch agent sessions, Files, Changes, and Terminal in one strip; each fills the pane. A running terminal can be opened in-window with live status |
| 23 | Open Browser as a tab from **Open Browser**, and load Orion itself |
| 24 | Shrink toward the 500×800 Agents Window size, keep the same merged tab strip, then run the full flow by hand |
