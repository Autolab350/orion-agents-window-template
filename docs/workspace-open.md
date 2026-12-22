# Workspace open — default front

**Canonical for:** the Agents Window home and workspace picker: how Orion starts, how a person picks a workspace folder, and how new sessions belong to that workspace.  
**Scope:** those opening UI elements, as part of the Agents Window replica in `docs/pane-redesign.md`. Engine, Settings, keys, and `/v1` wiring stay. Own Orion UI only. Builder owns how (`docs/recipe-trap.md`).  
**Related:** `docs/pane-redesign.md`, `docs/product.md`, `docs/from-here.md`, `docs/the-job.md`.  
**Doc index:** `docs/README.md`.  
**Evidence:** Cursor home + picker captures and the live Orion modal in `docs/references/cursor-agents-window-20261220/`.

Workspace pick belongs on that Agents Window home. The owner wants the UI elements themselves, close enough to test by hand.

---

## Owner intent (do not drop)

- Start from the beginning: open the app, then select the folder that is the workspace.
- The current Orion workspace is this repo. Selecting that folder should be as ordinary as picking a recent project.
- New sessions, and groups of sessions, belong to a workspace.
- Opening a workspace today means typing the exact folder address. Daily use needs the Agents Window picker.
- The home, chips, picker, and composer are the UI to replicate, so the owner can test the flow personally.
- Keep the already-wired OpenCode sessions, Settings, and `/v1` providers.

---

## North star — Cursor Agents Window home

Owner captures, 2026-12-20, same Linux Agents Window as `docs/pane-redesign.md`.

### New-agent home

Reference: [`new-agent-home.png`](references/cursor-agents-window-20261220/new-agent-home.png)

- Quiet empty pane. Composer sits in the middle.
- Above the composer: workspace chip (`orion`), branch (`main`), machine (`This Computer`).
- Placeholder: Plan, Build, `/` for skills, `@` for context.
- Mode chips under the composer: Plan New Idea, Multitask, Run in Cloud.

The first thing a person sees is that home: workspace chip, picker, and composer, ready to start work in a chosen workspace.

### Workspace picker

Reference: [`workspace-picker.png`](references/cursor-agents-window-20261220/workspace-picker.png)

Clicking the workspace chip opens a picker:

- Search field
- **Recents**, with the current workspace checked and shown by folder name (`Orion`)
- Other recent projects listed by name
- **This Computer**, **Remote**, **Use Existing…**

A person can search, pick a recent folder, or open an existing folder. The folder name is the label.

Match the usable local pieces in Orion’s own chrome: pick a folder, see recents by name, land in that workspace, start a session. Cursor cloud repos, Remote, and Run in Cloud are Cursor product surfaces. Orion stays a local OpenCode desk unless the owner later asks for those.

---

## Current Orion front

Reference: [`orion-open-workspace-modal.png`](references/cursor-agents-window-20261220/orion-open-workspace-modal.png)

Live desk on 2026-12-20:

- Boot opens straight into the last workspace, or the process folder (`server/index.ts`). There is no opening pick.
- The brand pill `Orion / <folder>` opens **Open Workspace Folder**.
- That modal is a text field plus **Open**. The current path is prefilled. Recents, when present, are full paths.
- Command palette can switch workspace if a person pastes an absolute path or `~/…` (`src/components/CommandPalette.tsx`).
- There is no native folder chooser on the desktop preload (`desktop/preload.cjs`).
- Health recents on this machine currently list only this repo.
- Switching workspace already reloads catalog, files, sessions, and diffs for the new folder (`handleSwitchWorkspace` in `src/App.tsx`). Sessions are stored per workspace directory.
- The sessions sidebar lists the current workspace. Parent sessions and subagent children are grouped there. There is no home that shows workspaces and their session groups.

The switch-and-reload machinery exists. The missing piece is a usable pick: open app, choose folder, see that workspace’s sessions, start a new one.

---

## What stays wired

| Already true | Where it lives |
|---|---|
| Active workspace + recents | `server/index.ts`, `server/providers.ts`, `/orion/health` |
| Switch workspace reloads desk state | `src/App.tsx` `handleSwitchWorkspace` |
| Sessions keyed by workspace directory | OpenCode + `refreshSessions` |
| Per-workspace open tabs / browser URL | `src/lib/sessionStore.ts` |
| Settings, keys, `/v1` | `docs/settings-clarity.md`, `docs/the-job.md` |

---

## Rails

- Own Orion UI. No Cursor iframe, no OpenCode iframe.
- Stay in-repo. Do not modify Objectwire or sibling desks.
- Keep OpenCode as the only agent runtime.
- Keep Settings, keys, `/v1`, sessions, and workspace switch/reload working.
- Local folders on this computer are the required pick. Do not add Cursor cloud billing, Remote, or GitHub repo clone as part of this job.
- No personal names in UI copy or docs.

---

## Pointers

- Cursor home + picker: `docs/references/cursor-agents-window-20261220/new-agent-home.png`, `workspace-picker.png`
- Live Orion modal: `docs/references/cursor-agents-window-20261220/orion-open-workspace-modal.png`
- Current modal: `src/components/WorkspaceModal.tsx`
- Brand pill + switch: `src/App.tsx`
- Palette path open: `src/components/CommandPalette.tsx`
- Workspace boot + recents: `server/index.ts`, `server/providers.ts`
- Agents Window UI replica: `docs/pane-redesign.md`
- Anti-recipe: `docs/recipe-trap.md`

---

## Done when

The owner can verify these on the live Orion window:

1. **Home.** Launching Orion shows the Agents Window home from the captures: workspace chip, composer, quiet chrome.
2. **Pick.** Clicking the workspace chip opens a picker. A folder on this computer can be chosen from recents or by opening an existing folder. Recents show the folder name.
3. **Current workspace.** Choosing this repo lands in the same workspace the desk uses today, with its files and sessions.
4. **Sessions.** After a workspace is chosen, new sessions belong to that workspace. Existing sessions for that workspace are reachable as a group.
5. **Switch.** Changing workspace from the home or from desk chrome loads the other folder’s sessions and files.
6. **Keep.** Settings, keys, `/v1` providers, and a real OpenCode session still work after the pick.
7. **Owner test.** The owner can open Orion, pick this repo, and start a session from that home without a walkthrough.

Human verification is the owner using that home on the live Orion window. This is Job 20 in `docs/from-here.md` §7.
