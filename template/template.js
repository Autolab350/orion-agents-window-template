const rail = [
  { id: "home", label: "Home" },
  { id: "chat", label: "Chat" },
  { id: "files", label: "Files" },
  { id: "changes", label: "Changes" },
  { id: "terminal", label: "Terminal" },
  { id: "newtab", label: "New tab" },
  { id: "browser", label: "Browser" },
  { id: "context", label: "Context" },
  { id: "code", label: "Code" },
  { id: "settings", label: "Settings" },
  { id: "annotate", label: "Annotate" },
];

const MIN_W = 500;
const MIN_H = 800;

const state = {
  view: "home",
  width: MIN_W,
  height: MIN_H,
  thoughtOpen: {},
  actionOpen: {},
  toolOpen: {},
  live: false,
  shellCount: 0,
  liveShell: false,
  workspacePath: "",
  reviewFiles: 0,
  reviewAdds: 0,
  workspace: "Orion",
  branch: "main",
  model: "Auto",
  pickerOpen: false,
  pickerQuery: "",
  menu: null,
  plusOpen: false,
  annotate: false,
  browserUrl: "",
  browserDraft: "",
  browserLoaded: false,
  browserMode: "Agent",
  selectedFile: "",
  fileContent: "",
  fileDraft: "",
  fileError: "",
  fileLoading: false,
  fileSaving: false,
  fileStatus: "",
  reviewDiffs: [],
  selectedSession: null,
  tabs: [{ id: "chat", kind: "chat", title: "Chat" }],
  sessions: [],
  messages: [],
  recents: ["Orion", "Desktop"],
  files: [".cursor", ".opencode", "docs", "src", "template", "package.json"],
  settingsSection: "providers",
  settingsSnap: null,
  settingsProviderId: null,
  settingsPresetsOpen: false,
  settingsAdvancedOpen: false,
  settingsModelFilter: "",
  settingsKeyOpen: null,
  settingsDraft: null,
  contextSnap: null,
  usageWindow: "today",
  usageRollup: null,
  usageModels: [],
  chatSide: "left",
  engineState: "",
  engineVersion: "",
  healthSnap: null,
};

const phone = document.getElementById("phone");
const nav = document.getElementById("nav");
const caption = document.getElementById("caption");

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");
}

function icon(name) {
  const icons = {
    sidebar:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.2" y="3" width="11.6" height="10" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.1 3v10" fill="none" stroke="currentColor" stroke-width="1.2"/></svg>',
    search:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="7.1" cy="7.1" r="3.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M9.8 9.8 13.2 13.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    back:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M9.6 3.6 5.2 8l4.4 4.4M5.4 8H13" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    forward:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M6.4 3.6 10.8 8l-4.4 4.4M10.6 8H3" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    settings:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="2.1" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8 2.4v1.5M8 12.1v1.5M2.4 8h1.5M12.1 8h1.5M4 4l1.1 1.1M10.9 10.9 12 12M12 4l-1.1 1.1M5.1 10.9 4 12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    reload:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M12.4 8A4.4 4.4 0 1 1 10.8 4.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><path d="M10.2 2.8h2.6V5.4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    more:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="3.6" cy="8" r="1" fill="currentColor"/><circle cx="8" cy="8" r="1" fill="currentColor"/><circle cx="12.4" cy="8" r="1" fill="currentColor"/></svg>',
    plus:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.2v9.6M3.2 8h9.6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    close:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.2 4.2 11.8 11.8M11.8 4.2 4.2 11.8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round"/></svg>',
    mic:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="6.1" y="2.4" width="3.8" height="6.4" rx="1.9" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.4 8.1a3.6 3.6 0 0 0 7.2 0M8 11.7v1.9" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    send:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 12.4V3.8M4.4 7.2 8 3.6l3.6 3.6" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    down:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.6v8.8M4.4 8.8 8 12.4l3.6-3.6" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    key:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="6.1" cy="8" r="2.3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M8.2 8h5.1M11.4 8v2.1" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    wallet:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.4" y="4.2" width="11.2" height="8.2" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.4 6.6h11.2M10.4 9.4h1.8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    cpu:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="4.2" y="4.2" width="7.6" height="7.6" rx="1.2" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M6.2 2.6v1.6M9.8 2.6v1.6M6.2 11.8v1.6M9.8 11.8v1.6M2.6 6.2h1.6M2.6 9.8h1.6M11.8 6.2h1.6M11.8 9.8h1.6" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    sliders:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3 5.2h10M3 10.8h10" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/><circle cx="6.2" cy="5.2" r="1.4" fill="#141414" stroke="currentColor" stroke-width="1.2"/><circle cx="9.8" cy="10.8" r="1.4" fill="#141414" stroke="currentColor" stroke-width="1.2"/></svg>',
    file:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M4.4 2.8h5.1L12 5.3v7.9H4.4z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M9.4 2.8V5.4H12" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    trash:
      '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M3.6 4.6h8.8M6.2 4.6V3.4h3.6v1.2M5 4.6l.5 8h5l.5-8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
  };
  return icons[name] || "";
}

function tabTitle(tab) {
  return tab.title;
}

function tabIcon(kind) {
  const icons = {
    chat: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.4" y="3.2" width="11.2" height="8.2" rx="1.5" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M5.2 11.4 4 13.4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    files: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M2.6 5.1h3.5l1.1 1.2h6.2v6.2H2.6z" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/><path d="M2.6 5.1V4.2h3.2l.8 0.9" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>',
    changes: '<svg viewBox="0 0 16 16" aria-hidden="true"><path d="M8 3.4v9.2M3.4 8h9.2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/></svg>',
    terminal: '<svg viewBox="0 0 16 16" aria-hidden="true"><rect x="2.3" y="3.2" width="11.4" height="9.6" rx="1.4" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M4.4 6.2 6.3 8 4.4 9.8M7.4 10.1h4" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/></svg>',
    browser: '<svg viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="5.3" fill="none" stroke="currentColor" stroke-width="1.2"/><path d="M2.8 8h10.4M8 2.7c1.7 1.8 2.5 3.5 2.5 5.3S9.7 11.5 8 13.3C6.3 11.5 5.5 9.8 5.5 8S6.3 4.5 8 2.7z" fill="none" stroke="currentColor" stroke-width="1.1"/></svg>',
  };
  return icons[kind] || "";
}

const TAB_KINDS = new Set(["chat", "files", "changes", "terminal", "browser"]);

function ensureTab(kind, title) {
  if (!TAB_KINDS.has(kind)) return null;
  let tab = state.tabs.find((item) => item.kind === kind);
  if (!tab) {
    tab = { id: `${kind}-${state.tabs.length + 1}`, kind, title: title || kind };
    state.tabs.push(tab);
  }
  return tab;
}

function openView(kind, title) {
  if (kind === "home") {
    state.view = "home";
    state.plusOpen = false;
    state.menu = null;
    render();
    return;
  }
  const tabKind =
    kind === "annotate" || kind === "newtab" || kind === "browser"
      ? "browser"
      : kind === "code"
        ? "files"
        : kind;
  const tab = ensureTab(tabKind, title);
  if (tab && kind === "chat") tab.title = "Chat";
  if (tab && (kind === "files" || kind === "code")) tab.title = "Files";
  if (tab && kind === "changes") tab.title = "Changes";
  if (tab && kind === "terminal") tab.title = "bash";
  state.view = kind === "annotate" ? "browser" : kind;
  if (kind === "code" && title) state.selectedFile = title;
  if (kind === "annotate") {
    state.browserLoaded = true;
    state.browserUrl = state.browserUrl || "127.0.0.1:5173";
    state.annotate = true;
  }
  if (kind === "browser" || kind === "annotate") {
    state.browserLoaded = true;
    state.browserUrl = state.browserUrl || "127.0.0.1:5173";
    const browserTab = ensureTab("browser", "Orion");
    if (browserTab) browserTab.title = "Orion";
  }
  if (kind === "newtab") {
    state.browserLoaded = false;
    state.annotate = false;
    const browserTab = ensureTab("browser", "New tab");
    if (browserTab) browserTab.title = "New tab";
  }
  state.plusOpen = false;
  state.menu = null;
  render();
  if (state.view === "chat") {
    void loadChat();
    void loadContext();
  }
  if (state.view === "context") void loadContext();
  if (state.view === "settings") void loadSettings();
  if (state.view === "code" && state.selectedFile && !state.fileLoading && state.fileDraft === "" && !state.fileError) {
    void loadOpenFile(state.selectedFile);
  }
}

function closeTab(id) {
  const closing = state.tabs.find((tab) => tab.id === id);
  state.tabs = state.tabs.filter((tab) => tab.id !== id);
  if (closing && (closing.kind === "browser" || state.view === "newtab" || state.view === "browser")) {
    state.browserLoaded = false;
    state.annotate = false;
  }
  if (!state.tabs.length) {
    state.view = "home";
    render();
    return;
  }
  const viewKind =
    state.view === "code" ? "files" : state.view === "newtab" || state.view === "browser" ? "browser" : state.view;
  const active = state.tabs.find((tab) => tab.kind === viewKind) || state.tabs[0];
  state.view = active.kind === "browser" ? (state.browserLoaded ? "browser" : "newtab") : active.kind;
  render();
  if (state.view === "chat") void loadChat();
}

function renderRail() {
  nav.innerHTML = rail
    .map(
      (item) =>
        `<button type="button" data-rail="${item.id}" class="${
          state.view === item.id || (item.id === "annotate" && state.annotate) ? "on" : ""
        }">${item.label}</button>`
    )
    .join("");
}

function tabsHtml() {
  const activeKind =
    state.view === "home"
      ? ""
      : state.view === "code"
        ? "files"
        : state.view === "browser" || state.view === "newtab"
          ? "browser"
          : state.view;
  return `
    <div class="tabs">
      ${state.tabs
        .map((tab) => {
          const on = tab.kind === activeKind;
          return `<button class="tab ${on ? "on" : ""}" type="button" data-tab="${tab.kind}"><span class="tab-icon">${tabIcon(tab.kind)}</span><span class="tab-label">${escapeHtml(tabTitle(tab))}</span>${
            on ? `<span class="tab-x" data-close-tab="${tab.id}" title="Close">${icon("close")}</span>` : ""
          }</button>`;
        })
        .join("")}
      <button class="tab plus" type="button" data-plus aria-label="New tab">${icon("plus")}</button>
    </div>
    ${
      state.plusOpen
        ? `<div class="menu-pop plus-menu">
            <button class="menu-item" type="button" data-open="chat">Chat</button>
            <button class="menu-item" type="button" data-open="files">Files</button>
            <button class="menu-item" type="button" data-open="changes">Changes</button>
            <button class="menu-item" type="button" data-open="terminal">bash</button>
            <button class="menu-item" type="button" data-open="newtab">New tab</button>
            <button class="menu-item" type="button" data-open="browser">Browser</button>
          </div>`
        : ""
    }
  `;
}

function composerHtml(placeholder, docked) {
  return `
    <div class="composer-wrap ${docked ? "docked" : ""}">
    <form class="composer ${docked ? "docked" : ""}" data-composer>
      <textarea rows="2" placeholder="${placeholder}"></textarea>
      <div class="composer-foot">
        <button class="round" type="button" data-new-session aria-label="New session">${icon("plus")}</button>
        <span class="grow"></span>
        <button class="chip quiet" type="button" data-menu="model">${escapeHtml(state.model)} ▾</button>
        <button class="round" type="button" title="Dictate" aria-label="Dictate">${icon("mic")}</button>
        <button class="send" type="submit" aria-label="Send">${icon("send")}</button>
      </div>
    </form>
    ${
      state.menu === "model"
        ? `<div class="menu-pop model-menu">
            <button class="menu-item ${state.model === "Auto" ? "on" : ""}" type="button" data-model="Auto">Auto</button>
            <button class="menu-item ${state.model === "Plan" ? "on" : ""}" type="button" data-model="Plan">Plan</button>
            <button class="menu-item ${state.model === "Build" ? "on" : ""}" type="button" data-model="Build">Build</button>
          </div>`
        : ""
    }
    </div>
  `;
}

function contextPercent() {
  const snap = state.contextSnap;
  if (!snap?.limit) return null;
  return Math.min(100, Math.round((snap.windowTokens / snap.limit) * 100));
}

function footerHtml() {
  const pct = contextPercent();
  const label = pct == null ? "—" : `${pct}%`;
  return `<footer class="footer"><span>${escapeHtml(state.workspace)}</span><button class="pill footer-ctx" type="button" data-open="context" title="Context used">${escapeHtml(label)}</button></footer>`;
}

