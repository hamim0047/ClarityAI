import React from "react";
import {
  scenarios,
  defaults as baseDefaults,
  conditions,
  getScenario,
  responseHeading,
} from "./data.js";

// Use the expanded, curated source-linked research dataset.
const defaults = { ...baseDefaults, theme: "Dark" };

const paths = {
  home: "M3 11l9-8 9 8M5 10v11h5v-6h4v6h5V10",
  moon: "M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z",
  spark: "M12 2l2.5 7.5L22 12l-7.5 2.5L12 22l-2.5-7.5L2 12l7.5-2.5L12 2z",
  chat: "M21 11.5a8.5 8.5 0 01-8.5 8.5H4l2-5a8.5 8.5 0 1115-3.5z",
  plus: "M12 5v14M5 12h14",
  search: "M21 21l-5-5M17 10a7 7 0 11-14 0 7 7 0 0114 0z",
  book: "M4 5h6a3 3 0 013 3v13a3 3 0 00-3-3H4zM20 5h-4a3 3 0 00-3 3v13a3 3 0 013-3h4z",
  compare: "M3 4h7v16H3zM14 4h7v16h-7z",
  path: "M4 4h6v6H4zM14 14h6v6h-6zM7 10v7h7M17 14V7h-7",
  users:
    "M16 21v-2a4 4 0 00-4-4H7a4 4 0 00-4 4v2M14 7a4 4 0 11-8 0 4 4 0 018 0zM17 4a4 4 0 010 8M21 21v-2a4 4 0 00-3-4",
  bookmark: "M6 3h12v18l-6-4-6 4z",
  settings: "M4 7h16M4 17h16M9 4v6M15 14v6",
  access: "M12 3v1M4 7l8 2 8-2M12 9v6M12 15l-5 6M12 15l5 6",
  lock: "M5 10h14v11H5zM8 10V7a4 4 0 018 0v3",
  chart: "M4 20V4M4 20h16M8 16v-4M12 16V8M16 16V5",
  help: "M12 22a10 10 0 100-20 10 10 0 000 20zM9 9a3 3 0 116 0c0 2-3 2-3 5M12 17h.01",
  chevron: "M9 18l6-6-6-6",
  down: "M6 9l6 6 6-6",
  menu: "M4 6h16M4 12h16M4 18h16",
  panel: "M3 4h18v16H3zM15 4v16",
  send: "M12 19V5M5 12l7-7 7 7",
  check: "M5 12l4 4L19 6",
  alert: "M12 3L2 21h20zM12 9v5M12 17h.01",
  info: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 11v6M12 7h.01",
  copy: "M8 8h12v12H8zM16 8V4H4v12h4",
  thumb: "M7 10l4-7c2 0 3 2 2 5h5c2 0 3 1 2 3l-2 8H7zM3 10h4v9H3z",
  close: "M6 6l12 12M18 6L6 18",
  clock: "M12 22a10 10 0 100-20 10 10 0 000 20zM12 6v6l4 2",
  trash: "M4 7h16M9 7V4h6v3M6 7l1 14h10l1-14",
  download: "M12 3v12M7 10l5 5 5-5M4 16v5h16v-5",
  arrow: "M4 12h16M14 6l6 6-6 6",
  edit: "M4 20l4-1 12-12-3-3L5 16z",
  sun: "M12 16a4 4 0 100-8 4 4 0 000 8zM12 2v2M12 20v2M2 12h2M20 12h2M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2",
};
function I({ name, size = 18 }) {
  return (
    <svg
      aria-hidden="true"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.65"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={paths[name] || paths.info} />
    </svg>
  );
}
function Button({
  children,
  icon,
  onClick,
  kind = "",
  title,
  disabled = false,
}) {
  return (
    <button
      type="button"
      title={title}
      disabled={disabled}
      className={"btn " + kind}
      onClick={onClick}
    >
      {icon && <I name={icon} />}
      {children}
    </button>
  );
}
function Toggle({ value, onChange, label, desc }) {
  return (
    <div className="setting-row">
      <div>
        <strong>{label}</strong>
        {desc && <p className="muted small">{desc}</p>}
      </div>
      <button
        role="switch"
        aria-label={label}
        aria-checked={value}
        className={"switch " + (value ? "on" : "")}
        onClick={() => onChange(!value)}
      >
        <span />
      </button>
    </div>
  );
}
function Select({ label, value, options, onChange }) {
  return (
    <label className="field">
      <span>{label}</span>
      <select
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
      >
        {options.map((o) => (
          <option key={o}>{o}</option>
        ))}
      </select>
    </label>
  );
}
function Pill({ children, type = "" }) {
  return <span className={"pill " + type}>{children}</span>;
}
function read(k, f) {
  try {
    return JSON.parse(localStorage.getItem("clarity-" + k)) || f;
  } catch {
    return f;
  }
}
function store(k, v) {
  try {
    localStorage.setItem("clarity-" + k, JSON.stringify(v));
  } catch {}
}
function download(name, data, mime = "application/json") {
  const a = document.createElement("a");
  a.href = URL.createObjectURL(new Blob([data], { type: mime }));
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}
const nav = [
  ["chat", "chat", "AI workspace"],
  ["evidence", "book", "Evidence library"],
  ["compare", "compare", "Compare answers"],
  ["path", "path", "Information pathway"],
  ["examples", "users", "Real-world examples"],
  ["saved", "bookmark", "Saved items"],
];
const settingsNav = [
  ["personal", "settings", "Personalization"],
  ["access", "access", "Accessibility"],
  ["privacy", "lock", "Privacy & data"],
  ["research", "chart", "Research mode"],
  ["help", "help", "Help & limitations"],
];
const seed = {
  id: "demo",
  title: scenarios[0].question,
  messages: [{ id: "m0", q: scenarios[0].question, sid: "study" }],
};
export default class App extends React.Component {
  constructor(props) {
    super(props);
    const p = { ...defaults, ...read("prefs", {}) };
    let history = p.retain ? read("history", [seed]) : [seed];
    this.state = {
      page: "chat",
      prefs: p,
      history,
      active: history[0]?.id || null,
      selected: history[0]?.messages.slice(-1)[0]?.id || null,
      sidebar: window.innerWidth > 700,
      panel: false,
      tab: "Evidence",
      query: "",
      search: "",
      historySearch: "",
      sourceIndex: null,
      view: "Original",
      filter: "All",
      saved: read("saved", []),
      feedback: read("feedback", []),
      toast: "",
      modal: null,
      condition: "Full interface",
      study: false,
      consent: false,
      pid: "",
      events: [],
      ratings: { trust: 3, workload: 3, satisfaction: 3 },
      studyDone: false,
      loading: false,
      temporary: false,
      step: 0,
      started: Date.now(),
      file: null,
    };
  }
  componentDidUpdate(prev, old) {
    if (old.selected !== this.state.selected && this.state.page === "chat") {
      const sc = document.querySelector(".chat-scroll");
      if (sc && sc.children[0]?.lastElementChild)
        sc.scrollTop =
          sc.children[0].lastElementChild.offsetTop - sc.children[0].offsetTop;
    }
    if (old.condition !== this.state.condition && this.state.study) {
      const tabs = [
        ["Evidence", "evidence"],
        ["Confidence", "confidence"],
        ["Uncertainty", "uncertainty"],
      ];
      const t = tabs.find((x) => this.enabled(x[1]));
      if (t && this.state.tab !== t[0]) this.setState({ tab: t[0] });
    }
    if (old.prefs !== this.state.prefs) {
      store(
        "prefs",
        this.state.prefs.memory
          ? this.state.prefs
          : { ...defaults, memory: false, retain: this.state.prefs.retain },
      );
    }
    if (
      old.history !== this.state.history ||
      old.prefs.retain !== this.state.prefs.retain
    ) {
      if (this.state.prefs.retain)
        store(
          "history",
          this.state.history.filter((h) => !h.temporary),
        );
      else
        try {
          localStorage.removeItem("clarity-history");
        } catch {}
    }
    if (old.saved !== this.state.saved) store("saved", this.state.saved);
    if (old.feedback !== this.state.feedback)
      store("feedback", this.state.feedback);
  }
  componentWillUnmount() {
    clearTimeout(this.timer);
    clearTimeout(this.responseTimer);
  }
  home = () => {
    if (this.state.study) {
      this.notice("End the research session before returning home.");
      return;
    }
    if (
      this.state.events.length &&
      !window.confirm(
        "Research events are held in memory. Export them before leaving. Leave anyway?",
      )
    )
      return;
    if (
      !this.state.prefs.retain &&
      this.state.history.some((h) => h.messages.length && h.id !== "demo") &&
      !window.confirm(
        "Conversation retention is off. Unsaved conversation history will be lost. Return home?",
      )
    )
      return;
    this.props.onHome?.();
  };
  pref = (k, v) => this.setState((s) => ({ prefs: { ...s.prefs, [k]: v } }));
  notice = (toast) => {
    this.setState({ toast });
    clearTimeout(this.timer);
    this.timer = setTimeout(() => this.setState({ toast: "" }), 3200);
  };
  log = (event, detail = "") => {
    if (this.state.study && this.state.consent)
      this.setState((s) => ({
        events: [
          ...s.events,
          {
            participant: s.pid || "anonymous",
            condition: s.condition,
            event,
            detail,
            elapsed_ms: Date.now() - s.started,
          },
        ],
      }));
  };
  go = (page) => {
    this.setState({
      page,
      filter: "All",
      search: "",
      ...(window.innerWidth <= 700 ? { sidebar: false } : {}),
    });
    this.log("navigate", page);
  };
  current = () => this.state.history.find((h) => h.id === this.state.active);
  message = () => {
    const a = this.current()?.messages || [];
    return a.find((m) => m.id === this.state.selected) || a[a.length - 1];
  };
  scenario = () => scenarios.find((s) => s.id === this.message()?.sid);
  enabled = (feature) => {
    const { study, condition, prefs } = this.state;
    if (study && condition !== "Full interface") {
      const map = {
        "Confidence only": "confidence",
        "Uncertainty only": "uncertainty",
        "Evidence only": "evidence",
        "Comparison only": "compare",
        "Accessibility only": "access",
      };
      return map[condition] === feature;
    }
    return prefs[feature] !== false;
  };
  newChat = (temporary = false) => {
    let id = String(Date.now());
    this.setState((s) => ({
      history: [
        { id, title: "New conversation", messages: [], temporary },
        ...s.history,
      ],
      ...(window.innerWidth <= 700 ? { sidebar: false } : {}),
      active: id,
      selected: null,
      page: "chat",
      temporary,
      query: "",
      sourceIndex: null,
      view: "Original",
    }));
    this.log("new_chat");
  };
  openChat = (h) => {
    this.setState({
      ...(window.innerWidth <= 700 ? { sidebar: false } : {}),
      active: h.id,
      selected: h.messages.slice(-1)[0]?.id || null,
      page: "chat",
      temporary: !!h.temporary,
      sourceIndex: null,
      view: "Original",
    });
  };
  send = (q = this.state.query) => {
    q = q.trim();
    if (!q || this.state.loading) return;
    let sid = getScenario(q)?.id || null,
      id = this.state.active || String(Date.now()),
      mid = String(Date.now()) + "m";
    this.setState((s) => {
      let h = s.history.find((c) => c.id === id) || {
        id,
        title: q,
        messages: [],
        temporary: s.temporary,
      };
      h = {
        ...h,
        title: h.messages.length ? h.title : q,
        messages: [...h.messages, { id: mid, q, sid }],
      };
      return {
        history: [h, ...s.history.filter((c) => c.id !== id)],
        active: id,
        selected: mid,
        query: "",
        page: "chat",
        loading: true,
        view: "Original",
        sourceIndex: null,
        file: null,
      };
    });
    this.log("submit_prompt", sid || "unsupported");
    this.responseTimer = setTimeout(
      () => {
        this.setState({ loading: false });
        this.log("response_shown", sid || "unsupported");
        if (
          this.state.prefs.mode === "Compare answers" &&
          sid &&
          this.enabled("compare")
        )
          this.go("compare");
      },
      this.state.prefs.mode === "Quick answer" ? 150 : 500,
    );
  };
  inspect = (index, mid) => {
    this.setState({
      selected: mid || this.state.selected,
      prefs: { ...this.state.prefs, focus: false },
      panel: true,
      tab: "Evidence",
      sourceIndex: index,
      page: "chat",
    });
    this.log("inspect_source", String(index));
  };
  save = (type, data) => {
    if (this.state.temporary) {
      this.notice("Saving is disabled in temporary chat.");
      return;
    }
    let id = type + ":" + data.id;
    if (this.state.saved.some((x) => x.id === id)) {
      this.setState((s) => ({ saved: s.saved.filter((x) => x.id !== id) }));
      this.notice("Removed from saved items");
    } else {
      this.setState((s) => ({
        saved: [...s.saved, { id, type, ...data, id }],
      }));
      this.notice("Saved to your library");
    }
    this.log("bookmark", type);
  };
  copy = (text) => {
    if (navigator.clipboard && window.isSecureContext)
      navigator.clipboard
        .writeText(text)
        .then(() => this.notice("Copied"))
        .catch(() => this.notice("Copy unavailable"));
    else {
      const t = document.createElement("textarea");
      t.value = text;
      document.body.appendChild(t);
      t.select();
      try {
        document.execCommand("copy");
        this.notice("Copied");
      } catch {
        this.notice("Copy unavailable");
      }
      t.remove();
    }
  };
  selectTab = (tab) => {
    this.setState((s) => ({
      tab,
      panel: true,
      prefs: { ...s.prefs, focus: false },
    }));
    this.log("inspect_" + tab.toLowerCase());
  };
  renderNav() {
    return (
      <aside className={"sidebar " + (!this.state.sidebar ? "collapsed" : "")}>
        <div className="brand">
          <div className="logo">
            <I name="spark" size={23} />
          </div>
          <div>
            <strong>
              Clarity<span>AI</span>
            </strong>
            <div className="eyebrow">RESEARCH PROTOTYPE</div>
          </div>
          <button
            className="icon-btn ml-auto"
            aria-label="Close sidebar"
            onClick={() => this.setState({ sidebar: false })}
          >
            <I name="panel" />
          </button>
        </div>
        <div className="sidebar-content">
          <Button kind="primary new" icon="plus" onClick={() => this.newChat()}>
            New conversation
          </Button>
          <div className="nav-label">WORKSPACE</div>
          {nav
            .filter(
              ([key]) =>
                !this.state.study ||
                !["evidence", "compare", "path", "examples"].includes(key) ||
                (key === "compare"
                  ? this.enabled("compare")
                  : this.enabled("evidence")),
            )
            .map(([key, ic, title]) => (
              <button
                key={key}
                className={
                  "nav-item " + (this.state.page === key ? "active" : "")
                }
                aria-current={this.state.page === key ? "page" : undefined}
                onClick={() => this.go(key)}
              >
                <I name={ic} />
                {title}
              </button>
            ))}
          <div className="nav-label">RECENT CONVERSATIONS</div>
          <div className="searchbox">
            <I name="search" size={15} />
            <input
              aria-label="Search conversations"
              placeholder="Search history"
              value={this.state.historySearch}
              onChange={(e) => this.setState({ historySearch: e.target.value })}
            />
          </div>
          {this.state.history
            .filter((h) =>
              h.title
                .toLowerCase()
                .includes(this.state.historySearch.toLowerCase()),
            )
            .map((h) => (
              <div
                key={h.id}
                className={
                  "history-row " +
                  (this.state.active === h.id ? "selected" : "")
                }
              >
                <button
                  className="history-title"
                  onClick={() => this.openChat(h)}
                >
                  {h.temporary ? "◌ " : ""}
                  {h.title}
                </button>
                <button
                  className="icon-btn"
                  aria-label={"Manage " + h.title}
                  onClick={() =>
                    this.setState({ modal: { type: "history", h } })
                  }
                >
                  <I name="edit" size={13} />
                </button>
              </div>
            ))}
          <div className="nav-label">PREFERENCES</div>
          {settingsNav.map(([key, ic, title]) => (
            <button
              key={key}
              className={
                "nav-item " + (this.state.page === key ? "active" : "")
              }
              aria-current={this.state.page === key ? "page" : undefined}
              onClick={() => this.go(key)}
            >
              <I name={ic} />
              {title}
            </button>
          ))}
        </div>
        <div className="profile">
          <div className="avatar">R</div>
          <div className="profile-copy">
            <strong>Research participant</strong>
            <div className="small muted">Local demo workspace</div>
          </div>
          {this.props.onHome && (
            <button
              className="icon-btn workspace-home"
              title="Return to landing page"
              aria-label="Return to landing page"
              onClick={this.home}
            >
              <I name="home" />
            </button>
          )}
        </div>
      </aside>
    );
  }
  renderHeader() {
    let title = [...nav, ...settingsNav].find(
      (x) => x[0] === this.state.page,
    )?.[2];
    return (
      <header className="topbar">
        <div className="flex items-center gap-3">
          {(!this.state.sidebar || this.state.prefs.focus) && (
            <button
              className="icon-btn"
              aria-label="Open sidebar"
              onClick={() => {
                this.setState({ sidebar: true });
                this.pref("focus", false);
              }}
            >
              <I name="menu" />
            </button>
          )}
          <div>
            <div className="page-title">{title}</div>
            <div className="small muted">
              {this.state.study
                ? "Study condition: " + this.state.condition
                : "Designed for informed trust"}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Pill type="demo">Demo mode</Pill>
          <button
            type="button"
            className="icon-btn theme-switch"
            title={
              this.state.prefs.theme === "Dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            aria-label={
              this.state.prefs.theme === "Dark"
                ? "Switch to light theme"
                : "Switch to dark theme"
            }
            onClick={() =>
              this.pref(
                "theme",
                this.state.prefs.theme === "Dark" ? "Light" : "Dark",
              )
            }
          >
            <I name={this.state.prefs.theme === "Dark" ? "sun" : "moon"} />
          </button>
          <Button
            icon="sun"
            kind={this.state.prefs.focus ? "selected-btn" : "ghost"}
            onClick={() => this.pref("focus", !this.state.prefs.focus)}
          >
            Focus
          </Button>
          {this.state.page === "chat" && (
            <button
              className="icon-btn"
              aria-label="Toggle transparency panel"
              onClick={() =>
                this.setState((s) => ({
                  panel: !s.panel,
                  prefs: s.panel ? s.prefs : { ...s.prefs, focus: false },
                }))
              }
            >
              <I name="panel" />
            </button>
          )}
        </div>
      </header>
    );
  }
  renderResponse(m) {
    const s = scenarios.find((x) => x.id === m.sid),
      p = this.state.prefs,
      access = this.enabled("access");
    const isActive = this.state.selected === m.id,
      view = isActive ? this.state.view : "Original";
    const simple = access && (view === "Simple" || p.language === "Simple");
    const short =
      access &&
      (view === "Summary" || (view === "Original" && p.length === "Short"));
    const detailed =
      access &&
      (p.length === "Detailed" ||
        p.mode === "Deep explanation" ||
        view === "Detailed");
    const format = access ? p.format : "Paragraphs";
    const evidence = this.enabled("evidence"),
      uncertainty = this.enabled("uncertainty"),
      confidence = this.enabled("confidence"),
      comparison = this.enabled("compare");
    const openTab = (tab) => {
      this.setState({ selected: m.id });
      this.selectTab(tab);
    };
    const summary = s && (simple ? s.simple : s.summary);
    const includeIntro = !access || p.summary || short;
    const fullText =
      s &&
      [
        includeIntro ? summary : "",
        ...(!short
          ? s.claims.map(
              (c, i) =>
                `${responseHeading(s, i)}\n${simple ? c.simple : c.text}${evidence && c.source !== null ? ` [${c.source + 1}]` : ""}${detailed && uncertainty && c.reason ? `\nLimitation: ${c.reason}` : ""}`,
            )
          : []),
        !short && !simple ? `Practical example\n${s.example}` : "",
        evidence
          ? `Sources\n${s.sources.map((x, i) => `[${i + 1}] ${x.title} — ${x.url || "URL unavailable"}`).join("\n")}`
          : "",
      ]
        .filter(Boolean)
        .join("\n\n");
    const claimText = (c, i) => (
      <React.Fragment>
        {simple ? c.simple : c.text}
        {evidence && c.source !== null && (
          <button
            className="natural-citation"
            aria-label={`Inspect source ${c.source + 1} for point ${i + 1}`}
            onClick={() => this.inspect(c.source, m.id)}
          >
            [{c.source + 1}]
          </button>
        )}
        {uncertainty && c.status === "Uncertain" && (
          <button
            className="natural-uncertainty"
            aria-label={`Explain uncertainty for point ${i + 1}`}
            onClick={() => openTab("Uncertainty")}
          >
            <I name="alert" size={13} />
            Uncertainty
          </button>
        )}
        {detailed && uncertainty && c.reason && (
          <span className="natural-limitation">
            Why this is uncertain: {c.reason}
          </span>
        )}
      </React.Fragment>
    );
    return (
      <article className="conversation-block" key={m.id}>
        <div className="user-message">
          <span className="small muted">You</span>
          <div>{m.q}</div>
        </div>
        <div className="answer natural-answer">
          <div className="flex items-center gap-2 flex-wrap">
            <span className="assistant-mark">
              <I name="spark" size={18} />
            </span>
            <strong>ClarityAI</strong>
            <span className="small muted">Prewritten research demo</span>
            {this.state.temporary && <Pill>Temporary chat</Pill>}
          </div>
          {this.state.loading && isActive ? (
            <p className="loading">Preparing demonstration response…</p>
          ) : !s ? (
            <div className="answer-body">
              <p>
                I can demonstrate responses for the topics below. A live AI
                model is not connected yet, so I cannot answer an arbitrary new
                question.
              </p>
              <div className="flex flex-wrap gap-2">
                {scenarios.map((x) => (
                  <Button key={x.id} onClick={() => this.send(x.question)}>
                    {x.question}
                  </Button>
                ))}
              </div>
            </div>
          ) : (
            <React.Fragment>
              <div className="answer-body natural-body">
                {includeIntro && <p className="natural-intro">{summary}</p>}
                {!short && (
                  <React.Fragment>
                    {format === "Table" ? (
                      <div className="natural-table-wrap">
                        <table className="natural-table">
                          <thead>
                            <tr>
                              <th>Topic</th>
                              <th>Explanation</th>
                            </tr>
                          </thead>
                          <tbody>
                            {s.claims.map((c, i) => (
                              <tr key={i}>
                                <th scope="row">{responseHeading(s, i)}</th>
                                <td>{claimText(c, i)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    ) : format === "Bullets" ? (
                      <ul className="natural-list">
                        {s.claims.map((c, i) => (
                          <li key={i}>
                            <strong>{responseHeading(s, i)}: </strong>
                            {claimText(c, i)}
                          </li>
                        ))}
                      </ul>
                    ) : (
                      <div className="natural-sections">
                        {s.claims.map((c, i) => (
                          <section key={i}>
                            <h3>
                              {format === "Steps" ? `${i + 1}. ` : ""}
                              {responseHeading(s, i)}
                            </h3>
                            <p>{claimText(c, i)}</p>
                          </section>
                        ))}
                      </div>
                    )}
                    {!simple && (
                      <section className="natural-example">
                        <h3>Practical example</h3>
                        <p>{s.example}</p>
                      </section>
                    )}
                  </React.Fragment>
                )}
                {!short && access && p.highlight && (
                  <p className="natural-takeaway">
                    <strong>Bottom line:</strong> {s.simple}
                  </p>
                )}
                {evidence && (
                  <div className="natural-sources">
                    <strong>Sources</strong>
                    <div className="flex flex-wrap gap-2 mt-2">
                      {s.sources.map((x, i) => (
                        <button
                          key={i}
                          className="source-chip"
                          onClick={() => this.inspect(i, m.id)}
                        >
                          <I name="book" size={14} />
                          <span>
                            {i + 1}. {x.title.split(" — ")[0]}
                          </span>
                          <I name="chevron" size={13} />
                        </button>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="answer-actions natural-tools">
                {evidence && (
                  <Button icon="book" onClick={() => openTab("Evidence")}>
                    Sources
                  </Button>
                )}
                {confidence && (
                  <Button icon="info" onClick={() => openTab("Confidence")}>
                    Confidence: unavailable
                  </Button>
                )}
                {uncertainty && (
                  <Button icon="alert" onClick={() => openTab("Uncertainty")}>
                    Uncertainty
                  </Button>
                )}
                {uncertainty && (
                  <Button
                    icon="check"
                    onClick={() => {
                      openTab("Verification");
                      this.log("verify");
                    }}
                  >
                    Verify
                  </Button>
                )}
                {comparison && (
                  <Button
                    icon="compare"
                    onClick={() => {
                      this.setState({ selected: m.id });
                      this.go("compare");
                    }}
                  >
                    Compare
                  </Button>
                )}
                {evidence && (
                  <Button icon="path" onClick={() => openTab("Pathway")}>
                    Pathway
                  </Button>
                )}
                {access && (
                  <select
                    aria-label="Answer representation"
                    value={view}
                    onChange={(e) => {
                      this.setState({ selected: m.id, view: e.target.value });
                      this.log("representation", e.target.value);
                    }}
                  >
                    {["Original", "Simple", "Summary", "Detailed"].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                )}
              </div>
              <div className="answer-footer">
                <div className="flex gap-1">
                  <button
                    className="icon-btn"
                    title="Copy answer"
                    aria-label="Copy answer"
                    onClick={() => this.copy(fullText)}
                  >
                    <I name="copy" size={16} />
                  </button>
                  <button
                    className="icon-btn"
                    title="Save answer"
                    aria-label="Save answer"
                    onClick={() =>
                      this.save("Answer", {
                        id: m.id,
                        title: s.title,
                        sid: s.id,
                        text: fullText,
                      })
                    }
                  >
                    <I name="bookmark" size={16} />
                  </button>
                  <button
                    className="icon-btn"
                    title="Give feedback"
                    aria-label="Give feedback"
                    onClick={() =>
                      this.state.temporary
                        ? this.notice("Feedback is disabled in temporary chat.")
                        : this.setState({
                            modal: { type: "feedback", mid: m.id },
                          })
                    }
                  >
                    <I name="thumb" size={16} />
                  </button>
                </div>
                <span className="small muted">
                  {this.state.feedback.filter((f) => f.mid === m.id).length
                    ? `Local helpfulness: ${(this.state.feedback.filter((f) => f.mid === m.id).reduce((a, f) => a + Number(f.rating), 0) / this.state.feedback.filter((f) => f.mid === m.id).length).toFixed(1)}/5 (not accuracy)`
                    : "Curated demonstration · No live verification"}
                </span>
              </div>
            </React.Fragment>
          )}
        </div>
      </article>
    );
  }
  renderChat() {
    const h = this.current(),
      p = this.state.prefs;
    return (
      <div className="chat-layout">
        <section className="chat-main">
          <div className="chat-scroll">
            <div
              className="chat-content"
              style={{
                maxWidth: p.width,
                fontSize: p.size,
                lineHeight: p.spacing,
              }}
            >
              {!h?.messages.length ? (
                <div className="welcome">
                  <span className="hero-mark">
                    <I name="spark" size={32} />
                  </span>
                  <h1>What would you like to understand?</h1>
                  <p className="muted">
                    Explore an answer, inspect its evidence, and decide what to
                    trust.
                  </p>
                  <div className="example-grid">
                    {scenarios.map((s) => (
                      <button
                        key={s.id}
                        className="prompt-example"
                        onClick={() => this.send(s.question)}
                      >
                        <I name="chat" />
                        <strong>{s.question}</strong>
                        <I name="arrow" size={16} />
                      </button>
                    ))}
                  </div>
                </div>
              ) : (
                h.messages.map((m) => this.renderResponse(m))
              )}
            </div>
          </div>
          <div className="composer-wrap">
            <div className="composer">
              <textarea
                aria-label="Your question"
                placeholder="Ask a question or choose an example…"
                value={this.state.query}
                onChange={(e) => this.setState({ query: e.target.value })}
                onKeyDown={(e) => {
                  if (
                    e.key === "Enter" &&
                    !e.shiftKey &&
                    !e.nativeEvent.isComposing
                  ) {
                    e.preventDefault();
                    this.send();
                  }
                }}
              />
              <div className="composer-controls">
                <div className="flex flex-wrap gap-2">
                  {this.enabled("access") && (
                    <React.Fragment>
                      <select
                        aria-label="Response length"
                        value={p.length}
                        onChange={(e) => this.pref("length", e.target.value)}
                      >
                        {["Short", "Balanced", "Detailed"].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                      <select
                        aria-label="Language complexity"
                        value={p.language}
                        onChange={(e) => this.pref("language", e.target.value)}
                      >
                        {["Simple", "Standard", "Academic"].map((x) => (
                          <option key={x}>{x}</option>
                        ))}
                      </select>
                    </React.Fragment>
                  )}
                  <select
                    aria-label="Response mode"
                    value={p.mode}
                    onChange={(e) => this.pref("mode", e.target.value)}
                  >
                    {[
                      "Evidence-based",
                      "Quick answer",
                      "Deep explanation",
                      "Compare answers",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                  <Button
                    icon="settings"
                    kind="ghost"
                    title="Response preferences"
                    onClick={() =>
                      this.setState({ modal: { type: "preferences" } })
                    }
                  >
                    Options
                  </Button>
                </div>
                <button
                  className="send"
                  aria-label="Send question"
                  disabled={!this.state.query.trim() || this.state.loading}
                  onClick={() => this.send()}
                >
                  <I name="send" size={21} />
                </button>
              </div>
            </div>
            <div className="composer-note">
              <I name="info" size={13} /> Responses are predefined and
              source-linked; no live model or automated verification is
              connected.
            </div>
          </div>
        </section>
        {this.state.panel &&
          !p.focus &&
          (this.enabled("evidence") ||
            this.enabled("confidence") ||
            this.enabled("uncertainty")) && (
            <aside className="context-panel">{this.renderPanel()}</aside>
          )}
      </div>
    );
  }
  renderPanel() {
    const s = this.scenario(),
      available = [
        "Evidence",
        "Confidence",
        "Uncertainty",
        "Verification",
        "Pathway",
      ].filter((t) =>
        this.enabled(
          {
            Evidence: "evidence",
            Confidence: "confidence",
            Uncertainty: "uncertainty",
            Verification: "uncertainty",
            Pathway: "evidence",
          }[t],
        ),
      ),
      tab = available.includes(this.state.tab) ? this.state.tab : available[0];
    return (
      <React.Fragment>
        <div className="context-heading">
          <div>
            <div className="eyebrow">ANSWER TRANSPARENCY</div>
            <h2>Understand the answer</h2>
          </div>
          <button
            className="icon-btn"
            aria-label="Close transparency panel"
            onClick={() => this.setState({ panel: false })}
          >
            <I name="close" />
          </button>
        </div>
        <div className="tabs">
          {["Evidence", "Confidence", "Uncertainty", "Verification", "Pathway"]
            .filter((t) =>
              this.enabled(
                {
                  Evidence: "evidence",
                  Confidence: "confidence",
                  Uncertainty: "uncertainty",
                  Verification: "uncertainty",
                  Pathway: "evidence",
                }[t],
              ),
            )
            .map((t) => (
              <button
                key={t}
                className={tab === t ? "active" : ""}
                aria-pressed={tab === t}
                onClick={() => this.selectTab(t)}
              >
                {t}
              </button>
            ))}
        </div>
        <div className="panel-body">
          {!s ? (
            <div className="empty">
              <I name="book" size={28} />
              <p>Choose a demonstration answer to inspect its information.</p>
            </div>
          ) : tab === "Evidence" && this.enabled("evidence") ? (
            <React.Fragment>
              <div className="flex items-center justify-between mb-3">
                <strong>Supporting records</strong>
                <Pill>{s.sources.length} sources</Pill>
              </div>
              <p className="small muted mb-4">
                Real publications and guidance, selected for these predefined
                research scenarios. No live retrieval.
              </p>
              {this.state.prefs.source !== "Any source type" && (
                <div className="note">
                  Preferred source: {this.state.prefs.source}. Live source
                  filtering is unavailable in this demo.
                </div>
              )}
              {s.sources.map((x, i) =>
                this.sourceCard(s, x, i, this.state.sourceIndex === i),
              )}
              <div className="note">
                <div className="flex items-center gap-2">
                  <I name="info" />
                  <strong>Evidence coverage</strong>
                </div>
                <p>
                  {s.claims.filter((c) => c.source !== null).length} claims link
                  to curated sources;{" "}
                  {s.claims.filter((c) => c.status === "Uncertain").length}{" "}
                  claims or recommendations have unresolved context or evidence
                  gaps. Links are not automated verification.
                </p>
              </div>
              <Button icon="path" kind="wide" onClick={() => this.go("path")}>
                Explore information pathway
              </Button>
            </React.Fragment>
          ) : tab === "Confidence" && this.enabled("confidence") ? (
            <React.Fragment>
              <Pill type="amber">Confidence unavailable</Pill>
              <h3>No calibrated score</h3>
              <p>
                Confidence estimates cannot be calculated from this static
                dataset. A numerical score would be misleading.
              </p>
              <div className="note">
                <strong>What is missing?</strong>
                <p>
                  Live retrieval, model-specific calibration and independent
                  validation.
                </p>
              </div>
            </React.Fragment>
          ) : tab === "Uncertainty" && this.enabled("uncertainty") ? (
            <React.Fragment>
              <Pill type="amber">Context dependent</Pill>
              {s.claims
                .filter((c) => c.status === "Uncertain")
                .map((c) => (
                  <div className="note mb-3" key={c.text}>
                    <h3>{c.text}</h3>
                    <p>{c.reason || "Further evidence is needed."}</p>
                  </div>
                ))}
              <Button
                icon="check"
                onClick={() => this.selectTab("Verification")}
              >
                Verification steps
              </Button>
            </React.Fragment>
          ) : tab === "Verification" && this.enabled("uncertainty") ? (
            <React.Fragment>
              <h3>Verification checklist</h3>
              <p className="muted small">
                Manual checks, not automated fact-checking.
              </p>
              {[
                "Identify the specific claim",
                "Find a relevant original source",
                "Check date and scope",
                "Compare independent evidence",
                "Mark unresolved uncertainty",
              ].map((x) => (
                <label className="check-row" key={x}>
                  <input
                    type="checkbox"
                    onChange={() => this.log("verification_step", x)}
                  />
                  {x}
                </label>
              ))}
              {this.enabled("compare") && (
                <Button icon="compare" onClick={() => this.go("compare")}>
                  Compare demo answers
                </Button>
              )}
            </React.Fragment>
          ) : tab === "Pathway" && this.enabled("evidence") ? (
            <React.Fragment>
              {this.pathway(s)}
              <Button kind="wide" onClick={() => this.go("path")}>
                Open full explorer
              </Button>
            </React.Fragment>
          ) : (
            <p className="muted">
              This feature is hidden in the selected study condition.
            </p>
          )}
        </div>
      </React.Fragment>
    );
  }
  sourceCard(s, x, i, active = false) {
    return (
      <div
        key={s.id + i}
        className={"source-card " + (active ? "source-selected" : "")}
      >
        <div className="flex items-center gap-2">
          <span className="source-icon">
            <I name="book" size={17} />
          </span>
          <span className="small muted">RECORD {i + 1} · CURATED</span>
        </div>
        <h3>{x.title}</h3>
        <Pill>{x.type}</Pill>
        <p>{x.detail}</p>
        {x.url && (
          <a
            className="btn mt-2"
            href={x.url}
            target="_blank"
            rel="noopener noreferrer"
          >
            Open original source ↗
          </a>
        )}
        <details open={active || undefined}>
          <summary>Claim & limitations</summary>
          {s.claims
            .filter((c) => c.source === i)
            .map((c) => (
              <p key={c.text}>{c.text}</p>
            ))}
          <p className="muted">{x.limit}</p>
        </details>
        <div className="flex gap-2 flex-wrap mt-3">
          <Button
            icon="bookmark"
            onClick={() =>
              this.save("Source", {
                id: s.id + i,
                title: x.title,
                text: x.detail,
                sid: s.id,
              })
            }
          >
            Save
          </Button>
          <Button
            icon="arrow"
            onClick={() => {
              if (this.scenario()?.id !== s.id) {
                this.send(s.question);
                this.setState({ panel: true, tab: "Evidence", sourceIndex: i });
                this.log("inspect_source", String(i));
              } else this.inspect(i);
            }}
          >
            Inspect
          </Button>
        </div>
      </div>
    );
  }
  pathway(s) {
    return (
      <div className="pathway">
        {[
          ["User question", s.question],
          [
            "Curated sources",
            s.sources.map((x) => x.title.split(" — ")[0]).join(" · "),
          ],
          [
            "Claims",
            `${s.claims.filter((c) => c.source !== null).length} source-linked claims; ${s.claims.filter((c) => c.status === "Uncertain").length} unresolved claims or recommendations`,
          ],
          ["Response", s.summary],
          ["Verification status", "Not independently verified"],
        ].map(([title, desc], i) => (
          <div key={title} className="path-step">
            <span className="step-number">{i + 1}</span>
            <div>
              <strong>{title}</strong>
              <p>{desc}</p>
            </div>
          </div>
        ))}
      </div>
    );
  }
  renderContent() {
    const s = this.scenario(),
      p = this.state.prefs,
      pg = this.state.page;
    const head = (title, desc) => (
      <div className="section-heading">
        <div className="eyebrow">CLARITYAI WORKSPACE</div>
        <h1>{title}</h1>
        <p className="muted">{desc}</p>
      </div>
    );
    const empty = (
      <div className="empty card">
        <I name="chat" size={32} />
        <h3>No demonstration answer selected</h3>
        <p>Open a supported example to explore this feature.</p>
        <Button kind="primary" onClick={() => this.send(scenarios[0].question)}>
          Try study example
        </Button>
      </div>
    );
    const toggle = (k, label, desc) => (
      <Toggle
        key={k}
        label={label}
        desc={desc}
        value={p[k]}
        onChange={(v) => {
          this.pref(k, v);
          this.log("setting", k + ":" + v);
        }}
      />
    );
    const select = (k, label, opts) => (
      <Select
        key={k}
        label={label}
        options={opts}
        value={p[k]}
        onChange={(v) => this.pref(k, v)}
      />
    );
    if (pg === "evidence")
      return (
        <React.Fragment>
          {head(
            "Evidence library",
            "Inspect supporting records and their limitations.",
          )}
          <div className="filter-bar">
            <Select
              label="Source type"
              options={[
                "All",
                ...new Set(
                  scenarios.flatMap((x) => x.sources.map((r) => r.type)),
                ),
              ]}
              value={this.state.filter}
              onChange={(filter) => this.setState({ filter })}
            />
            <label className="field">
              <span>Search records</span>
              <input
                value={this.state.search}
                onChange={(e) => this.setState({ search: e.target.value })}
                placeholder="Search evidence…"
              />
            </label>
          </div>
          <div className="cards-grid">
            {scenarios
              .flatMap((x) => x.sources.map((r, i) => ({ x, r, i })))
              .filter(
                ({ r }) =>
                  (this.state.filter === "All" ||
                    r.type === this.state.filter) &&
                  r.title
                    .toLowerCase()
                    .includes(this.state.search.toLowerCase()),
              )
              .map(({ x, r, i }) => this.sourceCard(x, r, i))}
          </div>
        </React.Fragment>
      );
    if (pg === "compare")
      return (
        <React.Fragment>
          {head(
            "Compare answers",
            "Explore disagreements and similarities without assuming agreement proves truth.",
          )}
          {!s ? (
            empty
          ) : (
            <React.Fragment>
              <div className="note mb-4">
                <strong>{s.question}</strong>
                <p>
                  Three predefined alternative answers, not independently
                  generated by live models.
                </p>
              </div>
              <div className="compare-grid">
                {s.variants.map((v, i) => (
                  <div className="card" key={i}>
                    <Pill>Variant {i + 1}</Pill>
                    <h3>Perspective {i + 1}</h3>
                    <p>{v}</p>
                    <Pill type="amber">Confidence unavailable</Pill>
                    <div className="divider" />
                    <p className="small muted">
                      Evidence status: not independently verified.
                    </p>
                    <Button
                      icon="bookmark"
                      onClick={() =>
                        this.save("Comparison", {
                          id: s.id + i,
                          title: "Variant " + (i + 1) + ": " + s.title,
                          text: v,
                          sid: s.id,
                        })
                      }
                    >
                      Save variant
                    </Button>
                  </div>
                ))}
              </div>
              <div className="card mt-4">
                <h2>Comparison summary</h2>
                <h3>Areas of disagreement</h3>
                <p>{s.disagreement}</p>
                <h3>Common supported theme in this demo</h3>
                <p>{s.summary}</p>
                <h3>Unresolved questions</h3>
                {s.claims
                  .filter((c) => c.status === "Uncertain")
                  .map((c) => (
                    <p key={c.text}>
                      {c.text} — {c.reason}
                    </p>
                  ))}
                <Button icon="book" onClick={() => this.go("evidence")}>
                  Inspect evidence library
                </Button>
              </div>
              <div className="card mt-4">
                <h2>Same answer, different representations</h2>
                <div className="compare-grid">
                  <div>
                    <strong>Original</strong>
                    <p>{s.summary}</p>
                  </div>
                  <div>
                    <strong>Simple</strong>
                    <p>{s.simple}</p>
                  </div>
                  <div>
                    <strong>Step by step</strong>
                    <ol>
                      {s.claims.map((c) => (
                        <li key={c.text}>{c.simple}</li>
                      ))}
                    </ol>
                  </div>
                </div>
              </div>
            </React.Fragment>
          )}
        </React.Fragment>
      );
    if (pg === "path")
      return (
        <React.Fragment>
          {head(
            "Information pathway",
            "See how this demonstration maps records to claims and conclusions.",
          )}
          {s ? (
            <div className="card">
              {this.pathway(s)}
              <div className="note">
                This is observable source-to-claim provenance, not hidden model
                reasoning.
              </div>
            </div>
          ) : (
            empty
          )}
        </React.Fragment>
      );
    if (pg === "examples")
      return (
        <React.Fragment>
          {head(
            "Real-world examples",
            "Illustrative scenarios, clearly separated from documented experiences.",
          )}
          <div className="cards-grid">
            {scenarios.map((x) => (
              <div className="card" key={x.id}>
                <Pill>Authored illustrative scenario</Pill>
                <h3>{x.title}</h3>
                <p>{x.example}</p>
                <p className="small muted">
                  Fictional example; not a testimonial or evidence of outcomes.
                </p>
                <Button icon="chat" onClick={() => this.send(x.question)}>
                  Explore answer
                </Button>
              </div>
            ))}
          </div>
        </React.Fragment>
      );
    if (pg === "saved")
      return (
        <React.Fragment>
          {head(
            "Saved items",
            "Revisit your saved answers, evidence and comparisons.",
          )}
          <div className="tabs large-tabs">
            {["All", "Answer", "Source", "Comparison"].map((x) => (
              <button
                key={x}
                className={this.state.filter === x ? "active" : ""}
                onClick={() => this.setState({ filter: x })}
              >
                {x}
              </button>
            ))}
          </div>
          {!this.state.saved.filter(
            (x) => this.state.filter === "All" || x.type === this.state.filter,
          ).length ? (
            <div className="empty card">
              <I name="bookmark" size={30} />
              <h3>No saved items here yet</h3>
              <p>Use the bookmark controls on answers and sources.</p>
            </div>
          ) : (
            <div className="cards-grid">
              {this.state.saved
                .filter(
                  (x) =>
                    this.state.filter === "All" || x.type === this.state.filter,
                )
                .map((x) => (
                  <div key={x.id} className="card">
                    <Pill>{x.type}</Pill>
                    <h3>{x.title}</h3>
                    <p>{x.text}</p>
                    <div className="flex gap-2">
                      <Button
                        icon="chat"
                        onClick={() =>
                          this.send(
                            scenarios.find((y) => y.id === x.sid)?.question ||
                              "",
                          )
                        }
                      >
                        Open example
                      </Button>
                      <Button
                        icon="trash"
                        onClick={() =>
                          this.setState((s) => ({
                            saved: s.saved.filter((y) => y.id !== x.id),
                          }))
                        }
                      >
                        Remove
                      </Button>
                    </div>
                  </div>
                ))}
            </div>
          )}
        </React.Fragment>
      );
    if (pg === "personal")
      return (
        <React.Fragment>
          {head(
            "Personalization",
            "Choose how ClarityAI presents information to you.",
          )}
          <div className="card">
            <h2>Response preferences</h2>
            {this.responsePrefs()}
            <div className="divider" />
            {toggle(
              "memory",
              "Remember preferences",
              "Store preferences on this browser between visits.",
            )}
            {toggle(
              "retain",
              "Keep conversation history",
              "Save non-temporary conversations on this browser.",
            )}
          </div>
          <div className="card mt-4">
            <h2>Transparency defaults</h2>
            {toggle("evidence", "Show evidence")}
            {toggle("uncertainty", "Highlight uncertainty")}
            {toggle("confidence", "Show confidence information")}
            {toggle("compare", "Enable answer comparison")}
          </div>
          <Button
            kind="wide mt-4"
            onClick={() =>
              this.setState({ modal: { type: "onboarding" }, step: 0 })
            }
          >
            Run preference setup
          </Button>
        </React.Fragment>
      );
    if (pg === "access")
      return (
        <React.Fragment>
          {head(
            "Cognitive accessibility",
            "Make the interface more comfortable without sharing a diagnosis.",
          )}
          <div className="settings-grid">
            <div className="card">
              <h2>Reading & display</h2>
              {select("theme", "Theme", [
                "Light",
                "Dark",
                "High contrast",
                "Low stimulation",
              ])}
              {select("font", "Font", ["System", "Serif", "Monospace"])}
              {[
                ["size", "Text size", 14, 22, 1],
                ["spacing", "Line spacing", 1.3, 2, 0.1],
                ["width", "Reading width", 500, 900, 50],
              ].map(([k, l, min, max, step]) => (
                <label className="field" key={k}>
                  <span>
                    {l} <strong className="float-right">{p[k]}</strong>
                  </span>
                  <input
                    type="range"
                    min={min}
                    max={max}
                    step={step}
                    value={p[k]}
                    onChange={(e) => this.pref(k, Number(e.target.value))}
                  />
                </label>
              ))}
              {select("language", "Language", [
                "Simple",
                "Standard",
                "Academic",
              ])}
              {select("format", "Response format", [
                "Bullets",
                "Paragraphs",
                "Steps",
                "Table",
              ])}
            </div>
            <div className="card">
              <h2>Focus & comprehension</h2>
              {toggle("highlight", "Highlight key information")}
              {toggle("summary", "Show summary first")}
              {toggle("focus", "Focus mode", "Hide secondary panels.")}
              {toggle("reduceMotion", "Reduce motion")}
              {select("length", "Default length", [
                "Short",
                "Balanced",
                "Detailed",
              ])}
              <Button
                onClick={() => {
                  this.setState({
                    prefs: { ...defaults, memory: p.memory, retain: p.retain },
                  });
                  this.notice("Preferences reset");
                }}
              >
                Reset preferences
              </Button>
            </div>
          </div>
          <div
            className="card mt-4"
            style={{
              fontSize: p.size,
              lineHeight: p.spacing,
              maxWidth: p.width,
            }}
          >
            <div className="eyebrow">LIVE PREVIEW</div>
            <h2>Make information easier to process</h2>
            {p.summary && (
              <p className="summary-block">
                {p.language === "Simple"
                  ? scenarios[0].simple
                  : scenarios[0].summary}
              </p>
            )}
            {p.highlight && (
              <p>
                <strong>Key takeaway:</strong> Review information in small
                sections.
              </p>
            )}
            {p.length !== "Short" &&
              scenarios[0].claims.map((c, i) => (
                <p key={i}>
                  {p.format === "Steps"
                    ? i + 1 + ". "
                    : p.format === "Bullets"
                      ? "• "
                      : ""}
                  {p.language === "Simple" ? c.simple : c.text}
                </p>
              ))}
          </div>
        </React.Fragment>
      );
    if (pg === "privacy")
      return (
        <React.Fragment>
          {head(
            "Privacy & data",
            "You control what is stored in this local prototype.",
          )}
          <div className="card">
            <h2>Memory and retention</h2>
            {toggle("memory", "Remember preferences")}
            {toggle("retain", "Store conversation history")}
            <p className="note">
              No diagnosis or sensitive personal profile is inferred. Data stays
              in your browser; no remote services are connected. Local storage
              is not encrypted.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button icon="chat" onClick={() => this.newChat(true)}>
                Start temporary chat
              </Button>
              <Button
                icon="download"
                onClick={() =>
                  download(
                    "clarity-local-data.json",
                    JSON.stringify(
                      {
                        preferences: p,
                        history: this.state.history.filter((h) => !h.temporary),
                        saved: this.state.saved,
                        feedback: this.state.feedback,
                      },
                      null,
                      2,
                    ),
                  )
                }
              >
                Export my data
              </Button>
            </div>
          </div>
          <div className="card mt-4">
            <h2>Delete data</h2>
            <p>
              Remove locally saved conversations, bookmarks, feedback,
              preferences, or research session data.
            </p>
            <div className="flex flex-wrap gap-2">
              <Button
                icon="trash"
                onClick={() =>
                  this.setState({
                    modal: { type: "delete", target: "history" },
                  })
                }
              >
                Delete conversations
              </Button>
              <Button
                icon="trash"
                onClick={() =>
                  this.setState({ modal: { type: "delete", target: "all" } })
                }
              >
                Clear all local data
              </Button>
            </div>
          </div>
        </React.Fragment>
      );
    if (pg === "research") return this.research(head);
    return (
      <React.Fragment>
        {head(
          "Help & limitations",
          "Know what this prototype can and cannot do.",
        )}
        <div className="card">
          <h2>About this research prototype</h2>
          <p>
            ClarityAI is a frontend demonstration designed around
            participant-derived transparency, uncertainty, personalization and
            cognitive accessibility requirements.
          </p>
          {[
            [
              "Are the citations real?",
              "Yes. The dataset links to curated public publications and guidance. The prototype does not retrieve or verify sources live.",
            ],
            [
              "Are confidence percentages calculated?",
              "No. Confidence is unavailable because no calibration service is connected.",
            ],
            [
              "Can I ask any question?",
              "You can enter any question, but only seven curated topics have predefined responses.",
            ],
            [
              "Is verification automatic?",
              "No. The verification checklist supports manual assessment; it does not establish correctness.",
            ],
            [
              "Is this ready for participant data collection?",
              "Not without institutional approval, protocol validation, secure storage and accessibility testing.",
            ],
          ].map(([q, a]) => (
            <details className="faq" key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </React.Fragment>
    );
  }
  responsePrefs() {
    const p = this.state.prefs;
    return (
      <div className="settings-grid">
        {[
          ["length", "Response length", ["Short", "Balanced", "Detailed"]],
          [
            "format",
            "Response format",
            ["Bullets", "Paragraphs", "Steps", "Table"],
          ],
          [
            "language",
            "Language complexity",
            ["Simple", "Standard", "Academic"],
          ],
          [
            "source",
            "Preferred sources (demo preference)",
            [
              "Any source type",
              "Research",
              "Reports",
              "Government",
              "Official documentation",
            ],
          ],
          [
            "tone",
            "Communication tone (demo preference)",
            ["Neutral", "Friendly", "Formal"],
          ],
          [
            "mode",
            "Response mode",
            [
              "Evidence-based",
              "Quick answer",
              "Deep explanation",
              "Compare answers",
            ],
          ],
        ].map(([k, l, o]) => (
          <Select
            key={k}
            label={l}
            value={p[k]}
            options={o}
            onChange={(v) => {
              this.pref(k, v);
              this.log("preference", k + ":" + v);
            }}
          />
        ))}
      </div>
    );
  }
  research(head) {
    const s = this.state;
    const csv = () => {
      const quote = (v) => '"' + String(v).replace(/"/g, '""') + '"';
      const keys = [
        "participant",
        "condition",
        "event",
        "detail",
        "elapsed_ms",
      ];
      download(
        "clarity-study.csv",
        keys.join(",") +
          "\n" +
          s.events
            .map((x) => keys.map((k) => quote(x[k])).join(","))
            .join("\n"),
        "text/csv",
      );
    };
    return (
      <React.Fragment>
        {head(
          "Research evaluation",
          "Configure demonstration conditions and collect consented local interaction events.",
        )}
        <div className="note mb-4">
          <strong>Research sandbox</strong>
          <p>
            Use pseudonymous identifiers only. Logging is local and in memory;
            no real participant data is transmitted. Feature conditions are
            exploratory, not validated experimental controls.
          </p>
        </div>
        <div className="card">
          <h2>Session configuration</h2>
          <label className="field">
            <span>Participant identifier</span>
            <input
              value={s.pid}
              disabled={s.study}
              placeholder="e.g. P01"
              onChange={(e) => this.setState({ pid: e.target.value })}
            />
          </label>
          <Select
            label="Interface condition"
            value={s.condition}
            options={conditions}
            onChange={(condition) => {
              if (s.study) this.log("condition_change", condition);
              this.setState({ condition });
            }}
          />
          <label className="check-row">
            <input
              type="checkbox"
              checked={s.consent}
              disabled={s.study}
              onChange={(e) => this.setState({ consent: e.target.checked })}
            />{" "}
            I consent to local demonstration interaction logging.
          </label>
          <div className="flex gap-2 flex-wrap">
            <Button
              kind="primary"
              disabled={!s.consent || !s.pid.trim() || s.study}
              onClick={() => {
                this.setState(
                  {
                    study: true,
                    started: Date.now(),
                    events: [],
                    studyDone: false,
                    tab:
                      s.condition === "Confidence only"
                        ? "Confidence"
                        : s.condition === "Uncertainty only"
                          ? "Uncertainty"
                          : "Evidence",
                  },
                  () => this.log("session_start"),
                );
                this.notice("Research session started");
              }}
            >
              Start session
            </Button>
            <Button
              disabled={!s.study}
              onClick={() => {
                this.log("session_end");
                this.setState({ study: false, studyDone: true });
                this.notice("Session stopped");
              }}
            >
              End session
            </Button>
            <Button icon="chat" onClick={() => this.go("chat")}>
              Open workspace
            </Button>
          </div>
        </div>
        <div className="stats-grid mt-4">
          {[
            ["Logged events", s.events.length],
            [
              "Source inspections",
              s.events.filter((e) => e.event === "inspect_source").length,
            ],
            [
              "Verification actions",
              s.events.filter((e) => e.event.startsWith("verif")).length,
            ],
            [
              "Comparisons opened",
              s.events.filter(
                (e) => e.event === "navigate" && e.detail === "compare",
              ).length,
            ],
          ].map(([l, v]) => (
            <div className="card" key={l}>
              <div className="eyebrow">{l}</div>
              <div className="stat">{v}</div>
            </div>
          ))}
        </div>
        <div className="card mt-4">
          <h2>Post-task questionnaire</h2>
          {[
            ["trust", "Perceived trust"],
            ["workload", "Cognitive workload"],
            ["satisfaction", "Satisfaction"],
          ].map(([k, l]) => (
            <label className="field" key={k}>
              <span>
                {l} (1–5) <strong>{s.ratings[k]}</strong>
              </span>
              <input
                type="range"
                min="1"
                max="5"
                value={s.ratings[k]}
                onChange={(e) =>
                  this.setState((x) => ({
                    ratings: { ...x.ratings, [k]: Number(e.target.value) },
                  }))
                }
              />
            </label>
          ))}
          <Button
            disabled={!s.study}
            onClick={() => {
              this.log("questionnaire", JSON.stringify(s.ratings));
              this.notice("Questionnaire logged");
            }}
          >
            Record questionnaire
          </Button>
          <Button
            disabled={!s.study}
            onClick={() => {
              this.log("task_completed");
              this.notice("Task completion logged");
            }}
          >
            Mark task complete
          </Button>
        </div>
        <div className="card mt-4">
          <div className="flex justify-between items-center flex-wrap gap-2">
            <h2>Event log</h2>
            <Button icon="download" disabled={!s.events.length} onClick={csv}>
              Export CSV
            </Button>
          </div>
          <div className="event-table">
            <table>
              <thead>
                <tr>
                  <th>Event</th>
                  <th>Detail</th>
                  <th>Elapsed (ms)</th>
                </tr>
              </thead>
              <tbody>
                {s.events
                  .slice()
                  .reverse()
                  .map((e, i) => (
                    <tr key={i}>
                      <td>{e.event}</td>
                      <td>{e.detail}</td>
                      <td>{e.elapsed_ms}</td>
                    </tr>
                  ))}
              </tbody>
            </table>
            {!s.events.length && <p className="muted">No events recorded.</p>}
          </div>
        </div>
      </React.Fragment>
    );
  }
  renderModal() {
    const m = this.state.modal;
    if (!m) return null;
    const close = () => this.setState({ modal: null });
    return (
      <div className="overlay" onClick={close}>
        <section
          role="dialog"
          aria-modal="true"
          aria-label="ClarityAI dialog"
          className="modal"
          onClick={(e) => e.stopPropagation()}
        >
          <button
            className="icon-btn modal-close"
            aria-label="Close dialog"
            onClick={close}
          >
            <I name="close" />
          </button>
          {m.type === "preferences" ? (
            <React.Fragment>
              <h2>Response options</h2>
              {this.responsePrefs()}
              <Button kind="primary wide" onClick={close}>
                Apply options
              </Button>
            </React.Fragment>
          ) : m.type === "feedback" ? (
            <React.Fragment>
              <h2>Give feedback</h2>
              <p>
                Rate your experience. Feedback is not an accuracy measurement.
              </p>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  const d = new FormData(e.target);
                  this.setState((s) => ({
                    feedback: [
                      ...s.feedback,
                      {
                        mid: m.mid,
                        rating: d.get("rating"),
                        reason: d.get("reason"),
                        comment: d.get("comment"),
                      },
                    ],
                    modal: null,
                  }));
                  this.log("feedback", String(d.get("rating")));
                  this.notice("Feedback saved locally");
                }}
              >
                <label className="field">
                  <span>Helpfulness</span>
                  <select name="rating">
                    {[5, 4, 3, 2, 1].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Feedback category</span>
                  <select name="reason">
                    {[
                      "Helpful",
                      "Clarity",
                      "Accessibility",
                      "Factual concern",
                      "Source quality",
                      "Response length",
                    ].map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                </label>
                <label className="field">
                  <span>Optional comment</span>
                  <textarea name="comment" rows="3" />
                </label>
                <button className="btn primary wide" type="submit">
                  Submit feedback
                </button>
              </form>
            </React.Fragment>
          ) : m.type === "history" ? (
            <React.Fragment>
              <h2>Manage conversation</h2>
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  let title = new FormData(e.target).get("title").trim();
                  if (title)
                    this.setState((s) => ({
                      history: s.history.map((h) =>
                        h.id === m.h.id ? { ...h, title } : h,
                      ),
                      modal: null,
                    }));
                }}
              >
                <label className="field">
                  <span>Conversation title</span>
                  <input name="title" defaultValue={m.h.title} required />
                </label>
                <button className="btn primary" type="submit">
                  Rename
                </button>
              </form>
              <Button
                kind="danger mt-3"
                icon="trash"
                onClick={() =>
                  this.setState((s) => ({
                    history: s.history.filter((h) => h.id !== m.h.id),
                    active: s.active === m.h.id ? null : s.active,
                    modal: null,
                  }))
                }
              >
                Delete conversation
              </Button>
            </React.Fragment>
          ) : m.type === "delete" ? (
            <React.Fragment>
              <h2>Confirm deletion</h2>
              <p>
                This removes{" "}
                {m.target === "all"
                  ? "all local prototype data"
                  : "conversation history"}{" "}
                from this browser.
              </p>
              <Button
                kind="danger"
                onClick={() => {
                  if (m.target === "all") {
                    ["prefs", "history", "saved", "feedback"].forEach((k) =>
                      localStorage.removeItem("clarity-" + k),
                    );
                    this.setState({
                      history: [],
                      active: null,
                      selected: null,
                      prefs: { ...defaults },
                      saved: [],
                      feedback: [],
                      events: [],
                      study: false,
                      consent: false,
                      pid: "",
                      ratings: { trust: 3, workload: 3, satisfaction: 3 },
                      modal: null,
                    });
                  } else
                    this.setState({
                      history: [],
                      active: null,
                      selected: null,
                      modal: null,
                    });
                  this.notice("Local data cleared");
                }}
              >
                Delete
              </Button>
              <Button onClick={close}>Cancel</Button>
            </React.Fragment>
          ) : m.type === "onboarding" ? (
            <React.Fragment>
              <div className="eyebrow">STEP {this.state.step + 1} OF 5</div>
              <h2>
                {
                  [
                    "Welcome to ClarityAI",
                    "Communication preferences",
                    "Accessibility preferences",
                    "Transparency preferences",
                    "Privacy preferences",
                  ][this.state.step]
                }
              </h2>
              {this.state.step === 0 ? (
                <p>
                  Explore information at your own pace. All settings are
                  optional.
                </p>
              ) : this.state.step === 1 ? (
                this.responsePrefs()
              ) : this.state.step === 2 ? (
                <React.Fragment>
                  <Toggle
                    label="Highlight key information"
                    value={this.state.prefs.highlight}
                    onChange={(v) => this.pref("highlight", v)}
                  />
                  <Toggle
                    label="Reduce motion"
                    value={this.state.prefs.reduceMotion}
                    onChange={(v) => this.pref("reduceMotion", v)}
                  />
                </React.Fragment>
              ) : this.state.step === 3 ? (
                <React.Fragment>
                  {["evidence", "uncertainty", "confidence", "compare"].map(
                    (k) => (
                      <Toggle
                        key={k}
                        label={"Show " + k}
                        value={this.state.prefs[k]}
                        onChange={(v) => this.pref(k, v)}
                      />
                    ),
                  )}
                </React.Fragment>
              ) : (
                <Toggle
                  label="Remember preferences"
                  value={this.state.prefs.memory}
                  onChange={(v) => this.pref("memory", v)}
                />
              )}
              <div className="flex gap-2 mt-4">
                <Button
                  disabled={this.state.step === 0}
                  onClick={() => this.setState((s) => ({ step: s.step - 1 }))}
                >
                  Back
                </Button>
                <Button onClick={close}>Skip</Button>
                <Button
                  kind="primary"
                  onClick={() =>
                    this.state.step === 4
                      ? close()
                      : this.setState((s) => ({ step: s.step + 1 }))
                  }
                >
                  {this.state.step === 4 ? "Finish" : "Continue"}
                </Button>
              </div>
            </React.Fragment>
          ) : null}
        </section>
      </div>
    );
  }
  render() {
    const p = this.state.prefs;
    return (
      <div
        className={
          "app clarity-workspace theme-" +
          p.theme.toLowerCase().replace(" ", "-") +
          (p.reduceMotion ? " reduce-motion" : "") +
          (p.focus ? " focus-mode" : "")
        }
        style={{
          fontFamily:
            p.font === "Serif"
              ? "Georgia,serif"
              : p.font === "Monospace"
                ? "monospace"
                : undefined,
        }}
        onKeyDown={(e) => {
          if (e.key === "Escape") this.setState({ modal: null });
        }}
      >
        <WorkspaceStyles />
        {this.renderNav()}
        <main className="main-shell">
          {this.renderHeader()}
          {this.state.page === "chat" ? (
            this.renderChat()
          ) : (
            <div className="page-scroll">
              <div className="page-content">{this.renderContent()}</div>
            </div>
          )}
        </main>
        {this.renderModal()}
        {this.state.toast && (
          <div role="status" className="toast">
            <I name="check" />
            {this.state.toast}
          </div>
        )}
      </div>
    );
  }
}

// Scoped styles: no change to LandingPage.jsx or styles.css required.
function WorkspaceStyles() {
  return (
    <style>{`
/* ClarityAI workspace V5 — scoped overrides for existing styles.css. */
.clarity-workspace {font-size:14px; font-family:Inter,ui-sans-serif,system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif; --brand:#6366f1; --brand-hover:#4f46e5; --brand-fg:#fff;}
.clarity-workspace.theme-dark {--bg:#0b0d18;--surface:#141827;--soft:#1e2336;--line:#30354b;--text:#eef0fa;--muted:#acb5cc;--accent:#c0c6ff;--accent-soft:#272b4d;--green:#a0e6c3;--green-bg:#19362f;--amber:#f9d58b;--amber-bg:#392e20;--danger:#ffa4b0;--brand:#818cf8;--brand-hover:#a5b4fc;--brand-fg:#111225;}
.clarity-workspace.theme-light {--bg:#f8f9fc;--surface:#fff;--soft:#f1f3f8;--line:#e0e4ed;--text:#192135;--muted:#58657b;--accent:#4f46c8;--accent-soft:#eeefff;}
.clarity-workspace.theme-high-contrast {--brand:#2000a0;--brand-hover:#18007b;--brand-fg:#fff;}
.clarity-workspace.theme-low-stimulation {--brand:#466653;--brand-hover:#375442;--brand-fg:#fff;}
.clarity-workspace .sidebar{width:250px;flex-basis:250px;}
.clarity-workspace .brand{padding:20px 14px 18px;gap:10px;}
.clarity-workspace .brand strong{font-size:22px;letter-spacing:-.035em;}
.clarity-workspace .brand .eyebrow{letter-spacing:.06em;font-size:9px;}
.clarity-workspace .logo,.clarity-workspace .assistant-mark,.clarity-workspace .hero-mark{background:var(--brand);color:var(--brand-fg);box-shadow:0 4px 14px rgba(99,102,241,.15);}
.clarity-workspace.theme-dark .logo,.clarity-workspace.theme-dark .assistant-mark,.clarity-workspace.theme-dark .hero-mark{background:linear-gradient(145deg,#6366f1,#7c3aed);color:#fff;}
.clarity-workspace .sidebar-content{padding-inline:12px;}
.clarity-workspace .btn,.clarity-workspace .icon-btn,.clarity-workspace .nav-item,.clarity-workspace .history-row{border-radius:10px;}
.clarity-workspace .btn.primary,.clarity-workspace .send{background:var(--brand);border-color:var(--brand);color:var(--brand-fg);}
.clarity-workspace .btn.primary:hover,.clarity-workspace .send:hover{background:var(--brand-hover);}
.clarity-workspace .nav-item{font-size:13px;min-height:39px;}
.clarity-workspace .nav-item.active{box-shadow:inset 3px 0 0 var(--accent);}
.clarity-workspace .nav-label{font-size:10px;letter-spacing:.08em;}
.clarity-workspace .history-title{font-size:12px;}
.clarity-workspace .profile-copy{flex:1;min-width:0;}
.clarity-workspace .profile{gap:8px;padding:12px;}
.clarity-workspace .topbar{min-height:68px;padding:12px 22px;}
.clarity-workspace .page-title{font-size:18px;}
.clarity-workspace .context-panel{flex-basis:330px;}
.clarity-workspace .context-heading{padding:20px 17px 14px;}
.clarity-workspace .context-panel .tabs{gap:4px 12px;padding:0 17px;}
.clarity-workspace .context-panel .tabs button{font-size:12px;padding:9px 0;}
.clarity-workspace .panel-body{padding:18px 17px;}
.clarity-workspace .chat-content{padding-top:26px;}
.clarity-workspace .user-message{border-radius:16px 16px 5px 16px;border-color:var(--line);}
.clarity-workspace .answer,.clarity-workspace .card,.clarity-workspace .source-card{border-radius:16px;}
.clarity-workspace .answer{padding:19px 20px 0;}
.clarity-workspace .summary-block{border-radius:12px;}
.clarity-workspace .answer-actions{gap:7px;}
.clarity-workspace .answer-actions .btn{min-height:34px;font-size:12px;}
.clarity-workspace .source-chip{border-radius:9px;}
.clarity-workspace .composer{border-radius:18px;padding:13px 14px 11px;box-shadow:0 8px 25px rgba(0,0,0,.10);}
.clarity-workspace .composer:focus-within{border-color:var(--accent);}
.clarity-workspace .send{width:40px;height:40px;border-radius:12px;}
.clarity-workspace .welcome h1{font-size:clamp(24px,3vw,38px);letter-spacing:-.035em;}
.clarity-workspace .prompt-example{border-radius:14px;}
.clarity-workspace .card,.clarity-workspace .source-card{box-shadow:none;}
.clarity-workspace .switch.on{background:var(--brand);}
.clarity-workspace input[type=range],.clarity-workspace input[type=checkbox]{accent-color:var(--brand);}
.clarity-workspace button:focus-visible,.clarity-workspace a:focus-visible,.clarity-workspace summary:focus-visible,.clarity-workspace input:focus-visible,.clarity-workspace select:focus-visible,.clarity-workspace textarea:focus-visible{outline:2px solid var(--accent);outline-offset:3px;}
.clarity-workspace.theme-dark .main-shell{background:radial-gradient(ellipse at 90% 0%,rgba(79,70,229,.09),transparent 52%),var(--bg);}
.clarity-workspace.theme-dark .composer-wrap{background:transparent;}
.clarity-workspace.theme-dark select{color-scheme:dark;}
@media(min-width:1001px) and (max-width:1250px){.clarity-workspace .sidebar{width:222px;flex-basis:222px;}.clarity-workspace .context-panel{flex-basis:285px;}.clarity-workspace .chat-content{padding-inline:16px;}}
@media(max-width:1000px){.clarity-workspace .sidebar{width:220px;flex-basis:220px;}.clarity-workspace .context-panel{top:68px;}.clarity-workspace .topbar{padding-inline:14px;}}
@media(max-width:700px){.clarity-workspace .sidebar{width:min(280px,88vw);}.clarity-workspace .topbar{min-height:61px;padding:9px 10px;gap:6px;}.clarity-workspace .topbar .page-title{font-size:15px;}.clarity-workspace .topbar .pill{display:none;}.clarity-workspace .context-panel{top:61px;width:min(340px,100%);}.clarity-workspace .chat-content{padding:16px 10px;}.clarity-workspace .answer{padding:13px 12px 0;}.clarity-workspace .answer-actions .btn{font-size:11px;}.clarity-workspace .composer{padding:9px;}.clarity-workspace .send{width:36px;height:36px;}}
@media(prefers-reduced-motion:reduce){.clarity-workspace *,.clarity-workspace *::before,.clarity-workspace *::after{animation:none!important;transition:none!important;scroll-behavior:auto!important;}}


/* V5 — conversation-first, transparency on demand */
.clarity-workspace .natural-answer{background:transparent;border:0;box-shadow:none;padding:8px 0 0;}
.clarity-workspace .natural-body{padding:18px 0 20px;overflow-wrap:anywhere;}
.clarity-workspace .natural-body p{margin:0;line-height:inherit;}
.clarity-workspace .natural-intro{margin:0 0 20px!important;}
.clarity-workspace .natural-body h3{font-size:1.08em;font-weight:650;line-height:1.4;margin:0 0 7px;letter-spacing:-.015em;}
.clarity-workspace .natural-sections{display:grid;gap:20px;}
.clarity-workspace .natural-list{list-style:disc;padding-left:1.35em;margin:0;display:grid;gap:12px;}
.clarity-workspace .natural-example{margin-top:24px;}
.clarity-workspace .natural-takeaway{margin-top:22px!important;}
.clarity-workspace .natural-takeaway strong{color:var(--accent);}
.clarity-workspace .natural-citation{display:inline-flex;vertical-align:baseline;margin-left:5px;border:1px solid var(--line);border-radius:5px;color:var(--accent);background:var(--accent-soft);padding:0 5px;font-size:.72em;line-height:1.6;}
.clarity-workspace .natural-uncertainty{display:inline-flex;align-items:center;gap:4px;vertical-align:baseline;margin-left:7px;color:var(--amber);font-size:.72em;background:var(--amber-bg);border-radius:5px;padding:1px 6px;line-height:1.6;}
.clarity-workspace .natural-limitation{display:block;color:var(--muted);font-size:.88em;margin-top:6px;}
.clarity-workspace .natural-sources{border-top:1px solid var(--line);padding-top:15px;margin-top:24px;font-size:.86em;}
.clarity-workspace .natural-tools{padding-bottom:12px;}
.clarity-workspace .natural-tools .btn{background:transparent;border-color:var(--line);}
.clarity-workspace .natural-tools .btn:hover{background:var(--soft);}
.clarity-workspace .natural-table-wrap{overflow-x:auto;}
.clarity-workspace .natural-table{width:100%;border-collapse:collapse;font-size:.93em;}
.clarity-workspace .natural-table th,.clarity-workspace .natural-table td{border-bottom:1px solid var(--line);padding:10px;text-align:left;vertical-align:top;}
.clarity-workspace .natural-table thead{background:var(--soft);}
.clarity-workspace .natural-table tbody th{width:32%;font-weight:600;}
.clarity-workspace .natural-answer .answer-footer{font-size:13px;}
@media(max-width:700px){.clarity-workspace .natural-answer{padding-inline:2px;}.clarity-workspace .natural-sections{gap:17px;}}

`}</style>
  );
}