function actionRowHtml() {
  const session = state.sessions.find((item) => item.id === state.selectedSession);
  const terminalActive = state.liveShell || state.tabs.some((tab) => tab.kind === "terminal");
  const planActive = state.model === "Plan" || session?.agent === "plan";
  const browserActive = state.browserLoaded && state.browserMode === "Agent" && state.tabs.some((tab) => tab.kind === "browser");
  return `
      <div class="action-row">
        ${
          terminalActive
            ? `<button class="pill" type="button" data-open="terminal">Terminal${
                state.shellCount ? ` ${state.shellCount}` : ""
              }</button>`
            : ""
        }
        ${planActive ? `<button class="pill" type="button">Plan</button>` : ""}
        ${browserActive ? `<button class="pill" type="button" data-open="browser">Browser</button>` : ""}
        ${state.annotate ? `<button class="pill" type="button" data-annotate>Annotate</button>` : ""}
        <button class="pill icon-pill" type="button" data-jump-latest aria-label="Jump to latest">${icon("down")}</button>
      </div>`;
}

function homeHtml() {
  const recents = state.recents.filter((name) =>
    !state.pickerQuery || name.toLowerCase().includes(state.pickerQuery.toLowerCase())
  );
  return `
    <div class="view">
      <div class="toolbar">
        <button class="icon-btn" type="button" aria-label="Sidebar">${icon("sidebar")}</button>
        <button class="icon-btn" type="button" aria-label="Search">${icon("search")}</button>
        <button class="icon-btn" type="button" aria-label="Back">${icon("back")}</button>
        <button class="icon-btn" type="button" aria-label="Forward">${icon("forward")}</button>
        <span class="grow"></span>
        <button class="icon-btn" type="button" data-open="settings" aria-label="Settings">${icon("settings")}</button>
      </div>
      <div class="home-body">
        <div class="chip-anchor">
          <div class="chips">
            <button class="chip" type="button" data-picker>${escapeHtml(state.workspace)} ▾</button>
          </div>
          ${
            state.pickerOpen
              ? `<div class="picker">
                  <div class="search"><input id="picker-search" placeholder="Search folders…" value="${escapeHtml(state.pickerQuery)}" /></div>
                  <p class="group">Recents</p>
                  ${recents
                    .map(
                      (name) =>
                        `<button class="pick-row ${name === state.workspace ? "on" : ""}" type="button" data-workspace="${name}"><span>${escapeHtml(name)}</span><span>${
                          name === state.workspace ? "✓" : ""
                        }</span></button>`
                    )
                    .join("")}
                  <p class="group">Workspaces</p>
                  <button class="pick-row" type="button" data-workspace="Orion">Open folder</button>
                </div>`
              : ""
          }
        </div>
        ${composerHtml("Plan, Build, / for skills, @ for context", false)}
        <div class="home-pills">
          <button class="pill" type="button">Plan New Idea</button>
          <button class="pill" type="button">Multitask</button>
        </div>
        <div class="session-list">
          <div class="session-head muted">${escapeHtml(state.workspace)}</div>
          ${
            state.sessions.filter((session) => !session.parentID).length
              ? state.sessions
                  .filter((session) => !session.parentID)
                  .map(
                    (session) =>
                      `<button class="session-row ${session.id === state.selectedSession ? "on" : ""}" type="button" data-session="${session.id}">${escapeHtml(
                        session.title || "New session"
                      )}</button>`
                  )
                  .join("")
              : `<p class="muted">No sessions in this workspace yet.</p>`
          }
        </div>
      </div>
    </div>
  `;
}

function thoughtHtml(message) {
  const id = message.id || "thought";
  const open = message.live ? state.thoughtOpen[id] !== false : Boolean(state.thoughtOpen[id]);
  const label = message.live
    ? "Thinking…"
    : message.seconds
      ? `Thought ${message.seconds}s`
      : "Thought";
  return `
    <div class="thought-wrap">
      <button class="thought-btn ${message.live ? "live" : ""}" type="button" data-thought="${id}" aria-expanded="${open}">
        <span>${label}</span>
      </button>
      ${open ? `<div class="thought-body">${escapeHtml(message.text)}</div>` : ""}
    </div>
  `;
}

function inlineText(text) {
  return escapeHtml(text)
    .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" data-href="$2">$1</a>')
    .replace(/(https?:\/\/[^\s<]+)/g, '<a href="$1" data-href="$1">$1</a>')
    .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
    .replace(/`([^`]+)`/g, "<code>$1</code>");
}

function richText(text) {
  const blocks = String(text || "").split(/\n{2,}/);
  return blocks
    .map((block) => {
      const lines = block.split("\n");
      if (lines.length >= 2 && lines.every((line) => /^\s*[-*]\s+/.test(line))) {
        return `<ul class="msg-list">${lines
          .map((line) => `<li>${inlineText(line.replace(/^\s*[-*]\s+/, ""))}</li>`)
          .join("")}</ul>`;
      }
      if (lines.length >= 2 && lines.every((line) => /^\s*\d+\.\s+/.test(line))) {
        return `<ol class="msg-list">${lines
          .map((line) => `<li>${inlineText(line.replace(/^\s*\d+\.\s+/, ""))}</li>`)
          .join("")}</ol>`;
      }
      if (
        lines.length >= 2 &&
        lines[0].includes("|") &&
        /^\s*\|?\s*:?-{3,}/.test(lines[1] || "")
      ) {
        const rows = lines.filter((line) => !/^\s*\|?\s*:?-{3,}/.test(line));
        return `<table class="msg-table">${rows
          .map((line, index) => {
            const cells = line
              .split("|")
              .map((cell) => cell.trim())
              .filter(Boolean);
            const tag = index === 0 ? "th" : "td";
            return `<tr>${cells.map((cell) => `<${tag}>${inlineText(cell)}</${tag}>`).join("")}</tr>`;
          })
          .join("")}</table>`;
      }
      return `<p>${lines.map((line) => inlineText(line)).join("<br>")}</p>`;
    })
    .join("");
}

function classifyHref(raw) {
  let path = String(raw || "").trim();
  if (!path) return { kind: "outside" };
  if (/^https?:\/\//i.test(path)) return { kind: "url", url: path };
  if (/^file:\/\//i.test(path)) {
    try {
      const url = new URL(path);
      if (url.hostname && url.hostname !== "localhost") return { kind: "outside" };
      path = decodeURIComponent(url.pathname);
    } catch {
      return { kind: "outside" };
    }
  }
  if (path.startsWith("~") || /^[a-z][a-z\d+.-]*:/i.test(path)) return { kind: "outside" };
  const workspace = state.workspacePath;
  if (!workspace) return { kind: "file", path };
  const normalize = (value) => {
    const parts = [];
    for (const part of value.split("/")) {
      if (!part || part === ".") continue;
      if (part === "..") parts.pop();
      else parts.push(part);
    }
    return `/${parts.join("/")}`;
  };
  const root = normalize(workspace);
  const absolute = normalize(path.startsWith("/") ? path : `${root}/${path}`);
  const prefix = root === "/" ? "/" : `${root}/`;
  if (absolute.startsWith(prefix) && absolute.length > prefix.length) {
    return { kind: "file", path: absolute.slice(prefix.length) };
  }
  return { kind: "outside" };
}

function openFile(raw) {
  const target = classifyHref(raw);
  if (target.kind === "url") {
    state.browserUrl = target.url;
    state.browserLoaded = true;
    openView("browser", "Orion");
    return;
  }
  if (target.kind !== "file") return;
  const alreadyOpen =
    state.selectedFile === target.path &&
    !state.fileLoading &&
    (state.fileDraft !== "" || Boolean(state.fileError));
  state.selectedFile = target.path;
  if (!alreadyOpen) {
    state.fileLoading = true;
    state.fileError = "";
    state.fileStatus = "";
    state.fileDraft = "";
    state.fileContent = "";
  }
  openView("code", target.path);
  if (!alreadyOpen) void loadOpenFile(target.path);
}

function basename(path) {
  return String(path || "")
    .split("/")
    .filter(Boolean)
    .pop() || String(path || "");
}

function fileKind(path) {
  const name = basename(path).toLowerCase();
  const ext = name.includes(".") ? name.slice(name.lastIndexOf(".") + 1) : "";
  if (["js", "mjs", "cjs", "ts", "tsx", "jsx"].includes(ext)) return "JS";
  if (ext === "css") return "#";
  if (["html", "htm"].includes(ext)) return "<>";
  if (["md", "mdx"].includes(ext)) return "MD";
  if (ext === "json") return "{}";
  if (["png", "jpg", "jpeg", "gif", "webp", "svg"].includes(ext)) return "IMG";
  if (["py"].includes(ext)) return "PY";
  return ext ? ext.slice(0, 3).toUpperCase() : "·";
}

function changedFileRow(diff, compact) {
  const label = compact ? basename(diff.file) : diff.file;
  return `
    <div class="review-file">
      <span class="file-kind" title="${escapeHtml(diff.file)}">${escapeHtml(fileKind(diff.file))}</span>
      <button class="review-file-path" type="button" data-open-file data-file="${escapeHtml(diff.file)}" title="${escapeHtml(diff.file)}">${escapeHtml(label)}</button>
      <span class="diff-plus">+${diff.additions || 0}</span>
      <span class="diff-minus">−${diff.deletions || 0}</span>
      ${compact ? "" : `<button class="review-open" type="button" data-open-file data-file="${escapeHtml(diff.file)}">Open</button>`}
    </div>`;
}

function sortedDiffs() {
  return [...(state.reviewDiffs || [])].sort((a, b) => {
    const rank = (file) => (String(file).startsWith(".test-tmp/") ? 1 : 0);
    return rank(a.file) - rank(b.file) || String(a.file).localeCompare(String(b.file));
  });
}

function filesChangedHtml() {
  const diffs = sortedDiffs();
  const count = diffs.length;
  return `
    <div class="changed-card">
      <div class="changed-head">
        <span>${count} ${count === 1 ? "file changed" : "files changed"}</span>
        <span class="grow"></span>
        <button class="changed-review" type="button" data-open="changes">Review</button>
      </div>
      ${
        count
          ? `<div class="changed-list">${diffs.map((diff) => changedFileRow(diff, true)).join("")}</div>`
          : ""
      }
    </div>
  `;
}

function toolLineLabel(item) {
  const name = String(item.name || "").toLowerCase();
  if (name === "read") return `Read ${basename(item.path || item.target)}`;
  if (name === "grep" || name === "search") return `Searched ${item.target}`;
  if (name === "glob" || name === "list" || name === "ls" || name === "find") {
    return `Listed ${item.target}`;
  }
  if (name === "edit" || name === "write" || name === "patch" || name === "apply_patch") {
    return `Edited ${basename(item.path || item.target)}`;
  }
  if (name === "shell" || name === "bash") return `Ran ${item.target}`;
  if (name.includes("browser")) return item.target && item.target !== item.name ? item.target : item.name;
  return item.target && item.target !== item.name ? `${item.name} ${basename(item.target)}` : item.name;
}

function editCounts(item) {
  if (typeof item.additions === "number" || typeof item.deletions === "number") {
    return { adds: item.additions || 0, dels: item.deletions || 0 };
  }
  if (!item.oldString && !item.newString) return null;
  return {
    adds: item.newString ? String(item.newString).split("\n").length : 0,
    dels: item.oldString ? String(item.oldString).split("\n").length : 0,
  };
}

function parsePatch(patch) {
  const rows = [];
  let oldLine = 0;
  let newLine = 0;
  let inHunk = false;
  for (const raw of String(patch || "").split("\n")) {
    const hunk = raw.match(/^@@\s+-(\d+)(?:,(\d+))?\s+\+(\d+)(?:,(\d+))?\s+@@/);
    if (hunk) {
      oldLine = Number(hunk[1]);
      newLine = Number(hunk[3]);
      inHunk = true;
      continue;
    }
    if (!inHunk || raw.startsWith("\\ No newline")) continue;
    if (raw.startsWith("+")) {
      rows.push({ kind: "add", lineNo: newLine, text: raw.slice(1) });
      newLine += 1;
    } else if (raw.startsWith("-")) {
      rows.push({ kind: "del", lineNo: oldLine, text: raw.slice(1) });
      oldLine += 1;
    } else if (raw.startsWith(" ") || raw === "") {
      rows.push({ kind: "ctx", lineNo: newLine, text: raw.startsWith(" ") ? raw.slice(1) : raw });
      oldLine += 1;
      newLine += 1;
    }
  }
  return rows;
}

function fallbackDiffRows(item) {
  const rows = [];
  if (item.oldString) {
    String(item.oldString)
      .split("\n")
      .forEach((text, index) => rows.push({ kind: "del", lineNo: index + 1, text }));
  }
  if (item.newString) {
    String(item.newString)
      .split("\n")
      .forEach((text, index) => rows.push({ kind: "add", lineNo: index + 1, text }));
  }
  return rows;
}

function diffRowsHtml(item) {
  const rows = item.patch ? parsePatch(item.patch) : fallbackDiffRows(item);
  return rows
    .map(
      (row) => `
        <div class="diff-row ${row.kind}">
          <span class="diff-sign">${row.kind === "add" ? "+" : row.kind === "del" ? "−" : ""}</span>
          <span class="diff-lineno">${row.lineNo ?? ""}</span>
          <span class="diff-linetext">${escapeHtml(row.text)}</span>
        </div>`
    )
    .join("");
}

function codeLinesHtml(text) {
  return String(text || "")
    .split("\n")
    .slice(0, 80)
    .map((line) => {
      const numbered = line.match(/^\s*(\d+):\s?(.*)$/);
      if (numbered) {
        return `<div class="code-line"><span class="ln">${escapeHtml(numbered[1])}</span><span class="lc">${escapeHtml(numbered[2])}</span></div>`;
      }
      const kind = line.startsWith("+") ? "add" : line.startsWith("-") ? "del" : "";
      return `<div class="code-line ${kind}"><span class="lc">${escapeHtml(line)}</span></div>`;
    })
    .join("");
}

function toolOutputHtml(item) {
  const counts = editCounts(item);
  const file = item.path
    ? `<button class="code-file" type="button" data-file="${escapeHtml(item.path)}" data-open-file>${escapeHtml(basename(item.path))}</button>`
    : "";
  if (counts || item.patch) {
    const rows = diffRowsHtml(item);
    if (!rows) return "";
    return `
      <div class="code-pane diff-pane">
        ${file ? `<div class="code-pane-head">${file}</div>` : ""}
        <div class="diff-body">${rows}</div>
      </div>
    `;
  }
  const body = item.output || "";
  if (!body) return "";
  return `
    <div class="code-pane">
      ${file ? `<div class="code-pane-head">${file}</div>` : ""}
      <div class="code-pane-body">${codeLinesHtml(body)}</div>
    </div>
  `;
}

function toolCardHtml(item) {
  const open = Boolean(state.toolOpen[item.id]);
  const counts = editCounts(item);
  return `
    <div class="stream-item ${open ? "open" : ""}">
      <button class="stream-row" type="button" data-tool="${item.id}" data-opencode-tool="${escapeHtml(item.name)}" aria-expanded="${open}" title="${escapeHtml(item.target)}">
        <span class="stream-label">${escapeHtml(toolLineLabel(item))}</span>
        ${counts ? `<span class="stream-adds">+${counts.adds}</span><span class="stream-dels">-${counts.dels}</span>` : ""}
        <span class="stream-chev">${open ? "▾" : ""}</span>
      </button>
      ${open ? toolOutputHtml(item) : ""}
    </div>
  `;
}

function actionHtml(message) {
  const open = Boolean(state.actionOpen[message.id]);
  return `
    <div class="stream-item explore ${open ? "open" : ""}">
      <button class="stream-row" type="button" data-action="${message.id}" data-opencode-tools="${escapeHtml((message.items || []).map((item) => item.name).join(","))}" aria-expanded="${open}">
        <span class="stream-label">${escapeHtml(message.label)}</span>
        ${message.live ? `<span class="stream-live">running</span>` : ""}
        <span class="stream-chev">${open ? "▾" : ""}</span>
      </button>
      ${open ? `<div class="stream-nest">${(message.items || []).map(toolCardHtml).join("")}</div>` : ""}
    </div>
  `;
}

function chatHtml() {
  const children = state.sessions.filter((item) => item.parentID && item.parentID === state.selectedSession);
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="chat-body">
        ${
          state.messages.length
            ? state.messages
                .map((message) => {
                  if (message.type === "thought") return thoughtHtml(message);
                  if (message.type === "action") return actionHtml(message);
                  if (message.type === "tool") return toolCardHtml(message);
                  if (message.type === "user") return `<div class="msg user">${richText(message.text)}</div>`;
                  return `<div class="msg assistant">${richText(message.text)}</div>`;
                })
                .join("")
            : `<p class="muted">Open a session to read the live OpenCode stream.</p>`
        }
        ${children
          .map(
            (child) =>
              `<button class="subagent" type="button" data-session="${child.id}"><strong>${escapeHtml(
                child.title || "Worker"
              )}</strong><span class="role">${escapeHtml(child.agent || "subagent")}</span><p>Open child session</p></button>`
          )
          .join("")}
      </div>
      ${filesChangedHtml()}
      ${actionRowHtml()}
      ${composerHtml("Send follow-up", true)}
      ${footerHtml()}
    </div>
  `;
}

function filesHtml() {
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="files-bar">
        <div class="files-search-wrap grow"><input class="files-search" placeholder="Files, Folders…" /></div>
      </div>
      <div class="surface">
        <button class="file-row" type="button" data-open="code">New File</button>
        <p class="group">Recents</p>
        <div class="file-tree">
          ${state.files
            .map(
              (name) =>
                `<button class="file-row ${name === state.selectedFile ? "on" : ""}" type="button" data-file="${name}">${name}</button>`
            )
            .join("")}
        </div>
      </div>
      <button class="working-pill" type="button" data-open="chat">Working</button>
    </div>
  `;
}

function changesHtml() {
  const diffs = sortedDiffs();
  const rows = diffs.length
    ? diffs.map((diff) => changedFileRow(diff, false)).join("")
    : `<p class="muted review-empty">No uncommitted files.</p>`;
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="changes-bar">
        <span class="muted">${diffs.length} ${diffs.length === 1 ? "file changed" : "files changed"}</span>
        <span class="grow"></span>
        <button class="pill" type="button">Create Branch & Commit</button>
      </div>
      <div class="review-list">${rows}</div>
      <button class="working-pill" type="button" data-open="chat">Working</button>
    </div>
  `;
}

function terminalHtml() {
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="surface-head" style="padding:8px 14px">bash</div>
      <pre class="term">user@linux:~/Orion ▮</pre>
      <button class="working-pill" type="button" data-open="chat">Working</button>
    </div>
  `;
}

function tile(kind, title, sub, keys) {
  return `
    <button class="tile" type="button" data-open="${kind}">
      <span class="tile-lead">
        <span>${title}</span>
        ${sub ? `<span class="tile-text"><span class="tile-sub">${sub}</span></span>` : ""}
      </span>
      <span class="keys">${keys.map((key) => `<span class="key">${key}</span>`).join("")}</span>
    </button>
  `;
}

function browserChrome(loaded) {
  return `
    <div class="browser-bar">
      <button class="tool" type="button" aria-label="Back">${icon("back")}</button>
      <button class="tool" type="button" aria-label="Forward">${icon("forward")}</button>
      <button class="tool" type="button" aria-label="Reload">${icon("reload")}</button>
      <form class="url-wrap" data-url>
        <span class="agent-pill">${escapeHtml(state.browserMode)}</span>
        <input class="url-input" name="url" placeholder="Enter URL or search…" value="${escapeHtml(
          loaded ? state.browserUrl : state.browserDraft
        )}" />
      </form>
      <button class="tool hand-btn" type="button" data-hand title="You" aria-label="You">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M6.1 7.1V3.7c0-.7.5-1.2 1.1-1.2s1.1.5 1.1 1.2v3.1" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M8.3 6.8V3.3c0-.6.5-1.1 1.1-1.1s1.1.5 1.1 1.1v3.7" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round"/>
          <path d="M10.5 6.9V4.4c0-.6.5-1.1 1.1-1.1s1 .5 1 1.1v4.3c0 2.3-1.5 4.1-3.8 4.1H7.4c-1.5 0-2.5-.7-3.2-1.8L3.1 9.2c-.3-.5-.1-1.1.4-1.4.5-.3 1.1-.1 1.4.3l1.2 1.6V5.1c0-.7.5-1.2 1.1-1.2s1.1.5 1.1 1.2v2" fill="none" stroke="currentColor" stroke-width="1.2" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
      </button>
      <button class="chip" type="button" data-annotate>Annotate</button>
      <button class="tool" type="button" data-menu="more" aria-label="More">${icon("more")}</button>
    </div>
    ${
      state.menu === "more"
        ? `<div class="menu-pop more-menu">
            <button class="menu-item" type="button">Copy URL</button>
            <button class="menu-item" type="button">Capture Screenshot</button>
            <button class="menu-item" type="button">Hard Reload</button>
          </div>`
        : ""
    }
  `;
}

function newtabHtml() {
  return `
    <div class="view">
      ${tabsHtml()}
      ${browserChrome(false)}
      <div class="newtab">
        <div class="tiles">
          ${tile("context", "Context (1%)", "", ["⌃", "⌘", "I"])}
          ${tile("changes", "Review (60)", "", ["⌃", "⌘", "R"])}
          ${tile("terminal", "Terminal", "", ["⌃", "⌥", "T"])}
          ${tile("code", "Code", "Browse & edit workspace files", ["⌃", "⌘", "P"])}
          ${tile("settings", "Settings", "Keys, custom /v1 providers & engine config", ["⌘", ","])}
        </div>
      </div>
    </div>
  `;
}

function browserHtml() {
  return `
    <div class="view">
      ${tabsHtml()}
      ${browserChrome(true)}
      <div class="page-shell">${escapeHtml(state.browserUrl || "127.0.0.1:5173")}</div>
      ${
        state.annotate
          ? `<div class="annotate">
              <div class="annotate-card">
                <strong>Describe the change</strong>
                <p class="muted">Hold Space to use the page. Esc to cancel.</p>
                <button class="pill" type="button" data-annotate-cancel>Cancel</button>
              </div>
            </div>`
          : ""
      }
    </div>
  `;
}

function formatInt(n) {
  return new Intl.NumberFormat().format(Number(n) || 0);
}

function formatCost(n) {
  return `$${(Number(n) || 0).toFixed(2)}`;
}

function formatWhen(ts) {
  if (!ts) return "—";
  try {
    return new Intl.DateTimeFormat(undefined, {
      month: "short",
      day: "numeric",
      year: "numeric",
      hour: "numeric",
      minute: "2-digit",
    }).format(new Date(ts));
  } catch {
    return "—";
  }
}

function sumTokens(tokens) {
  if (!tokens) return 0;
  return (tokens.input || 0) + (tokens.output || 0) + (tokens.reasoning || 0) + (tokens.cache?.read || 0);
}

function formatUsageCost(cost) {
  const n = typeof cost === "number" && Number.isFinite(cost) ? cost : 0;
  if (n > 0 && n < 0.01) return `$${n.toFixed(4)}`;
  return `$${n.toFixed(2)}`;
}

function formatCompact(n) {
  if (!Number.isFinite(n) || n <= 0) return "0";
  if (n < 1000) return formatInt(n);
  if (n < 1_000_000) {
    const k = n / 1000;
    const digits = k >= 100 ? 0 : 1;
    return `${k.toFixed(digits).replace(/\.0$/, "")}k`;
  }
  const m = n / 1_000_000;
  return `${m.toFixed(m >= 10 ? 1 : 2).replace(/\.0$/, "")}M`;
}

function normalizeModelCost(cost) {
  if (!cost) return null;
  const entry = Array.isArray(cost) ? cost[0] : cost;
  if (!entry || typeof entry !== "object") return null;
  const input = Number(entry.input);
  const output = Number(entry.output);
  if (!Number.isFinite(input) || !Number.isFinite(output)) return null;
  const cache = entry.cache && typeof entry.cache === "object" ? entry.cache : undefined;
  const read = cache?.read != null ? Number(cache.read) : undefined;
  const write = cache?.write != null ? Number(cache.write) : undefined;
  if (input === 0 && output === 0 && (read == null || read === 0) && (write == null || write === 0)) return null;
  return {
    input,
    output,
    cache: {
      ...(read != null && Number.isFinite(read) ? { read } : {}),
      ...(write != null && Number.isFinite(write) ? { write } : {}),
    },
  };
}

function estimateTokenCostUsd(tokens, rate) {
  if (!tokens || !rate) return null;
  const input = Number(tokens.input) || 0;
  const output = Number(tokens.output) || 0;
  const reasoning = Number(tokens.reasoning) || 0;
  const cacheRead = Number(tokens.cache?.read) || 0;
  const cacheWrite = Number(tokens.cache?.write) || 0;
  const cacheReadRate = rate.cache?.read != null && Number.isFinite(rate.cache.read) ? rate.cache.read : rate.input;
  const cacheWriteRate = rate.cache?.write != null && Number.isFinite(rate.cache.write) ? rate.cache.write : rate.input;
  const usd =
    (input * rate.input + (output + reasoning) * rate.output + cacheRead * cacheReadRate + cacheWrite * cacheWriteRate) /
    1_000_000;
  return Number.isFinite(usd) ? usd : null;
}

function resolveSessionCostUsd({ sessionCost, tokens, modelCost, contractCost }) {
  const cost = typeof sessionCost === "number" && Number.isFinite(sessionCost) ? sessionCost : 0;
  const contractRate = normalizeModelCost(contractCost);
  if (contractRate) {
    const contractEstimated = estimateTokenCostUsd(tokens, contractRate);
    if (contractEstimated != null && contractEstimated > 0 && (cost <= 0 || cost < contractEstimated * 0.85)) {
      return { amount: contractEstimated, source: "contract rate × tokens" };
    }
  }
  if (cost > 0) return { amount: cost, source: "session.cost" };
  const estimated = estimateTokenCostUsd(tokens, normalizeModelCost(modelCost));
  if (estimated != null && estimated > 0) return { amount: estimated, source: "rate card × tokens" };
  return { amount: 0, source: "empty" };
}

function findUsageModel(session, models) {
  if (!session?.model) return null;
  return (
    models.find(
      (model) =>
        model.providerID === session.model.providerID &&
        (model.id === session.model.id || model.modelID === session.model.id)
    ) || null
  );
}

function isNeonModel(modelID, label) {
  return /\bneon\b|gemini-4-neon/i.test(`${modelID || ""} ${label || ""}`.toLowerCase());
}

function computeCacheHitPct(inputTokens, cacheReadTokens) {
  const denom = inputTokens + cacheReadTokens;
  if (!Number.isFinite(denom) || denom <= 0) return null;
  return Math.round((cacheReadTokens / denom) * 100);
}

function startOfLocalDayMs(nowMs) {
  const d = new Date(nowMs);
  d.setHours(0, 0, 0, 0);
  return d.getTime();
}

function aggregateUsageWindow(window, sinceTs, sessions, models) {
  const byModel = new Map();
  let sessionCount = 0;
  let totalTokens = 0;
  let totalInputTokens = 0;
  let totalCacheReadTokens = 0;
  let totalCostUsd = 0;
  let totalEstimatedCostUsd = 0;
  let neonTokens = 0;
  let neonInputTokens = 0;
  let neonCacheReadTokens = 0;
  let neonCostUsd = 0;
  let neonEstimatedCostUsd = 0;
  let hasContractEstimate = false;

  for (const session of sessions) {
    const ts = session.time?.updated ?? session.time?.created ?? 0;
    if (ts < sinceTs) continue;
    const tokens = sumTokens(session.tokens);
    const modelInfo = findUsageModel(session, models);
    const resolved = resolveSessionCostUsd({
      sessionCost: session.cost,
      tokens: session.tokens,
      modelCost: modelInfo?.cost,
      contractCost: modelInfo?.contractCost,
    });
    const recordedCost = typeof session.cost === "number" && Number.isFinite(session.cost) ? Math.max(0, session.cost) : 0;
    const estimatedCost = resolved.source !== "session.cost" ? resolved.amount : 0;
    if (tokens <= 0 && resolved.amount <= 0) continue;

    const providerID = session.model?.providerID?.trim() || "unknown";
    const modelID = session.model?.id?.trim() || "unknown";
    const key = `${providerID}/${modelID}`;
    const label = modelInfo?.name || modelID;
    const neon = isNeonModel(modelID, label);
    const sessInput = session.tokens?.input ?? 0;
    const sessCacheRead = session.tokens?.cache?.read ?? 0;

    sessionCount += 1;
    totalTokens += tokens;
    totalInputTokens += sessInput;
    totalCacheReadTokens += sessCacheRead;
    totalCostUsd += recordedCost;
    totalEstimatedCostUsd += estimatedCost;
    if (resolved.source === "contract rate × tokens") hasContractEstimate = true;
    if (neon) {
      neonTokens += tokens;
      neonInputTokens += sessInput;
      neonCacheReadTokens += sessCacheRead;
      neonCostUsd += recordedCost;
      neonEstimatedCostUsd += estimatedCost;
    }

    let bucket = byModel.get(key);
    if (!bucket) {
      bucket = {
        key,
        providerID,
        modelID,
        label,
        isNeon: neon,
        sessions: 0,
        tokens: 0,
        inputTokens: 0,
        cacheReadTokens: 0,
        costUsd: 0,
        estimatedCostUsd: 0,
        sources: new Set(),
        hasMissingRateCard: false,
      };
      byModel.set(key, bucket);
    }
    bucket.sessions += 1;
    bucket.tokens += tokens;
    bucket.inputTokens += sessInput;
    bucket.cacheReadTokens += sessCacheRead;
    bucket.costUsd += recordedCost;
    bucket.estimatedCostUsd += estimatedCost;
    bucket.sources.add(resolved.source);
    if (tokens > 0 && resolved.source === "empty") bucket.hasMissingRateCard = true;
  }

  const rows = Array.from(byModel.values())
    .map((bucket) => ({
      key: bucket.key,
      providerID: bucket.providerID,
      modelID: bucket.modelID,
      label: bucket.label,
      isNeon: bucket.isNeon,
      sessions: bucket.sessions,
      tokens: bucket.tokens,
      costUsd: bucket.costUsd,
      estimatedCostUsd: bucket.estimatedCostUsd,
      costSharePct: totalCostUsd > 0 ? Math.round((bucket.costUsd / totalCostUsd) * 100) : 0,
      tokenSharePct: totalTokens > 0 ? Math.round((bucket.tokens / totalTokens) * 100) : 0,
      cacheHitPct: computeCacheHitPct(bucket.inputTokens, bucket.cacheReadTokens),
      hasContractEstimate: bucket.sources.has("contract rate × tokens"),
      hasMissingRateCard: bucket.hasMissingRateCard,
    }))
    .sort((a, b) => {
      if (b.costUsd !== a.costUsd) return b.costUsd - a.costUsd;
      if (b.tokens !== a.tokens) return b.tokens - a.tokens;
      return a.key.localeCompare(b.key);
    });

  return {
    window,
    sessionCount,
    totalTokens,
    totalCacheHitPct: computeCacheHitPct(totalInputTokens, totalCacheReadTokens),
    totalCostUsd,
    totalEstimatedCostUsd,
    neonTokens,
    neonCacheHitPct: computeCacheHitPct(neonInputTokens, neonCacheReadTokens),
    neonCostUsd,
    neonEstimatedCostUsd,
    neonCostSharePct: totalCostUsd > 0 ? Math.round((neonCostUsd / totalCostUsd) * 100) : 0,
    neonTokenSharePct: totalTokens > 0 ? Math.round((neonTokens / totalTokens) * 100) : 0,
    missingRateModels: rows.filter((row) => row.hasMissingRateCard).length,
    hasContractEstimate,
    models: rows,
  };
}

function aggregateWorkspaceUsage(sessions, models, nowMs = Date.now()) {
  return {
    today: aggregateUsageWindow("today", startOfLocalDayMs(nowMs), sessions, models),
    last24h: aggregateUsageWindow("24h", nowMs - 24 * 60 * 60 * 1000, sessions, models),
  };
}

function recomputeUsage() {
  state.usageRollup = aggregateWorkspaceUsage(state.sessions || [], state.usageModels || []);
}

function usageHtml() {
  if (!state.usageRollup) return "";
  const active = state.usageWindow === "24h" ? state.usageRollup.last24h : state.usageRollup.today;
  const neonTone = active.neonCostUsd >= 2 || active.neonCostSharePct >= 50 ? "hot" : active.neonTokens > 0 ? "active" : "quiet";
  const neonShareLabel =
    active.totalCostUsd > 0 ? `${active.neonCostSharePct}% of spend` : `${active.neonTokenSharePct}% of tokens`;
  const modelRows =
    active.models.length === 0
      ? `<div class="ctx-usage-empty">No workspace session activity ${state.usageWindow === "today" ? "today" : "in the last 24h"}.</div>`
      : `<div class="ctx-usage-models">${active.models
          .map((row) => {
            const pct = active.totalCostUsd > 0 ? row.costSharePct : row.tokenSharePct;
            return `<div class="ctx-usage-row">
              <div class="ctx-usage-row-top">
                <span class="ctx-usage-model">
                  <span class="ctx-usage-model-name" title="${escapeHtml(row.key)}">${escapeHtml(row.label)}</span>
                  ${row.isNeon ? `<span class="ctx-usage-pill neon">Neon</span>` : ""}
                  ${row.hasContractEstimate ? `<span class="ctx-usage-pill contract">contract</span>` : ""}
                  ${row.hasMissingRateCard ? `<span class="ctx-usage-pill missing">no rate</span>` : ""}
                </span>
                <span class="ctx-usage-row-nums tabular">
                  <span class="ctx-usage-row-tok">${formatCompact(row.tokens)} tok</span>
                  <strong class="ctx-usage-row-cost">${formatUsageCost(row.costUsd)} recorded</strong>
                  ${row.estimatedCostUsd > 0 ? `<span>estimate ${formatUsageCost(row.estimatedCostUsd)}</span>` : ""}
                </span>
              </div>
              <div class="ctx-usage-bar-track" aria-hidden="true">
                <div class="ctx-usage-bar-fill${row.isNeon ? " neon" : ""}" style="width:${Math.max(pct > 0 ? 4 : 0, pct)}%"></div>
              </div>
              <div class="ctx-usage-row-meta tabular">
                <span>${escapeHtml(row.providerID)}${row.cacheHitPct != null ? ` · cache ${row.cacheHitPct}%` : ""}</span>
                <span>${row.sessions} ${row.sessions === 1 ? "session" : "sessions"} · ${pct}%</span>
              </div>
            </div>`;
          })
          .join("")}</div>`;

  return `
    <section class="ctx-usage" aria-label="Workspace usage">
      <div class="ctx-usage-head">
        <div class="ctx-usage-title-wrap">
          <span class="ctx-label">Workspace usage</span>
          ${active.hasContractEstimate ? `<span class="ctx-usage-pill contract" title="Includes estimates calculated from your contracted rate cards">contract est.</span>` : ""}
        </div>
        <div class="ctx-usage-toggle" role="tablist" aria-label="Usage window">
          <button type="button" role="tab" aria-selected="${state.usageWindow === "today"}" class="ctx-usage-tab${state.usageWindow === "today" ? " on" : ""}" data-usage-window="today">Today</button>
          <button type="button" role="tab" aria-selected="${state.usageWindow === "24h"}" class="ctx-usage-tab${state.usageWindow === "24h" ? " on" : ""}" data-usage-window="24h">24h</button>
        </div>
      </div>
      <div class="ctx-usage-summary">
        <div class="ctx-usage-total tabular">${formatUsageCost(active.totalCostUsd)} recorded</div>
        ${
          active.totalEstimatedCostUsd > 0
            ? `<div class="ctx-usage-sub tabular">Separate rate-card estimates: ${formatUsageCost(active.totalEstimatedCostUsd)} (not recorded spend)</div>`
            : ""
        }
        <div class="ctx-usage-sub tabular">
          <span>${formatCompact(active.totalTokens)} tok</span>
          ${active.totalCacheHitPct != null ? `<span>·</span><span>cache ${active.totalCacheHitPct}%</span>` : ""}
          <span>·</span>
          <span>${active.sessionCount} ${active.sessionCount === 1 ? "session" : "sessions"}</span>
        </div>
      </div>
      ${
        active.sessionCount > 0
          ? `<div class="ctx-usage-neon ${neonTone}">
              <div class="ctx-usage-neon-left">
                <span class="ctx-usage-neon-badge">Neon</span>
                <span class="ctx-usage-neon-share tabular">${neonShareLabel}${
                  active.neonCacheHitPct != null ? ` · cache ${active.neonCacheHitPct}%` : ""
                }</span>
              </div>
              <div class="ctx-usage-neon-right tabular">
                <strong>${formatUsageCost(active.neonCostUsd)} recorded</strong>
                ${active.neonEstimatedCostUsd > 0 ? `<span>estimate ${formatUsageCost(active.neonEstimatedCostUsd)}</span>` : ""}
                <span>${formatCompact(active.neonTokens)} tok</span>
              </div>
            </div>`
          : ""
      }
      ${modelRows}
      ${
        active.missingRateModels > 0
          ? `<div class="ctx-usage-foot">
              <span>${active.missingRateModels} ${active.missingRateModels === 1 ? "model has" : "models have"} no rate card.</span>
              <button type="button" class="ctx-usage-link" data-open-settings>Set rate cards</button>
            </div>`
          : ""
      }
    </section>
  `;
}

function contextHtml() {
  const snap = state.contextSnap;
  if (!snap) {
    return `
      <div class="view">
        ${tabsHtml()}
        <div class="context-scroll"><p class="muted">Open a session to read live context.</p></div>
      </div>
    `;
  }
  const pct = snap.limit ? Math.min(100, Math.round((snap.windowTokens / snap.limit) * 100)) : 0;
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="context-scroll">
        <div class="ctx-head">
          <span class="ctx-id" title="${escapeHtml(snap.id)}">${escapeHtml(snap.id)}</span>
          <span class="ctx-actions"><button class="review-ghost" type="button">Compact</button><button class="review-ghost" type="button">Refresh</button></span>
        </div>
        <article class="ctx-card">
          <div class="ctx-card-top">
            <div>
              <div class="ctx-title">${escapeHtml(snap.title)}</div>
              <div class="ctx-tags"><span>${escapeHtml(snap.provider)}</span><span>${escapeHtml(snap.agent)}</span></div>
            </div>
            <span class="ctx-badge">${escapeHtml(snap.status)}</span>
          </div>
          <div class="ctx-model">${escapeHtml(snap.model)}</div>
          <div class="ctx-stats"><span><strong>${snap.messages}</strong> messages</span><span><strong>${formatCost(snap.cost)}</strong> lifetime</span><span><strong>${snap.limit ? formatInt(snap.limit) : "—"}</strong> limit</span></div>
        </article>
        <div class="ctx-burn">
          <div class="ctx-burn-top">
            <div><div class="ctx-label">Context window</div><div class="ctx-burn-value">${snap.windowTokens ? formatInt(snap.windowTokens) : "—"}</div></div>
            <div class="ctx-burn-side"><span>${snap.limit ? `${pct}%` : "—"}</span><span>of ${snap.limit ? formatInt(snap.limit) : "—"}</span></div>
          </div>
          <div class="ctx-track"><div class="ctx-fill" style="width:${pct}%"></div></div>
          <div class="ctx-foot"><span>${escapeHtml(snap.windowHint)}</span><span>${snap.limit ? `${formatInt(Math.max(0, snap.limit - snap.windowTokens))} headroom` : "—"}</span></div>
          <div class="ctx-life">${formatInt(snap.lifetimeTokens)} lifetime session tokens · window ${formatInt(snap.windowTokens)}</div>
        </div>
        <div class="ctx-kpis">
          <div class="ctx-kpi"><div class="ctx-label">Messages</div><div class="ctx-kpi-value">${snap.messages}</div><div class="ctx-sub">context ledger</div></div>
          <div class="ctx-kpi"><div class="ctx-label">Lifetime cost</div><div class="ctx-kpi-value">${formatCost(snap.cost)}</div><div class="ctx-sub">lifetime session cost</div></div>
          <div class="ctx-kpi"><div class="ctx-label">Created</div><div class="ctx-kpi-value sm">${escapeHtml(formatWhen(snap.created))}</div><div class="ctx-sub">session start</div></div>
          <div class="ctx-kpi"><div class="ctx-label">Last activity</div><div class="ctx-kpi-value sm">${escapeHtml(formatWhen(snap.updated))}</div><div class="ctx-sub">session.updated</div></div>
        </div>
        ${usageHtml()}
        <section class="ctx-section">
          <div class="ctx-section-head"><span>System Prompt</span></div>
          <div class="ctx-prompt">${escapeHtml(snap.systemPrompt || "No active system prompt updates recorded for this session yet.")}</div>
        </section>
        <section class="ctx-section">
          <div class="ctx-section-head"><span>Raw messages</span><span>${snap.ledger.length} shown</span></div>
          <div class="ctx-ledger">
            ${snap.ledger
              .map(
                (row) =>
                  `<div class="ctx-ledger-row"><span>${escapeHtml(row.type)}</span><span class="ctx-ledger-id">${escapeHtml(row.id)}</span><span>${escapeHtml(formatWhen(row.time))}</span></div>`
              )
              .join("")}
          </div>
        </section>
      </div>
    </div>
  `;
}

function editorLineCount(text) {
  return Math.max(1, String(text || "").split("\n").length);
}

function editorGutterHtml(text) {
  return Array.from({ length: editorLineCount(text) }, (_, index) => `<div>${index + 1}</div>`).join("");
}

function codeHtml() {
  const dirty = state.fileDraft !== state.fileContent;
  const pathLabel = state.selectedFile
    ? `${escapeHtml(state.selectedFile)}${dirty ? " •" : ""}`
    : "Select a file to edit";
  let body = `<p class="muted editor-empty">Select a file to edit</p>`;
  if (state.fileLoading) body = `<p class="muted editor-empty">Loading…</p>`;
  else if (state.fileError) body = `<p class="editor-error">${escapeHtml(state.fileError)}</p>`;
  else if (state.selectedFile) {
    body = `
      <div class="editor-surface">
        <div class="editor-gutter" aria-hidden="true">${editorGutterHtml(state.fileDraft)}</div>
        <textarea class="editor-textarea" spellcheck="false">${escapeHtml(state.fileDraft)}</textarea>
      </div>`;
  }
  return `
    <div class="view">
      ${tabsHtml()}
      <div class="editor-bar">
        <button class="editor-files" type="button" data-open="files">Files</button>
        <span class="editor-path" title="${escapeHtml(state.selectedFile || "")}">${pathLabel}</span>
        <span class="grow"></span>
        ${state.fileStatus ? `<span class="muted editor-status">${escapeHtml(state.fileStatus)}</span>` : ""}
        ${
          state.selectedFile
            ? `<button class="editor-save ${dirty ? "on" : ""}" type="button" data-save-file ${!dirty || state.fileSaving ? "disabled" : ""}>${
                state.fileSaving ? "Saving…" : "Save (⌘S)"
              }</button>`
            : ""
        }
      </div>
      <div class="editor-main">${body}</div>
    </div>
  `;
}

const SETTINGS_PRESETS = [
  { id: "7api", label: "7API" },
  { id: "openrouter", label: "OpenRouter" },
  { id: "anthropic", label: "Anthropic" },
  { id: "openai", label: "OpenAI" },
  { id: "ollama", label: "Ollama (local)" },
  { id: "strata", label: "Strata (local)" },
  { id: "custom-v1", label: "Custom" },
];

function engineStatusLabel() {
  const health = state.healthSnap || {};
  const st = health.engineState || state.engineState || "";
  const pending = Boolean(health.engineSupervision?.pendingRestart);
  if (st === "ready") {
    return pending
      ? `Engine ${health.engineVersion || state.engineVersion || "ready"} · reload queued`
      : `Engine ${health.engineVersion || state.engineVersion || "ready"}`;
  }
  if (st === "starting") return "Engine starting…";
  if (st === "restarting") return "Engine restarting…";
  if (st === "crashed") return "Engine recovering…";
  if (st === "down") return "Engine down";
  return st ? `Engine ${st}` : "Engine offline";
}

function engineStatusClass() {
  const st = state.healthSnap?.engineState || state.engineState || "";
  if (st === "ready") return state.healthSnap?.engineSupervision?.pendingRestart ? "warn" : "ok";
  if (st === "starting" || st === "restarting" || st === "crashed") return "warn";
  return "bad";
}

function formatUptime(startedAt) {
  if (!startedAt) return "—";
  const sec = Math.max(0, Math.floor((Date.now() - startedAt) / 1000));
  if (sec < 60) return `${sec}s`;
  if (sec < 3600) return `${Math.floor(sec / 60)}m`;
  return `${Math.floor(sec / 3600)}h ${Math.floor((sec % 3600) / 60)}m`;
}

function selectedSettingsProvider() {
  const providers = state.settingsSnap?.providers || [];
  return providers.find((provider) => provider.id === state.settingsProviderId) || providers[0] || null;
}

function seedSettingsDraft(provider) {
  if (!provider) {
    state.settingsDraft = null;
    return;
  }
  state.settingsProviderId = provider.id;
  state.settingsDraft = {
    id: provider.id,
    name: provider.name || provider.id,
    baseURL: provider.baseURL || "",
    apiType: provider.apiType || "openai-compatible",
    enabled: Object.fromEntries((provider.models || []).map((model) => [model.id, model.enabled !== false])),
  };
}

function settingsHtml() {
  const snap = state.settingsSnap || { providers: [], spend: { deskUsd: null, agents: {} }, paths: {}, config: {}, rateCards: {} };
  const section = state.settingsSection;
  const provider = selectedSettingsProvider();
  if (provider && (!state.settingsDraft || state.settingsDraft.id !== provider.id)) seedSettingsDraft(provider);
  const draft = state.settingsDraft;
  const health = state.healthSnap || {};
  const paths = snap.paths || {};
  const statusLabel = engineStatusLabel();
  const statusClass = engineStatusClass();
  let pane = "";

  if (section === "providers") {
    const models = provider?.models || [];
    const enabled = draft?.enabled || {};
    const onCount = models.filter((model) => enabled[model.id] !== false).length;
    const filter = state.settingsModelFilter.trim().toLowerCase();
    const visible = models.filter((model) => {
      if (!filter) return true;
      return `${model.name || ""} ${model.id}`.toLowerCase().includes(filter);
    });
    const pinned = (snap.config?.pinnedModels || []).length;
    pane = `
      <div class="settings-island settings-providers-window">
        <div class="settings-island-label">${snap.providers.length ? `Configured (${snap.providers.length})` : "Providers"}</div>
        <div class="settings-terminal-drop" tabindex="0">
          <div class="settings-terminal-idle" role="button" aria-label="Drop or choose a JSON file">${icon("file")}</div>
        </div>
        <div class="settings-peer-list">
          ${snap.providers
            .map((item) => {
              const on = provider?.id === item.id;
              const keyOpen = state.settingsKeyOpen === item.id;
              return `<div class="settings-peer-card">
                <div class="settings-peer-row${on ? " on" : ""}" data-settings-provider="${escapeHtml(item.id)}" role="button" tabindex="0">
                  <div class="settings-peer-main">
                    <div class="settings-peer-name"><span>${escapeHtml(item.name || item.id)}</span><span class="settings-peer-id">${escapeHtml(item.id)}</span></div>
                    <div class="settings-peer-meta">${escapeHtml(item.baseURL || "(official endpoint)")} · ${item.modelCount} models · ${item.hasKey ? "key saved" : "no key"}</div>
                  </div>
                  <div class="settings-peer-actions">
                    <button class="editor-btn" type="button">Test</button>
                    <button class="editor-btn${keyOpen ? " primary" : ""}" type="button" data-settings-key="${escapeHtml(item.id)}">${icon("key")} Key</button>
                    <button class="editor-btn" type="button" data-settings-provider="${escapeHtml(item.id)}">Edit</button>
                    <button class="editor-btn danger" type="button" title="Remove provider">${icon("trash")}</button>
                  </div>
                </div>
                ${
                  keyOpen
                    ? `<div class="settings-inline-key-drawer">
                        <div class="settings-inline-row">
                          <input class="settings-filter-input" type="password" placeholder="Paste a new key" autocomplete="off" />
                          <button class="editor-btn primary" type="button">Save key</button>
                          <button class="editor-btn" type="button" data-settings-key="${escapeHtml(item.id)}">Cancel</button>
                        </div>
                        <div class="settings-hint">Leave the live key on the desk. This field stays blank in the template.</div>
                      </div>`
                    : ""
                }
              </div>`;
            })
            .join("")}
        </div>
      </div>
      <div class="settings-island">
        <div class="settings-field-head">
          <div class="settings-island-label">${provider ? `Edit provider · ${escapeHtml(provider.name || provider.id)}` : "Add provider"}</div>
          <button class="settings-advanced-toggle" type="button" data-settings-presets>${state.settingsPresetsOpen ? "▾" : "▸"} Presets</button>
        </div>
        ${
          state.settingsPresetsOpen
            ? `<div class="settings-presets">${SETTINGS_PRESETS.map((preset) => `<button class="settings-preset-chip${draft?.id === preset.id ? " on" : ""}" type="button">${escapeHtml(preset.label)}</button>`).join("")}</div>`
            : ""
        }
        <div class="form-grid">
          <div class="form-field">
            <label>Name</label>
            <input data-settings-draft="name" value="${escapeHtml(draft?.name || "")}" placeholder="7API, OpenRouter, My Gateway…" />
          </div>
          <div class="form-field">
            <label>API Key ${provider?.hasKey ? "(saved)" : ""}</label>
            <input type="password" placeholder="${provider?.hasKey ? "Leave blank to keep saved key" : "Paste API key"}" autocomplete="off" />
          </div>
          <div class="form-field full">
            <label>Endpoint</label>
            <div class="settings-inline-row">
              <input data-settings-draft="baseURL" value="${escapeHtml(draft?.baseURL || "")}" placeholder="https://example.com/v1" />
              <button class="editor-btn" type="button">Test & Fetch models</button>
            </div>
          </div>
        </div>
        <div class="settings-checklist-box">
          <div class="settings-field-head">
            <div class="settings-checklist-title"><span>Models</span><span class="settings-checklist-count">${onCount} on${models.length ? ` of ${models.length}` : ""}</span></div>
            ${
              models.length
                ? `<div class="settings-peer-actions"><button class="editor-btn" type="button" data-settings-select-all>Select all</button><button class="editor-btn" type="button" data-settings-deselect-all>Deselect all</button></div>`
                : ""
            }
          </div>
          ${
            models.length
              ? `<div class="settings-search-wrap">${icon("search")}<input id="settings-model-filter" class="settings-filter-input settings-search-input" value="${escapeHtml(state.settingsModelFilter)}" placeholder="Search models by name or ID…" /></div>
                 <div class="settings-checklist-scroll tall">
                   ${
                     visible.length
                       ? visible
                           .map((model) => {
                             const on = enabled[model.id] !== false;
                             return `<label class="settings-check-row settings-switch-row${on ? " on" : ""}">
                               <span class="settings-check-name">${escapeHtml(model.name || model.id)}</span>
                               <span class="settings-check-id">${escapeHtml(model.id)}</span>
                               <button type="button" role="switch" aria-checked="${on}" class="settings-switch${on ? " on" : ""}" data-model-switch="${escapeHtml(model.id)}"><span class="settings-switch-knob"></span></button>
                             </label>`;
                           })
                           .join("")
                       : `<div class="settings-empty">No models match “${escapeHtml(state.settingsModelFilter)}”.</div>`
                   }
                 </div>`
              : `<div class="settings-hint">Click a configured provider above, or Test & Fetch models / drop JSON, to load models here — then flip each switch on for chat.</div>`
          }
          <div class="settings-inline-row">
            <input class="settings-filter-input" placeholder="Add a model ID (e.g. claude-sonnet-4-5)" />
            <button class="editor-btn" type="button" disabled>Add</button>
          </div>
        </div>
        <button class="settings-advanced-toggle" type="button" data-settings-advanced>
          ${state.settingsAdvancedOpen ? "▾" : "▸"} Advanced
          <span class="settings-advanced-meta">ID: ${escapeHtml(draft?.id || "custom-v1")} · ${escapeHtml(draft?.apiType || "openai-compatible")}${pinned ? ` · ${pinned} pinned` : ""}</span>
        </button>
        ${
          state.settingsAdvancedOpen
            ? `<div class="settings-advanced-stack">
                <div class="form-grid">
                  <div class="form-field"><label>Provider ID</label><input data-settings-draft="id" value="${escapeHtml(draft?.id || "")}" /></div>
                  <div class="form-field"><label>Protocol</label>
                    <select data-settings-draft="apiType">
                      <option value="openai-compatible"${draft?.apiType === "openai-compatible" ? " selected" : ""}>OpenAI-compatible (/v1)</option>
                      <option value="openai"${draft?.apiType === "openai" ? " selected" : ""}>OpenAI Responses</option>
                      <option value="anthropic"${draft?.apiType === "anthropic" ? " selected" : ""}>Anthropic</option>
                    </select>
                  </div>
                  <div class="form-field full"><label>Default model</label><input value="${escapeHtml(snap.config?.defaultModel || "")}" placeholder="Auto (first keyed model)" /></div>
                  <div class="form-field full"><label>Browser driver</label><input value="${escapeHtml(snap.config?.browserDriver || "")}" placeholder="Vision default" /></div>
                </div>
                <div class="settings-hint">Pins stay in Advanced, same as the desk. Switches above are the chat on/off list.</div>
              </div>`
            : ""
        }
        <div class="settings-actions"><button class="editor-btn primary" type="button">Save & Apply</button></div>
      </div>
    `;
  } else if (section === "spend") {
    const rates = Object.entries(snap.rateCards || {}).sort(([a], [b]) => a.localeCompare(b));
    const agents = Object.entries(snap.spend?.agents || {});
    pane = `
      <div class="settings-island-intro">Contracted model rates, desk spend cap, and per-agent budgets.</div>
      <div class="settings-island">
        <div class="settings-island-label">Contracted Rate Cards (USD / 1M tokens)</div>
        <div class="settings-hint">Override per-million-token pricing for accurate desk spend when a gateway reports zero or different rates.</div>
        ${
          rates.length
            ? `<div class="settings-rate-list">${rates
                .map(
                  ([ref, card]) => `<div class="settings-rate-row">
                    <div class="settings-rate-main">
                      <span class="settings-rate-ref">${escapeHtml(ref)}</span>
                      <span class="settings-rate-nums tabular">in $${card.input} · out $${card.output}${card.cache?.read != null ? ` · cache read $${card.cache.read}` : ""}${card.cache?.write != null ? ` · cache write $${card.cache.write}` : ""}</span>
                    </div>
                    <div class="settings-peer-actions"><button class="editor-btn" type="button">Edit</button><button class="editor-btn danger" type="button">Remove</button></div>
                  </div>`
                )
                .join("")}</div>`
            : ""
        }
        <div class="form-grid">
          <div class="form-field full"><label>Model</label><input placeholder="Choose a model…" /></div>
          <div class="form-field"><label>Input ($/1M)</label><input class="settings-mono-input" placeholder="0.50" /></div>
          <div class="form-field"><label>Output ($/1M)</label><input class="settings-mono-input" placeholder="3.00" /></div>
          <div class="form-field"><label>Cache read ($/1M, optional)</label><input class="settings-mono-input" placeholder="0.05" /></div>
          <div class="form-field"><label>Cache write ($/1M, optional)</label><input class="settings-mono-input" placeholder="0.50" /></div>
        </div>
        <div class="settings-actions"><button class="editor-btn primary" type="button">Save Rate Card</button></div>
      </div>
      <div class="settings-island">
        <div class="settings-island-label">Desk spend cap</div>
        <label class="settings-field"><span>USD per task</span><input class="settings-mono-input" value="${snap.spend?.deskUsd == null ? "" : escapeHtml(String(snap.spend.deskUsd))}" placeholder="Off" /></label>
        <div class="settings-hint">${snap.spend?.deskUsd != null ? `Active: ${formatCost(snap.spend.deskUsd)} across the session and child agents spawned this task.` : "Off. Blank disables the cap. Saving does not restart the engine."}</div>
        <div class="settings-actions"><button class="editor-btn primary" type="button">Save desk cap</button></div>
      </div>
      <div class="settings-island">
        <div class="settings-island-label">Per-agent budgets</div>
        <div class="settings-field-head">
          <label class="settings-field"><span>Agent</span><input class="settings-mono-input" placeholder="explore" /></label>
          <label class="settings-field"><span>USD</span><input class="settings-mono-input" placeholder="0.50" /></label>
        </div>
        <div class="settings-hint">Applies to that agent alone instead of the desk cap. Children without their own budget still count toward the parent task.</div>
        <div class="settings-actions"><button class="editor-btn primary" type="button">Save agent budget</button></div>
        ${
          agents.length
            ? `<div class="settings-kv">${agents.map(([name, usd]) => `<div class="settings-kv-row"><span class="settings-kv-label">${escapeHtml(name)}</span><span class="settings-kv-value mono">${formatCost(usd)}</span></div>`).join("")}</div>`
            : `<div class="settings-hint">No per-agent budgets yet.</div>`
        }
      </div>
    `;
  } else if (section === "engine") {
    const supervision = health.engineSupervision || {};
    pane = `
      <div class="settings-island-intro">Desk store paths, supervised OpenCode engine status, and engine launch overrides. Changes restart the supervised engine cleanly.</div>
      <div class="settings-island">
        <div class="settings-field-head">
          <div class="settings-island-label">Local-First Desk Memory</div>
          <button class="editor-btn" type="button">Switch workspace</button>
        </div>
        <div class="settings-kv">
          <div class="settings-kv-row"><span class="settings-kv-label">Desk root</span><span class="settings-kv-value mono">${escapeHtml(paths.deskRoot || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Keys & config</span><span class="settings-kv-value mono">${escapeHtml(paths.storePath || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Workspace state</span><span class="settings-kv-value mono">${escapeHtml(paths.workspacesDir || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Browser profile</span><span class="settings-kv-value mono">${escapeHtml(paths.browserProfileDir || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Session DB</span><span class="settings-kv-value mono">${escapeHtml(paths.engineDbPath || "—")} (${paths.engineDataMode === "isolated" ? "isolated to Orion" : "shared global OpenCode"})</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Workspace</span><span class="settings-kv-value mono">${escapeHtml(health.workspace || state.workspacePath || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">Bridge</span><span class="settings-kv-value">${health.version ? `v${escapeHtml(health.version)} · up ${formatUptime(health.startedAt)}` : "—"}</span></div>
        </div>
        <div class="settings-hint"><strong>Portable with project:</strong> opencode.json, .opencode/ agents & skills, repo rules. <strong>Local to this machine:</strong> session DB, API keys, workspace tabs/modes, browser profile.</div>
      </div>
      <div class="settings-island">
        <div class="settings-island-label">Live Engine & Supervision</div>
        <div class="settings-kv">
          <div class="settings-kv-row"><span class="settings-kv-label">Status</span><span class="settings-kv-value ${health.ok || health.engineState === "ready" ? "ok" : "bad"}">${health.engineState === "ready" ? (supervision.pendingRestart ? "Ready · reload queued for idle" : "Ready") : escapeHtml(health.engineState || "Stopped")}</span></div>
          ${health.engineMessage ? `<div class="settings-kv-row"><span class="settings-kv-label">Note</span><span class="settings-kv-value">${escapeHtml(health.engineMessage)}</span></div>` : ""}
          ${supervision.maxRestartsInWindow != null ? `<div class="settings-kv-row"><span class="settings-kv-label">Restarts</span><span class="settings-kv-value mono">${supervision.restartsInWindow || 0}/${supervision.maxRestartsInWindow} in window</span></div>` : ""}
          <div class="settings-kv-row"><span class="settings-kv-label">OpenCode</span><span class="settings-kv-value">${escapeHtml(health.engineVersion || state.engineVersion || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">URL</span><span class="settings-kv-value mono">${escapeHtml(health.engineUrl || "—")}</span></div>
          <div class="settings-kv-row"><span class="settings-kv-label">PID</span><span class="settings-kv-value mono">${health.enginePid ?? "—"}</span></div>
        </div>
        <div class="settings-hint">Supervision watches OpenCode’s loopback health only. Provider faults never restart the engine.</div>
        <div class="settings-actions"><button class="editor-btn" type="button">${icon("reload")} Restart OpenCode engine</button></div>
      </div>
      <div class="settings-island">
        <div class="settings-island-label">Engine Launch Overrides</div>
        <div class="form-grid">
          <div class="form-field"><label>OpenCode binary (blank = PATH default)</label><input class="settings-mono-input" value="${escapeHtml(snap.config?.opencodeBin || "")}" placeholder="/opt/homebrew/bin/opencode" /></div>
          <div class="form-field"><label>Preferred port (blank = 14742)</label><input class="settings-mono-input" value="${escapeHtml(snap.config?.enginePort ? String(snap.config.enginePort) : "")}" placeholder="14742" /></div>
        </div>
        <label class="settings-toggle-row"><input type="checkbox" ${snap.config?.isolateEngineData ? "checked" : ""} /> <span>Isolate OpenCode for Orion so the desk does not inherit host OpenCode peers or keys.</span></label>
        <div class="settings-actions"><button class="editor-btn primary" type="button">Save & Restart Engine</button></div>
      </div>
    `;
  } else {
    pane = `
      <div class="settings-island-intro">Desk preferences for this machine. Chat and companion trade places only — nothing inside either island flips.</div>
      <div class="settings-island">
        <div class="settings-island-label">Chat position</div>
        <div class="settings-choice-row" role="group" aria-label="Chat position">
          <button class="editor-btn${state.chatSide === "left" ? " primary" : ""}" type="button" data-chat-side="left" aria-pressed="${state.chatSide === "left"}">Chat on left</button>
          <button class="editor-btn${state.chatSide === "right" ? " primary" : ""}" type="button" data-chat-side="right" aria-pressed="${state.chatSide === "right"}">Chat on right</button>
        </div>
        <div class="settings-hint">Saved on this machine. Does not restart the engine.</div>
      </div>
    `;
  }

  return `
    <div class="view">
      ${tabsHtml()}
      <div class="settings-head">
        <div class="settings-head-title">${icon("settings")}<strong>Settings</strong></div>
        <div class="settings-head-right">
          <span class="settings-status-pill ${statusClass}"><span class="settings-status-dot"></span>${escapeHtml(statusLabel)}</span>
          <button class="editor-btn" type="button" data-settings-refresh>${icon("reload")} Refresh</button>
        </div>
      </div>
      <div class="settings-shell">
        <nav class="settings-rail" aria-label="Settings sections">
          ${[
            ["providers", "Providers", "key"],
            ["spend", "Spend", "wallet"],
            ["engine", "Engine", "cpu"],
            ["preferences", "Preferences", "sliders"],
          ]
            .map(
              ([id, label, glyph]) =>
                `<button class="settings-rail-btn ${section === id ? "on" : ""}" type="button" data-settings-section="${id}">${icon(glyph)}<span>${label}</span></button>`
            )
            .join("")}
        </nav>
        <div class="settings-pane">${pane}</div>
      </div>
    </div>
  `;
}

const EXPLORE_TOOLS = new Set(["read", "glob", "grep", "list", "ls", "find", "search"]);
const EDIT_TOOLS = new Set(["edit", "write", "patch", "apply_patch"]);
const SHELL_TOOLS = new Set(["shell", "bash"]);

function redact(text) {
  return String(text || "")
    .replace(/(^|[^A-Za-z0-9])sk-[A-Za-z0-9_-]+/g, "$1[redacted]")
    .replace(/(api[_-]?key|token|secret|password)\s*[:=]\s*\S+/gi, "$1=[redacted]");
}

function toolInput(part) {
  const input = part.state && part.state.input && typeof part.state.input === "object" ? part.state.input : {};
  return input;
}

function toolTarget(part) {
  const input = toolInput(part);
  return (
    input.path ||
    input.filePath ||
    input.file ||
    input.pattern ||
    input.query ||
    input.command ||
    input.url ||
    input.description ||
    part.name
  );
}

function toolOutput(part) {
  const state = part.state || {};
  const chunks = (state.content || []).map((item) => item.text || "").filter(Boolean);
  if (state.error) chunks.unshift(typeof state.error === "string" ? state.error : state.error.message || "Tool error");
  return redact(chunks.join("\n")).slice(0, 4000);
}

function toolDuration(part) {
  const time = part.time || {};
  if (time.completed && (time.ran || time.created)) {
    return Math.max(0, time.completed - (time.ran || time.created));
  }
  return 0;
}

function toolCardData(part) {
  const target = String(toolTarget(part) || part.name);
  const name = String(part.name || "tool");
  const metaFile = Array.isArray(part.state?.metadata?.files) ? part.state.metadata.files[0] : null;
  const path =
    name === "read" || name === "edit" || name === "write"
      ? toolInput(part).path || toolInput(part).filePath || toolInput(part).file || metaFile?.file || target
      : metaFile?.file || "";
  return {
    id: part.id || `${name}-${target}`,
    type: "tool",
    name,
    target,
    path: path ? String(path) : "",
    url: toolInput(part).url ? String(toolInput(part).url) : "",
    duration: toolDuration(part),
    status: part.state?.status === "error" ? "error" : part.state?.status === "completed" ? "done" : "running…",
    output: toolOutput(part),
    oldString: toolInput(part).oldString ? String(toolInput(part).oldString) : "",
    newString: toolInput(part).newString
      ? String(toolInput(part).newString)
      : toolInput(part).content
        ? String(toolInput(part).content)
        : "",
    patch: metaFile?.patch ? String(metaFile.patch) : "",
    additions: typeof metaFile?.additions === "number" ? metaFile.additions : undefined,
    deletions: typeof metaFile?.deletions === "number" ? metaFile.deletions : undefined,
  };
}

function toolKind(name) {
  const lower = String(name || "").toLowerCase();
  if (EXPLORE_TOOLS.has(lower)) return "explore";
  if (EDIT_TOOLS.has(lower)) return "edit";
  if (SHELL_TOOLS.has(lower)) return "shell";
  if (lower.includes("browser") || lower.startsWith("orion-browser")) return "browser";
  return "tool";
}

function summarizeGroup(kind, parts) {
  const live = parts.some((part) => part.state && part.state.status !== "completed" && part.state.status !== "error");
  if (kind === "explore") {
    let files = 0;
    let searches = 0;
    let lists = 0;
    for (const part of parts) {
      const name = part.name.toLowerCase();
      if (name === "read") files += 1;
      else if (name === "grep" || name === "search") searches += 1;
      else lists += 1;
    }
    const bits = [];
    if (files) bits.push(`${files} ${files === 1 ? "file" : "files"}`);
    if (searches) bits.push(`${searches} ${searches === 1 ? "search" : "searches"}`);
    if (lists) bits.push(`${lists} ${lists === 1 ? "list" : "lists"}`);
    return `${live ? "Exploring" : "Explored"} ${bits.join(", ") || `${parts.length} ops`}`;
  }
  if (kind === "edit") return `${live ? "Editing" : "Edited"} ${parts.length} ${parts.length === 1 ? "file" : "files"}`;
  if (kind === "shell") return `${live ? "Running" : "Ran"} ${parts.length} ${parts.length === 1 ? "command" : "commands"}`;
  if (kind === "browser") return `${live ? "Running" : "Ran"} ${parts.length} browser ${parts.length === 1 ? "action" : "actions"}`;
  return `${live ? "Running" : "Ran"} ${parts[0].name}`;
}

function groupItems(parts) {
  return parts.map(toolCardData);
}

function rowsFromMessages(messages) {
  const rows = [];
  let shellCount = 0;
  let liveShell = false;
  const chronological = [...messages].reverse();
  for (const message of chronological) {
    if (message.type === "user" && message.text) {
      rows.push({ type: "user", text: message.text });
      continue;
    }
    if (message.type !== "assistant") continue;
    const parts = message.content || [];
    let group = null;
    const flush = () => {
      if (!group) return;
      if (group.kind === "shell") {
        shellCount += group.parts.length;
        if (group.parts.some((part) => part.state && part.state.status !== "completed" && part.state.status !== "error")) {
          liveShell = true;
        }
      }
      if (group.kind === "explore" && group.parts.length >= 2) {
        rows.push({
          id: group.parts[0].id || `action-${rows.length}`,
          type: "action",
          label: summarizeGroup(group.kind, group.parts),
          ops: group.parts.length,
          live: group.parts.some((part) => part.state && part.state.status !== "completed" && part.state.status !== "error"),
          items: groupItems(group.parts),
        });
      } else {
        for (const part of group.parts) rows.push(toolCardData(part));
      }
      group = null;
    };
    parts.forEach((part, index) => {
      if (part.type === "reasoning") {
        flush();
        const seconds =
          part.time?.completed && part.time?.created
            ? Math.max(1, Math.round((part.time.completed - part.time.created) / 1000))
            : undefined;
        rows.push({
          id: `${message.id}-r-${index}`,
          type: "thought",
          live: !part.time?.completed,
          seconds,
          text: part.text || "",
        });
        return;
      }
      if (part.type === "tool") {
        const kind = toolKind(part.name);
        if (group && group.kind === kind) group.parts.push(part);
        else {
          flush();
          group = { kind, parts: [part] };
        }
        return;
      }
      if (part.type === "text" && part.text) {
        flush();
        rows.push({ type: "assistant", text: part.text });
      }
    });
    flush();
  }
  state.shellCount = shellCount;
  state.liveShell = liveShell;
  return rows;
}

async function api(path) {
  const res = await fetch(path);
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function apiPost(path, body) {
  const res = await fetch(path, {
    method: "POST",
    headers: { "content-type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  return res.json();
}

async function loadOpenFile(path) {
  const requested = path;
  try {
    const result = await api(
      `/orion/fs/read?workspace=${encodeURIComponent(state.workspacePath)}&path=${encodeURIComponent(requested)}`
    );
    if (state.selectedFile !== requested && state.selectedFile !== result.path) return;
    state.selectedFile = result.path || requested;
    state.fileContent = result.content || "";
    state.fileDraft = result.content || "";
    state.fileError = "";
    state.fileLoading = false;
    if (state.view === "code") render();
  } catch (err) {
    if (state.selectedFile !== requested) return;
    state.fileError = err.message || "Could not open file";
    state.fileContent = "";
    state.fileDraft = "";
    state.fileLoading = false;
    if (state.view === "code") render();
  }
}

async function saveOpenFile() {
  if (!state.selectedFile || state.fileDraft === state.fileContent || state.fileSaving) return;
  state.fileSaving = true;
  state.fileStatus = "";
  if (state.view === "code") render();
  try {
    await apiPost("/orion/fs/write", {
      workspace: state.workspacePath,
      path: state.selectedFile,
      content: state.fileDraft,
    });
    state.fileContent = state.fileDraft;
    state.fileStatus = "Saved";
  } catch (err) {
    state.fileStatus = err.message || "Could not save";
  } finally {
    state.fileSaving = false;
    if (state.view === "code") render();
  }
}

async function refreshDesk() {
  try {
    const health = await api("/orion/health");
    const branch = await api("/template/branch");
    state.live = true;
    state.workspacePath = health.workspace || "";
    state.workspace = (health.workspace || "").split("/").filter(Boolean).pop() || "Folder";
    state.engineState = health.engineState || "";
    state.engineVersion = health.engineVersion || "";
    state.healthSnap = health;
    state.branch = branch.branch || state.branch;
    try {
      const review = await api(`/orion/review/diffs?workspace=${encodeURIComponent(state.workspacePath)}`);
      const diffs = review.diffs || [];
      state.reviewDiffs = diffs;
      state.reviewFiles = diffs.length;
      state.reviewAdds = diffs.reduce((sum, item) => sum + (item.additions || 0), 0);
    } catch {
      state.reviewDiffs = [];
      state.reviewFiles = 0;
      state.reviewAdds = 0;
    }
    state.recents = (health.recentWorkspaces || []).map((dir) => dir.split("/").filter(Boolean).pop() || dir);
    const sessions = await api(
      `/api/session?limit=80&order=desc&directory=${encodeURIComponent(health.workspace || "")}`
    );
    state.sessions = sessions.data || [];
    recomputeUsage();
    if (!state.usageModels.length) void loadUsageModels();
    if (!state.selectedSession) {
      const preferred = state.sessions.find((item) => item.title === "Chat side setting plan");
      state.selectedSession = (preferred || state.sessions[0] || {}).id || null;
    }
    if (state.view === "home") render();
    if (state.view === "chat") {
      await loadChat();
      await loadContext();
    }
    if (state.view === "context") await loadContext();
    if (state.view === "settings") await loadSettings();
    if (state.view === "changes") render();
  } catch {
    state.live = false;
  }
}

async function loadChat() {
  if (!state.selectedSession) return;
  try {
    const result = await api(
      `/api/session/${encodeURIComponent(state.selectedSession)}/message?limit=200&order=desc`
    );
    state.messages = rowsFromMessages(result.data || []);
    const session = state.sessions.find((item) => item.id === state.selectedSession);
    if (session?.title) {
      const tab = state.tabs.find((item) => item.kind === "chat");
      if (tab) tab.title = "Chat";
    }
    if (state.view === "chat") render();
  } catch (err) {
    state.messages = [{ type: "assistant", text: `Could not load session: ${err.message}` }];
    if (state.view === "chat") render();
  }
}

async function loadSettings() {
  try {
    const snap = await api("/orion/settings");
    state.settingsSnap = {
      providers: (snap.providers || []).map((provider) => ({
        id: provider.id,
        name: provider.name,
        baseURL: provider.baseURL,
        apiType: provider.apiType,
        hasKey: Boolean(provider.hasKey),
        modelCount: (provider.models || []).length,
        models: (provider.models || []).map((model) => ({
          id: model.id,
          name: model.name || model.id,
          enabled: model.enabled !== false,
        })),
        limits: Object.fromEntries(
          (provider.models || []).map((model) => [model.id, model.limit?.context || model.limit?.input || null])
        ),
      })),
      spend: snap.spend || { deskUsd: null, agents: {} },
      rateCards: snap.rateCards || {},
      config: {
        defaultModel: snap.config?.defaultModel || "",
        browserDriver: snap.config?.browserDriver || "",
        pinnedModels: snap.config?.pinnedModels || [],
        opencodeBin: snap.config?.opencodeBin || "",
        enginePort: snap.config?.enginePort || "",
        isolateEngineData: Boolean(snap.config?.isolateEngineData),
      },
      paths: snap.paths || {},
    };
    if (!state.settingsProviderId && state.settingsSnap.providers[0]) {
      seedSettingsDraft(state.settingsSnap.providers[0]);
    }
    if (state.view === "settings") render();
  } catch {
    state.settingsSnap = { providers: [], spend: { deskUsd: null, agents: {} }, paths: {}, config: {}, rateCards: {} };
    if (state.view === "settings") render();
  }
}

async function loadUsageModels() {
  if (!state.workspacePath) return;
  try {
    const result = await api(`/api/model?location[directory]=${encodeURIComponent(state.workspacePath)}`);
    state.usageModels = result.data || [];
    recomputeUsage();
    if (state.view === "context") render();
  } catch {
    state.usageModels = state.usageModels || [];
  }
}

async function loadContext() {
  if (!state.selectedSession) {
    state.contextSnap = null;
    if (state.view === "context" || state.view === "chat") render();
    return;
  }
  try {
    if (!state.settingsSnap) await loadSettings();
    if (!state.usageModels.length) void loadUsageModels();
    recomputeUsage();
    const result = await api(
      `/api/session/${encodeURIComponent(state.selectedSession)}/message?limit=200&order=desc`
    );
    const messages = result.data || [];
    const session = state.sessions.find((item) => item.id === state.selectedSession) || {};
    const latest = messages.find((message) => message.type === "assistant" && message.tokens);
    const windowTokens = sumTokens(latest?.tokens);
    const provider = (state.settingsSnap?.providers || []).find((item) => item.id === session.model?.providerID);
    const limit = provider?.limits?.[session.model?.id] || null;
    const prompt = messages.find((message) => message.type === "synthetic" && (message.text || message.content));
    const promptText =
      typeof prompt?.text === "string"
        ? prompt.text
        : Array.isArray(prompt?.content)
          ? prompt.content.map((part) => part.text || "").filter(Boolean).join("\n")
          : "";
    state.contextSnap = {
      id: session.id || state.selectedSession,
      title: session.title || "Untitled session",
      provider: provider?.name || session.model?.providerID || "provider",
      agent: session.agent || "build",
      status: "Done",
      model: session.model ? `${session.model.id}${session.model.variant ? ` · ${session.model.variant}` : ""}` : "default",
      messages: messages.length,
      cost: session.cost || 0,
      limit,
      windowTokens,
      lifetimeTokens: sumTokens(session.tokens),
      windowHint: latest
        ? `latest completed turn · in ${formatInt(latest.tokens.input)} · out ${formatInt(latest.tokens.output)}`
        : "no completed turn yet",
      created: session.time?.created,
      updated: session.time?.updated,
      systemPrompt: promptText,
      ledger: [...messages].reverse().slice(0, 12).map((message) => ({
        type: message.type,
        id: message.id,
        time: message.time?.completed || message.time?.created,
      })),
    };
    if (state.view === "context" || state.view === "chat") render();
  } catch {
    state.contextSnap = null;
    if (state.view === "context" || state.view === "chat") render();
  }
}

function applySize() {
  phone.style.width = `${state.width}px`;
  phone.style.height = `${state.height}px`;
  const label = `${state.width}×${state.height}`;
  const railSize = document.getElementById("rail-size");
  if (railSize) railSize.textContent = label;
}

function render() {
  applySize();
  const views = {
    home: homeHtml,
    chat: chatHtml,
    files: filesHtml,
    changes: changesHtml,
    terminal: terminalHtml,
    newtab: newtabHtml,
    browser: browserHtml,
    context: contextHtml,
    code: codeHtml,
    settings: settingsHtml,
  };
  phone.innerHTML = `
    <header class="titlebar">
      <span class="grok-mark" title="Grok Build" aria-label="Grok Build">
        <svg viewBox="0 0 16 16" aria-hidden="true">
          <path d="M8 1.6 13.4 4.6v6.8L8 14.4 2.6 11.4V4.6L8 1.6z" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/>
          <path d="M8 1.6v6.2M8 7.8 13.4 4.6M8 7.8 2.6 4.6M8 7.8v6.6" fill="none" stroke="currentColor" stroke-width="1.15" stroke-linejoin="round"/>
        </svg>
      </span>
    </header>
    ${(views[state.view] || homeHtml)()}
  `;
  caption.textContent =
    rail.find((item) => item.id === (state.view === "browser" && state.annotate ? "annotate" : state.view))?.label ||
    state.view;
  renderRail();
  const search = document.getElementById("picker-search");
  if (search && state.pickerOpen) {
    search.focus();
    search.setSelectionRange(search.value.length, search.value.length);
  }
}

nav.addEventListener("click", (event) => {
  const button = event.target.closest("[data-rail]");
  if (button) openView(button.dataset.rail);
});

phone.addEventListener("click", (event) => {
  if (event.target.closest("[data-jump-latest]")) {
    const body = phone.querySelector(".chat-body");
    if (body) body.scrollTop = body.scrollHeight;
    return;
  }
  const railJump = event.target.closest("[data-open]");
  if (railJump) {
    openView(railJump.dataset.open, railJump.dataset.open === "browser" ? "Orion" : undefined);
    return;
  }
  const closeOne = event.target.closest("[data-close-tab]");
  if (closeOne) {
    closeTab(closeOne.dataset.closeTab);
    return;
  }
  const tab = event.target.closest("[data-tab]");
  if (tab) {
    const kind = tab.dataset.tab;
    if (kind === "browser") openView(state.browserLoaded ? "browser" : "newtab");
    else openView(kind);
    return;
  }
  if (event.target.closest("[data-plus]")) {
    state.plusOpen = !state.plusOpen;
    render();
    return;
  }
  if (event.target.closest("[data-close]")) {
    const viewKind =
      state.view === "code" ? "files" : state.view === "newtab" || state.view === "browser" ? "browser" : state.view;
    const active = state.tabs.find((tab) => tab.kind === viewKind);
    if (active) closeTab(active.id);
    return;
  }
  if (event.target.closest("[data-picker]")) {
    state.pickerOpen = !state.pickerOpen;
    state.menu = null;
    render();
    return;
  }
  const workspace = event.target.closest("[data-workspace]");
  if (workspace) {
    state.workspace = workspace.dataset.workspace;
    state.pickerOpen = false;
    render();
    return;
  }
  const session = event.target.closest("[data-session]");
  if (session) {
    state.selectedSession = session.dataset.session;
    openView("chat");
    return;
  }
  const action = event.target.closest("[data-action]");
  if (action) {
    const id = action.dataset.action;
    state.actionOpen[id] = !state.actionOpen[id];
    render();
    return;
  }
  const openFileBtn = event.target.closest("[data-open-file]");
  if (openFileBtn) {
    openFile(openFileBtn.dataset.file);
    return;
  }
  if (event.target.closest("[data-save-file]")) {
    void saveOpenFile();
    return;
  }
  const tool = event.target.closest("[data-tool]");
  if (tool) {
    const id = tool.dataset.tool;
    state.toolOpen[id] = !state.toolOpen[id];
    render();
    return;
  }
  const href = event.target.closest("[data-href]");
  if (href) {
    event.preventDefault();
    const target = classifyHref(href.dataset.href);
    if (target.kind === "file") {
      openFile(target.path);
      return;
    }
    if (target.kind === "url") {
      state.browserUrl = target.url;
      state.browserLoaded = true;
      openView("browser", "Orion");
    }
    return;
  }
  if (event.target.closest("[data-new-session]")) {
    const id = `session-${state.sessions.length + 1}`;
    state.sessions.unshift({ id, title: "New session" });
    state.selectedSession = id;
    openView("chat");
    return;
  }
  const menu = event.target.closest("[data-menu]");
  if (menu) {
    state.menu = state.menu === menu.dataset.menu ? null : menu.dataset.menu;
    state.pickerOpen = false;
    render();
    return;
  }
  const settingsSection = event.target.closest("[data-settings-section]");
  if (settingsSection) {
    state.settingsSection = settingsSection.dataset.settingsSection;
    render();
    return;
  }
  if (event.target.closest("[data-settings-refresh]")) {
    void loadSettings();
    return;
  }
  const settingsProvider = event.target.closest("[data-settings-provider]");
  if (settingsProvider && !event.target.closest("[data-settings-key]")) {
    const next = (state.settingsSnap?.providers || []).find((item) => item.id === settingsProvider.dataset.settingsProvider);
    if (next) seedSettingsDraft(next);
    state.settingsKeyOpen = null;
    state.settingsModelFilter = "";
    render();
    return;
  }
  const settingsKey = event.target.closest("[data-settings-key]");
  if (settingsKey) {
    state.settingsKeyOpen = state.settingsKeyOpen === settingsKey.dataset.settingsKey ? null : settingsKey.dataset.settingsKey;
    render();
    return;
  }
  if (event.target.closest("[data-settings-presets]")) {
    state.settingsPresetsOpen = !state.settingsPresetsOpen;
    render();
    return;
  }
  if (event.target.closest("[data-settings-advanced]")) {
    state.settingsAdvancedOpen = !state.settingsAdvancedOpen;
    render();
    return;
  }
  const modelSwitch = event.target.closest("[data-model-switch]");
  if (modelSwitch && state.settingsDraft) {
    const id = modelSwitch.dataset.modelSwitch;
    state.settingsDraft.enabled[id] = state.settingsDraft.enabled[id] === false;
    render();
    return;
  }
  if (event.target.closest("[data-settings-select-all]") && state.settingsDraft) {
    for (const id of Object.keys(state.settingsDraft.enabled)) state.settingsDraft.enabled[id] = true;
    render();
    return;
  }
  if (event.target.closest("[data-settings-deselect-all]") && state.settingsDraft) {
    for (const id of Object.keys(state.settingsDraft.enabled)) state.settingsDraft.enabled[id] = false;
    render();
    return;
  }
  const usageWindow = event.target.closest("[data-usage-window]");
  if (usageWindow) {
    state.usageWindow = usageWindow.dataset.usageWindow;
    render();
    return;
  }
  if (event.target.closest("[data-open-settings]")) {
    openView("settings");
    return;
  }
  const chatSide = event.target.closest("[data-chat-side]");
  if (chatSide) {
    state.chatSide = chatSide.dataset.chatSide;
    render();
    return;
  }
  const model = event.target.closest("[data-model]");
  if (model) {
    state.model = model.dataset.model;
    state.menu = null;
    render();
    return;
  }
  const file = event.target.closest("[data-file]");
  if (file) {
    openFile(file.dataset.file);
    return;
  }
  if (event.target.closest("[data-hand]")) {
    state.browserMode = state.browserMode === "Agent" ? "You" : "Agent";
    render();
    return;
  }
  if (event.target.closest("[data-annotate]")) {
    state.annotate = !state.annotate;
    if (state.view !== "browser") openView("browser", "Orion");
    else render();
    return;
  }
  if (event.target.closest("[data-annotate-cancel]")) {
    state.annotate = false;
    render();
    return;
  }
  const thought = event.target.closest("[data-thought]");
  if (thought) {
    const id = thought.dataset.thought;
    const live = state.messages.find((message) => message.id === id)?.live;
    const open = live ? state.thoughtOpen[id] !== false : Boolean(state.thoughtOpen[id]);
    state.thoughtOpen[id] = !open;
    render();
  }
});

phone.addEventListener("submit", (event) => {
  const composer = event.target.closest("[data-composer]");
  if (composer) {
    event.preventDefault();
    const input = composer.querySelector("textarea");
    const text = input.value.trim();
    if (!text) return;
    state.messages.push({ type: "user", text });
    state.messages.push({
      id: `thought-${Date.now()}`,
      type: "thought",
      live: true,
      text: "Local follow-up stays on the template. Open a live session to read OpenCode thoughts and actions.",
    });
    input.value = "";
    openView("chat");
    return;
  }
  const urlForm = event.target.closest("[data-url]");
  if (urlForm) {
    event.preventDefault();
    const value = urlForm.querySelector("input").value.trim();
    if (!value) return;
    state.browserUrl = value;
    state.browserDraft = value;
    state.browserLoaded = true;
    openView("browser", "Orion");
  }
});

phone.addEventListener("input", (event) => {
  if (event.target.id === "picker-search") {
    state.pickerQuery = event.target.value;
    render();
  }
  if (event.target.id === "settings-model-filter") {
    state.settingsModelFilter = event.target.value;
    render();
    const again = document.getElementById("settings-model-filter");
    if (again) {
      again.focus();
      again.setSelectionRange(again.value.length, again.value.length);
    }
    return;
  }
  const draftField = event.target.closest("[data-settings-draft]");
  if (draftField && state.settingsDraft) {
    state.settingsDraft[draftField.dataset.settingsDraft] = draftField.value;
  }
  if (event.target.classList.contains("url-input")) {
    state.browserDraft = event.target.value;
  }
  if (event.target.classList.contains("editor-textarea")) {
    state.fileDraft = event.target.value;
    const dirty = state.fileDraft !== state.fileContent;
    const save = document.querySelector("[data-save-file]");
    if (save) {
      save.disabled = !dirty;
      save.classList.toggle("on", dirty);
    }
    const pathEl = document.querySelector(".editor-path");
    if (pathEl && state.selectedFile) pathEl.textContent = `${state.selectedFile}${dirty ? " •" : ""}`;
    const gutter = document.querySelector(".editor-gutter");
    if (gutter && gutter.childElementCount !== editorLineCount(state.fileDraft)) {
      gutter.innerHTML = editorGutterHtml(state.fileDraft);
      gutter.scrollTop = event.target.scrollTop;
    }
  }
});

phone.addEventListener(
  "scroll",
  (event) => {
    if (!event.target.classList?.contains("editor-textarea")) return;
    const gutter = document.querySelector(".editor-gutter");
    if (gutter) gutter.scrollTop = event.target.scrollTop;
  },
  true
);

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && state.annotate) {
    state.annotate = false;
    render();
  }
  if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "s" && state.view === "code") {
    event.preventDefault();
    void saveOpenFile();
  }
});

const handle = document.getElementById("resize-handle");
const reset = document.getElementById("size-reset");

handle.addEventListener("pointerdown", (event) => {
  event.preventDefault();
  const startX = event.clientX;
  const startY = event.clientY;
  const startW = state.width;
  const startH = state.height;
  handle.setPointerCapture(event.pointerId);
  const move = (moveEvent) => {
    state.width = Math.max(MIN_W, Math.round(startW + moveEvent.clientX - startX));
    state.height = Math.max(MIN_H, Math.round(startH + moveEvent.clientY - startY));
    applySize();
  };
  const up = () => {
    handle.removeEventListener("pointermove", move);
    handle.removeEventListener("pointerup", up);
  };
  handle.addEventListener("pointermove", move);
  handle.addEventListener("pointerup", up);
});

reset.addEventListener("click", () => {
  state.width = MIN_W;
  state.height = MIN_H;
  applySize();
});

render();
void refreshDesk();
window.setInterval(() => void refreshDesk(), 8000);
