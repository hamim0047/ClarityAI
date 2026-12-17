import React, { useState } from "react";

/* =====================================================
   CLARITY AI V4
   Premium Responsive Landing Page
   React + Tailwind CSS
   No additional dependencies required
===================================================== */

const navigation = [
  ["Features", "#features"],
  ["How it works", "#how-it-works"],
  ["Accessibility", "#accessibility"],
  ["Research", "#research"],
];

const primaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl px-6 py-3.5 text-sm font-semibold transition-all duration-200 motion-safe:hover:-translate-y-0.5";

const secondaryButton =
  "inline-flex items-center justify-center gap-3 rounded-xl border px-6 py-3.5 text-sm font-medium transition-colors";

/* =====================================================
   ICON SYSTEM
===================================================== */

function Icon({ name, size = 20, className = "" }) {
  const icons = {
    sparkles: (
      <>
        <path d="M12 3 14.5 9.5 21 12 14.5 14.5 12 21 9.5 14.5 3 12 9.5 9.5 12 3Z" />
        <path d="M19 2v4M17 4h4" />
      </>
    ),

    arrow: <path d="M5 12h14m-7-7 7 7-7 7" />,

    diagonal: <path d="M7 17 17 7M7 7h10v10" />,

    down: <path d="M12 5v14m-7-7 7 7 7-7" />,

    up: <path d="M12 19V5m-7 7 7-7 7 7" />,

    check: <path d="m5 12 4 4L19 6" />,

    shield: (
      <>
        <path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z" />
        <path d="m9 12 2 2 4-4" />
      </>
    ),

    book: (
      <>
        <path d="M12 7v14M3 4h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5v15h-5a4 4 0 0 0-4 2 4 4 0 0 0-4-2H3Z" />
      </>
    ),

    warning: (
      <>
        <path d="M10.3 3.9 2.5 18a2 2 0 0 0 1.7 3h15.6a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z" />
        <path d="M12 9v4m0 4h.01" />
      </>
    ),

    compare: <path d="M3 7h18m-4-4 4 4-4 4M21 17H3m4-4-4 4 4 4" />,

    sliders: (
      <>
        <path d="M4 7h16M4 17h16" />
        <circle cx="8" cy="7" r="3" fill="currentColor" />
        <circle cx="16" cy="17" r="3" fill="currentColor" />
      </>
    ),

    eye: (
      <>
        <path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z" />
        <circle cx="12" cy="12" r="3" />
      </>
    ),

    lock: (
      <>
        <rect x="4" y="10" width="16" height="12" rx="2" />
        <path d="M8 10V6a4 4 0 0 1 8 0v4m-4 5v3" />
      </>
    ),

    layers: (
      <>
        <path d="m12 2 10 5-10 5L2 7 12 2Z" />
        <path d="m2 12 10 5 10-5M2 17l10 5 10-5" />
      </>
    ),

    menu: <path d="M4 6h16M4 12h16M4 18h16" />,

    close: <path d="m6 6 12 12M18 6 6 18" />,

    message: <path d="M21 11a9 9 0 0 1-9 9H3l2-5a9 9 0 1 1 16-4Z" />,

    search: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="m16 16 5 5" />
      </>
    ),

    brain: (
      <>
        <path d="M12 5a4 4 0 0 0-7 2 4 4 0 0 0-2 7 4 4 0 0 0 4 6 4 4 0 0 0 5-3V5Z" />
        <path d="M12 5a4 4 0 0 1 7 2 4 4 0 0 1 2 7 4 4 0 0 1-4 6 4 4 0 0 1-5-3" />
        <path d="M5 9c3 0 4 2 4 4m10-4c-3 0-4 2-4 4" />
      </>
    ),

    plus: <path d="M12 5v14M5 12h14" />,

    minus: <path d="M5 12h14" />,

    link: (
      <>
        <path d="m10 13 4-4M8 16l-2 2a4 4 0 0 1-6-6l5-5a4 4 0 0 1 6 0M16 8l2-2a4 4 0 0 1 6 6l-5 5a4 4 0 0 1-6 0" />
      </>
    ),

    moon: <path d="M20.9 13.3A9 9 0 0 1 10.7 3.1 9 9 0 1 0 20.9 13.3Z" />,

    focus: (
      <>
        <path d="M8 3H3v5m13-5h5v5M3 16v5h5m13-5v5h-5" />
        <circle cx="12" cy="12" r="4" />
      </>
    ),
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`shrink-0 ${className}`}
      aria-hidden="true"
    >
      {icons[name] || icons.sparkles}
    </svg>
  );
}

/* =====================================================
   BRAND
===================================================== */

function Brand({ dark = false }) {
  return (
    <a
      href="#top"
      aria-label="ClarityAI home"
      className="inline-flex shrink-0 items-center gap-3"
    >
      <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-400 via-indigo-500 to-violet-600 text-white shadow-lg shadow-indigo-500/20">
        <Icon name="sparkles" size={24} />
      </span>

      <span
        className={`text-2xl font-bold tracking-[-0.045em] ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        Clarity
        <span className={dark ? "text-indigo-300" : "text-indigo-600"}>
          AI.
        </span>
      </span>
    </a>
  );
}

/* =====================================================
   NAVBAR
===================================================== */

function Navbar({ onLaunch }) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="clarity-navbar sticky top-0 z-50 border-b border-white/10 bg-[#10121F]/95 backdrop-blur-xl">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex h-[68px] max-w-[1600px] items-center justify-between gap-5 px-5 sm:px-8 lg:px-12 xl:px-16"
      >
        <Brand dark />

        <div className="hidden items-center gap-8 lg:flex">
          {navigation.map(([label, href]) => (
            <a
              key={label}
              href={href}
              className="text-sm font-medium text-slate-300 transition-colors hover:text-white"
            >
              {label}
            </a>
          ))}
        </div>

        <button
          onClick={onLaunch}
          className="hidden items-center gap-3 rounded-xl bg-white px-5 py-3 text-sm font-semibold text-slate-950 transition-colors hover:bg-indigo-100 lg:inline-flex"
        >
          Launch App
          <Icon name="diagonal" size={17} />
        </button>

        <button
          type="button"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="clarity-mobile-nav"
          onClick={() => setMenuOpen(!menuOpen)}
          className="rounded-xl border border-white/15 p-3 text-white lg:hidden"
        >
          <Icon name={menuOpen ? "close" : "menu"} />
        </button>
      </nav>

      {menuOpen && (
        <div
          id="clarity-mobile-nav"
          className="border-t border-white/10 bg-[#151827] p-6 lg:hidden"
        >
          <div className="flex flex-col gap-5">
            {navigation.map(([label, href]) => (
              <a
                key={label}
                href={href}
                onClick={() => setMenuOpen(false)}
                className="text-sm font-medium text-slate-200"
              >
                {label}
              </a>
            ))}

            <button
              onClick={onLaunch}
              className={`${primaryButton} bg-indigo-400 text-slate-950`}
            >
              Launch ClarityAI
              <Icon name="arrow" size={18} />
            </button>
          </div>
        </div>
      )}
    </header>
  );
}

/* =====================================================
   PREMIUM BACKGROUND
===================================================== */

function HeroBackground() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
    >
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at 85% 20%, rgba(79,70,229,.19), transparent 45%),
            radial-gradient(ellipse at 8% 95%, rgba(124,58,237,.16), transparent 40%),
            radial-gradient(ellipse at 65% 100%, rgba(37,99,235,.10), transparent 40%)
          `,
        }}
      />

      <div
        className="absolute inset-0 opacity-50"
        style={{
          backgroundImage: `
            linear-gradient(rgba(129,140,248,.075) 1px, transparent 1px),
            linear-gradient(90deg, rgba(129,140,248,.075) 1px, transparent 1px)
          `,
          backgroundSize: "48px 48px",
          maskImage:
            "radial-gradient(ellipse at center, black, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(ellipse at center, black, transparent 85%)",
        }}
      />

      <div className="absolute -right-40 -top-40 h-[550px] w-[550px] rounded-full bg-indigo-600/10 blur-[130px]" />

      <div className="absolute -bottom-48 -left-40 h-[500px] w-[500px] rounded-full bg-violet-600/10 blur-[120px]" />

      <svg
        viewBox="0 0 1440 800"
        preserveAspectRatio="xMidYMid slice"
        className="absolute inset-0 h-full w-full opacity-20"
      >
        <ellipse
          cx="1100"
          cy="360"
          rx="440"
          ry="230"
          transform="rotate(-24 1100 360)"
          fill="none"
          stroke="#818CF8"
          strokeWidth=".7"
        />

        <ellipse
          cx="1100"
          cy="360"
          rx="510"
          ry="290"
          transform="rotate(-24 1100 360)"
          fill="none"
          stroke="#818CF8"
          strokeWidth=".6"
        />

        <circle cx="790" cy="235" r="3" fill="#A5B4FC" />

        <circle cx="1300" cy="580" r="3" fill="#C4B5FD" />
      </svg>
    </div>
  );
}

/* =====================================================
   MAIN HERO
===================================================== */

function Hero({ onLaunch }) {
  return (
    <section
      id="top"
      className="clarity-hero relative isolate overflow-hidden bg-[#0B0D18] text-white"
    >
      <HeroBackground />

      <div className="clarity-hero-layout mx-auto grid max-w-[1600px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1fr_1fr] lg:px-12 xl:gap-16 xl:px-16">
        {/* LEFT CONTENT */}

        <div className="relative z-10 min-w-0">
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-400/20 bg-indigo-400/[0.07] px-4 py-2 text-xs text-indigo-200 sm:text-sm">
            <Icon name="sparkles" size={17} />

            <span>A new kind of AI experience</span>

            <Icon name="diagonal" size={13} />
          </div>

          <h1 className="clarity-hero-title mt-6 font-bold leading-[1.08] tracking-[-0.045em]">
            <span className="block">Intelligence.</span>

            <span className="mt-1 block">With clarity.</span>

            <span className="mt-1 block bg-gradient-to-r from-indigo-300 via-violet-300 to-sky-200 bg-clip-text pb-2 text-transparent">
              For every mind.
            </span>
          </h1>

          <p className="clarity-hero-description mt-5 max-w-[540px] leading-[1.75] text-slate-300">
            Understand information. Recognize uncertainty. Explore the evidence
            behind answers.
            <span className="font-medium text-white">
              {" "}
              Experience AI on your own terms.
            </span>
          </p>

          <p className="clarity-hero-subtitle mt-3 max-w-[500px] text-sm leading-relaxed text-slate-400 lg:text-base">
            A research-driven GenAI interface built for different ways of
            thinking, with transparency and cognitive accessibility at its core.
          </p>

          <div className="clarity-hero-actions mt-7 flex flex-wrap items-center gap-3">
            <button
              onClick={onLaunch}
              className={`${primaryButton} group bg-gradient-to-r from-indigo-400 to-violet-400 text-slate-950 shadow-[0_8px_35px_rgba(129,140,248,.22)] hover:from-indigo-300 hover:to-violet-300`}
            >
              Start Exploring
              <Icon
                name="diagonal"
                size={18}
                className="transition-transform motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:translate-x-0.5"
              />
            </button>

            <a
              href="#how-it-works"
              className={`${secondaryButton} border-white/15 bg-white/[0.04] text-white hover:bg-white/10`}
            >
              See how it works
              <Icon name="down" size={17} />
            </a>
          </div>

          <div className="clarity-hero-principles mt-7 flex flex-wrap gap-x-5 gap-y-3">
            {["Neuroinclusive", "Evidence-driven", "Research-based"].map(
              (item) => (
                <div
                  key={item}
                  className="flex items-center gap-2 text-xs text-slate-300 sm:text-sm"
                >
                  <Icon name="check" size={15} className="text-indigo-300" />

                  {item}
                </div>
              ),
            )}
          </div>
        </div>

        {/* RIGHT WORKSPACE */}

        <div className="clarity-workspace-wrapper relative min-w-0">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-10 rounded-full bg-indigo-600/20 blur-[85px]"
          />

          <HeroWorkspace onLaunch={onLaunch} />

          {/* Floating evidence card */}

          <div className="clarity-floating-card absolute right-0 top-0 z-20 hidden items-center gap-3 rounded-xl border border-white/15 bg-[#24283D]/95 px-4 py-3 shadow-2xl backdrop-blur-xl xl:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-emerald-400/10 text-emerald-300">
              <Icon name="shield" size={20} />
            </span>

            <div>
              <p className="text-xs font-semibold text-white">Evidence first</p>

              <p className="mt-1 text-[11px] text-slate-400">
                Traceable information
              </p>
            </div>
          </div>

          {/* Floating accessibility card */}

          <div className="clarity-floating-card absolute bottom-0 left-0 z-20 hidden items-center gap-3 rounded-xl border border-white/15 bg-[#24283D]/95 px-4 py-3 shadow-2xl backdrop-blur-xl xl:flex">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-400/15 text-lg font-semibold text-indigo-200">
              Aa
            </span>

            <div>
              <p className="text-xs font-semibold text-white">
                Designed around you
              </p>

              <p className="mt-1 text-[11px] text-slate-400">
                Cognitive accessibility
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   INTERACTIVE AI WORKSPACE
===================================================== */

function HeroWorkspace({ onLaunch }) {
  const [tab, setTab] = useState("Evidence");
  const [simple, setSimple] = useState(false);

  const tabs = [
    ["Evidence", "book"],
    ["Uncertainty", "warning"],
    ["Compare", "compare"],
  ];

  return (
    <div className="relative z-10 overflow-hidden rounded-[24px] border border-indigo-300/20 bg-[#131625] shadow-[0_25px_80px_rgba(0,0,0,.4)]">
      {/* WINDOW HEADER */}

      <div className="flex items-center justify-between gap-2 border-b border-white/10 bg-white/[0.035] px-4 py-3 sm:px-5">
        <div className="flex gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-slate-500" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-600" />
          <span className="h-2.5 w-2.5 rounded-full bg-slate-700" />
        </div>

        <div className="flex items-center gap-2 text-xs font-medium text-slate-300 sm:text-sm">
          <Icon name="sparkles" size={16} className="text-indigo-300" />

          <span>ClarityAI Playground</span>
        </div>

        <span className="rounded-md border border-indigo-400/15 bg-indigo-400/10 px-2 py-1 text-[10px] font-semibold text-indigo-300">
          DEMO
        </span>
      </div>

      <div className="clarity-workspace-body p-4 sm:p-5">
        {/* USER MESSAGE */}

        <div className="flex justify-end">
          <div className="max-w-[95%] rounded-xl rounded-tr-sm border border-indigo-400/15 bg-indigo-400/10 px-4 py-3 text-xs leading-relaxed text-indigo-100 sm:text-sm">
            How does sleep affect concentration?
          </div>
        </div>

        {/* AI IDENTITY */}

        <div className="clarity-ai-identity mt-4 flex items-center gap-3">
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-violet-600 text-white">
            <Icon name="sparkles" size={21} />
          </div>

          <div>
            <p className="text-sm font-semibold text-white">ClarityAI</p>

            <p className="mt-0.5 text-[11px] text-slate-400">
              Illustrative response
            </p>
          </div>

          <button
            type="button"
            aria-pressed={simple}
            onClick={() => setSimple(!simple)}
            className={`ml-auto shrink-0 rounded-lg border px-3 py-2 text-xs transition-colors ${
              simple
                ? "border-indigo-400 bg-indigo-400/15 text-indigo-200"
                : "border-white/15 text-slate-300 hover:border-indigo-400"
            }`}
          >
            Aa {simple ? "Simple" : "Simplify"}
          </button>
        </div>

        {/* AI RESPONSE */}

        <div className="clarity-ai-response mt-4" aria-live="polite">
          <h3 className="text-sm font-semibold text-white sm:text-base">
            {simple ? "In simple words" : "Quick summary"}
          </h3>

          <p className="mt-2 text-xs leading-[1.75] text-slate-300 sm:text-sm">
            {simple
              ? "Getting enough sleep helps your brain focus, remember things, and think clearly."
              : "Sleep supports sustained attention, working memory, and overall cognitive performance."}
          </p>

          <div className="clarity-answer-points mt-3 space-y-2">
            {(simple
              ? [
                  "Sleep helps you focus.",
                  "Poor sleep can make remembering harder.",
                ]
              : [
                  "Adequate sleep supports sustained attention.",
                  "Poor sleep may impair working memory.",
                ]
            ).map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-300 sm:text-sm"
              >
                <span
                  aria-hidden="true"
                  className="mt-[7px] h-1.5 w-1.5 shrink-0 rounded-full bg-indigo-300"
                />

                {item}
              </div>
            ))}
          </div>

          <div className="mt-3 flex items-center gap-2 text-xs text-amber-200">
            <Icon name="warning" size={15} />
            Individual effects may vary.
          </div>
        </div>

        {/* FEATURE TABS */}

        <div className="clarity-workspace-tabs mt-4 grid grid-cols-3 gap-1 rounded-xl border border-white/10 bg-white/5 p-1">
          {tabs.map(([label, icon]) => (
            <button
              type="button"
              key={label}
              aria-pressed={tab === label}
              onClick={() => setTab(label)}
              className={`flex items-center justify-center gap-1.5 rounded-lg px-1 py-2.5 text-[11px] font-medium transition-colors sm:text-xs ${
                tab === label
                  ? "bg-gradient-to-r from-indigo-500 to-violet-500 text-white shadow-sm"
                  : "text-slate-300 hover:bg-white/5 hover:text-white"
              }`}
            >
              <Icon name={icon} size={14} className="hidden sm:block" />

              {label}
            </button>
          ))}
        </div>

        {/* DYNAMIC PANEL */}

        <div
          aria-live="polite"
          className="clarity-demo-panel mt-3 min-h-[110px] rounded-xl border border-white/10 bg-white/[0.035] p-3.5"
        >
          {tab === "Evidence" && (
            <>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 sm:text-sm">
                  <Icon name="book" size={16} />
                  Supporting evidence
                </div>

                <span className="text-[10px] text-slate-400">Demo source</span>
              </div>

              <p className="mt-2 text-xs text-slate-200 sm:text-sm">
                Sleep and sustained attention
              </p>

              <p className="mt-1 text-xs leading-relaxed text-slate-400">
                Example of claim-level evidence. No live source is connected.
              </p>

              <button
                onClick={onLaunch}
                className="mt-2.5 inline-flex items-center gap-2 text-xs font-semibold text-indigo-300 hover:text-white"
              >
                Inspect evidence
                <Icon name="arrow" size={14} />
              </button>
            </>
          )}

          {tab === "Uncertainty" && (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-amber-300 sm:text-sm">
                <Icon name="warning" size={16} />
                Understanding uncertainty
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-300 sm:text-sm">
                Individual effects depend on sleep quality, health, and daily
                circumstances.
              </p>

              <p className="mt-2 text-xs text-slate-400">
                Calibrated confidence estimate unavailable.
              </p>
            </>
          )}

          {tab === "Compare" && (
            <>
              <div className="flex items-center gap-2 text-xs font-semibold text-indigo-300 sm:text-sm">
                <Icon name="compare" size={16} />
                Compare answer representations
              </div>

              <div className="mt-2.5 grid grid-cols-2 gap-2">
                <div className="rounded-lg border border-white/10 bg-[#0D101D] p-2.5">
                  <p className="text-[11px] font-semibold text-indigo-300">
                    Standard
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Sleep supports cognitive performance.
                  </p>
                </div>

                <div className="rounded-lg border border-white/10 bg-[#0D101D] p-2.5">
                  <p className="text-[11px] font-semibold text-indigo-300">
                    Simple
                  </p>

                  <p className="mt-1.5 text-xs leading-relaxed text-slate-300">
                    Sleep helps you think clearly.
                  </p>
                </div>
              </div>
            </>
          )}
        </div>

        {/* PROMPT COMPOSER */}

        <button
          type="button"
          onClick={onLaunch}
          className="clarity-demo-composer mt-3 flex w-full items-center justify-between gap-3 rounded-xl border border-indigo-400/25 bg-white/5 px-3 py-2.5 text-left transition-colors hover:border-indigo-400/70"
        >
          <span className="text-xs text-slate-400 sm:text-sm">
            Ask a follow-up question...
          </span>

          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-indigo-500 text-white">
            <Icon name="up" size={17} />
          </span>
        </button>
      </div>
    </div>
  );
}

/* =====================================================
   DESIGN PRINCIPLES
===================================================== */

function PrinciplesStrip() {
  const principles = [
    ["eye", "Transparency"],
    ["book", "Evidence-first design"],
    ["brain", "Cognitive accessibility"],
    ["shield", "Informed trust"],
    ["lock", "User autonomy"],
  ];

  return (
    <section className="border-y border-white/10 bg-[#111420] py-6">
      <div className="mx-auto flex max-w-[1600px] flex-wrap items-center justify-center gap-x-8 gap-y-5 px-6 lg:justify-between lg:px-12 xl:px-16">
        {principles.map(([icon, label]) => (
          <div
            key={label}
            className="flex items-center gap-3 text-sm font-medium text-slate-300"
          >
            <Icon name={icon} size={21} className="text-indigo-300" />

            {label}
          </div>
        ))}
      </div>
    </section>
  );
}

/* =====================================================
   REUSABLE SECTION HEADING
===================================================== */

function SectionHeading({ eyebrow, title, description, dark = false }) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      <p
        className={`text-xs font-semibold uppercase tracking-[0.18em] sm:text-sm ${
          dark ? "text-indigo-300" : "text-indigo-600"
        }`}
      >
        {eyebrow}
      </p>

      <h2
        className={`mt-4 text-4xl font-bold leading-[1.12] tracking-[-0.045em] md:text-5xl lg:text-6xl ${
          dark ? "text-white" : "text-slate-950"
        }`}
      >
        {title}
      </h2>

      <p
        className={`mt-5 text-base leading-relaxed sm:text-lg ${
          dark ? "text-slate-400" : "text-slate-600"
        }`}
      >
        {description}
      </p>
    </div>
  );
}

/* =====================================================
   REUSABLE FEATURE COMPONENTS
===================================================== */

function FeatureIcon({ name, tone = "indigo" }) {
  const colors = {
    indigo: "bg-indigo-100 text-indigo-600",
    amber: "bg-amber-100 text-amber-800",
    green: "bg-emerald-100 text-emerald-700",
    dark: "bg-indigo-400/15 text-indigo-300",
  };

  return (
    <span
      className={`inline-flex h-12 w-12 items-center justify-center rounded-2xl ${colors[tone]}`}
    >
      <Icon name={name} size={25} />
    </span>
  );
}

function FeatureLabel({ children, tone = "indigo" }) {
  const colors = {
    indigo: "text-indigo-600",
    amber: "text-amber-800",
    green: "text-emerald-700",
    dark: "text-indigo-300",
  };

  return (
    <p
      className={`mt-5 text-xs font-semibold uppercase tracking-widest ${colors[tone]}`}
    >
      {children}
    </p>
  );
}

function FeatureLink({ onClick, dark = false }) {
  return (
    <button
      onClick={onClick}
      className={`mt-6 inline-flex items-center gap-2 text-sm font-semibold transition-colors ${
        dark
          ? "text-indigo-300 hover:text-white"
          : "text-indigo-700 hover:text-indigo-950"
      }`}
    >
      Explore in workspace
      <Icon name="arrow" size={17} />
    </button>
  );
}

/* =====================================================
   BENTO FEATURE GRID
===================================================== */

function Features({ onLaunch }) {
  return (
    <section id="features" className="clarity-section bg-[#F8F9FC]">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Built differently. For different minds."
          title="Beyond the answer."
          description="Discover tools designed to make generative AI more understandable, verifiable, personalized, and accessible."
        />

        <div className="mt-14 grid gap-5 lg:grid-cols-3">
          {/* EVIDENCE */}

          <article className="clarity-feature-card overflow-hidden rounded-[28px] border border-indigo-100 bg-[#EEF0FF] p-7 md:p-9 lg:col-span-2">
            <div className="grid items-center gap-8 md:grid-cols-2">
              <div>
                <FeatureIcon name="book" />

                <FeatureLabel>Evidence & transparency</FeatureLabel>

                <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                  Know where information comes from.
                </h3>

                <p className="mt-4 leading-relaxed text-slate-600">
                  Explore citations, inspect reliable sources, and understand
                  the evidence supporting individual claims.
                </p>

                <FeatureLink onClick={onLaunch} />
              </div>

              <div className="rounded-2xl border border-indigo-100 bg-white/90 p-5 shadow-lg shadow-indigo-200/40">
                <div className="flex items-center justify-between gap-2">
                  <p className="text-sm font-semibold text-slate-800">
                    Claim-to-source mapping
                  </p>

                  <Icon name="link" size={18} className="text-indigo-500" />
                </div>

                <p className="mt-2 text-xs text-slate-500">
                  Illustrative evidence states
                </p>

                <div className="mt-5 space-y-3">
                  {[
                    ["Claim 01", "Source linked", true],
                    ["Claim 02", "Source linked", true],
                    ["Claim 03", "Needs verification", false],
                  ].map(([claim, status, supported]) => (
                    <div
                      key={claim}
                      className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-slate-200 bg-white p-3"
                    >
                      <span className="flex items-center gap-2 text-xs font-medium text-slate-700">
                        <Icon
                          name={supported ? "check" : "warning"}
                          size={15}
                          className={
                            supported ? "text-emerald-600" : "text-amber-600"
                          }
                        />

                        {claim}
                      </span>

                      <span
                        className={`text-[11px] font-medium ${
                          supported ? "text-emerald-700" : "text-amber-800"
                        }`}
                      >
                        {status}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </article>

          {/* UNCERTAINTY */}

          <article className="clarity-feature-card rounded-[28px] border border-amber-100 bg-[#FFF9ED] p-7 md:p-9">
            <FeatureIcon name="warning" tone="amber" />

            <FeatureLabel tone="amber">Uncertainty awareness</FeatureLabel>

            <h3 className="mt-3 text-3xl font-bold tracking-tight">
              Know what AI doesn't know.
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              Recognize uncertain claims, conflicting evidence, and information
              that requires further verification.
            </p>

            <div className="mt-6 rounded-xl border border-amber-200 bg-white p-4">
              <div className="flex items-center gap-2 text-sm font-semibold text-amber-800">
                <Icon name="warning" size={17} />
                Confidence unavailable
              </div>

              <p className="mt-2 text-xs leading-relaxed text-slate-600">
                More evidence is needed before a reliable confidence estimate
                can be provided.
              </p>
            </div>

            <FeatureLink onClick={onLaunch} />
          </article>

          {/* ANSWER COMPARISON */}

          <article className="clarity-feature-card rounded-[28px] border border-slate-200 bg-white p-7 md:p-9">
            <FeatureIcon name="compare" />

            <FeatureLabel>Answer comparison</FeatureLabel>

            <h3 className="mt-3 text-3xl font-bold tracking-tight">
              Explore different perspectives.
            </h3>

            <p className="mt-4 leading-relaxed text-slate-600">
              Compare responses and identify similarities, contradictions, and
              missing information.
            </p>

            <div className="mt-6 grid grid-cols-2 gap-3">
              {[
                ["Answer A", "bg-indigo-200"],
                ["Answer B", "bg-amber-200"],
              ].map(([label, color]) => (
                <div
                  key={label}
                  className="rounded-xl border border-slate-200 bg-slate-50 p-3"
                >
                  <span className="text-xs font-semibold text-indigo-600">
                    {label}
                  </span>

                  <div aria-hidden="true" className="mt-3 space-y-2">
                    <div className="h-2 w-full rounded bg-slate-200" />
                    <div className="h-2 w-4/5 rounded bg-slate-200" />
                    <div className={`h-2 w-3/5 rounded ${color}`} />
                  </div>
                </div>
              ))}
            </div>

            <p className="mt-3 text-xs text-slate-500">
              Agreement alone does not establish accuracy.
            </p>

            <FeatureLink onClick={onLaunch} />
          </article>

          {/* COGNITIVE ACCESSIBILITY */}

          <article className="clarity-feature-card relative overflow-hidden rounded-[28px] border border-indigo-900 bg-[#171A31] p-7 text-white md:p-9 lg:col-span-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-32 -top-32 h-[400px] w-[400px] rounded-full bg-indigo-500/20 blur-[100px]"
            />

            <div className="relative grid items-center gap-8 md:grid-cols-2">
              <div>
                <FeatureIcon name="brain" tone="dark" />

                <FeatureLabel tone="dark">Cognitive accessibility</FeatureLabel>

                <h3 className="mt-3 text-3xl font-bold tracking-tight md:text-4xl">
                  An AI that adapts to you.
                </h3>

                <p className="mt-4 leading-relaxed text-slate-300">
                  Simplify language, reduce visual clutter, highlight key
                  information, and choose how you receive answers.
                </p>

                <a
                  href="#accessibility"
                  className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white"
                >
                  Try accessibility playground
                  <Icon name="arrow" size={17} />
                </a>
              </div>

              <div className="rounded-2xl border border-white/10 bg-white/5 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-semibold text-white">
                    Your reading preferences
                  </p>

                  <Icon name="sliders" className="text-indigo-300" />
                </div>

                <div className="mt-6 space-y-5">
                  {[
                    "Simple language",
                    "Highlight key information",
                    "Distraction-free focus",
                  ].map((item) => (
                    <div
                      key={item}
                      className="flex items-center justify-between gap-4"
                    >
                      <span className="text-sm text-slate-300">{item}</span>

                      <span
                        aria-hidden="true"
                        className="flex h-5 w-9 shrink-0 justify-end rounded-full bg-indigo-400 p-1"
                      >
                        <span className="h-3 w-3 rounded-full bg-white" />
                      </span>
                    </div>
                  ))}
                </div>

                <p className="mt-5 text-xs text-slate-400">
                  Example preference configuration
                </p>
              </div>
            </div>
          </article>

          {/* INFORMATION PROVENANCE */}

          <article className="clarity-feature-card rounded-[28px] border border-slate-200 bg-white p-7 md:p-9">
            <FeatureIcon name="layers" />

            <FeatureLabel>Information provenance</FeatureLabel>

            <h3 className="mt-3 text-2xl font-bold">Follow the information.</h3>

            <p className="mt-3 leading-relaxed text-slate-600">
              Trace information from original sources to supporting evidence and
              generated conclusions.
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-2 text-xs font-medium text-slate-600">
              {["Sources", "Evidence", "Claims"].map((item, index) => (
                <React.Fragment key={item}>
                  {index > 0 && (
                    <Icon name="arrow" size={14} className="text-indigo-400" />
                  )}

                  <span className="rounded-lg border border-indigo-100 bg-indigo-50 px-3 py-2">
                    {item}
                  </span>
                </React.Fragment>
              ))}
            </div>

            <FeatureLink onClick={onLaunch} />
          </article>

          {/* PERSONALIZATION */}

          <article className="clarity-feature-card rounded-[28px] border border-slate-200 bg-white p-7 md:p-9">
            <FeatureIcon name="sliders" />

            <FeatureLabel>Personalization</FeatureLabel>

            <h3 className="mt-3 text-2xl font-bold">
              Your AI. Your preferences.
            </h3>

            <p className="mt-3 leading-relaxed text-slate-600">
              Choose your response length, preferred sources, formatting, and
              communication style.
            </p>

            <div className="mt-6 flex flex-wrap gap-2">
              {["Short answers", "Simple language", "Bullet points"].map(
                (item) => (
                  <span
                    key={item}
                    className="rounded-lg bg-slate-100 px-3 py-2 text-xs text-slate-600"
                  >
                    {item}
                  </span>
                ),
              )}
            </div>

            <FeatureLink onClick={onLaunch} />
          </article>

          {/* PRIVACY */}

          <article className="clarity-feature-card rounded-[28px] border border-emerald-100 bg-[#F0F8F5] p-7 md:p-9">
            <FeatureIcon name="lock" tone="green" />

            <FeatureLabel tone="green">Privacy by design</FeatureLabel>

            <h3 className="mt-3 text-2xl font-bold">
              Your information. Your control.
            </h3>

            <p className="mt-3 leading-relaxed text-slate-600">
              Control memory and personalization without being required to
              disclose a diagnosis or sensitive information.
            </p>

            <div className="mt-6 flex items-center gap-2 text-sm font-medium text-emerald-800">
              <Icon name="shield" size={18} />
              Consent-based design
            </div>

            <FeatureLink onClick={onLaunch} />
          </article>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   HOW IT WORKS
===================================================== */

function HowItWorks() {
  const steps = [
    {
      number: "01",
      icon: "message",
      title: "Start with a question",
      description:
        "Ask a question using your preferred language, response length, and information format.",
    },
    {
      number: "02",
      icon: "search",
      title: "Explore the information",
      description:
        "Inspect evidence, uncertainty indicators, citations, and alternative answers.",
    },
    {
      number: "03",
      icon: "brain",
      title: "Understand and decide",
      description:
        "Evaluate information independently and make decisions based on your own understanding.",
    },
  ];

  return (
    <section
      id="how-it-works"
      className="clarity-section border-y border-slate-200 bg-white"
    >
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="A better way to interact"
          title="From curiosity to clarity."
          description="Three simple steps toward a more informed and accessible AI experience."
        />

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {steps.map((step) => (
            <article
              key={step.number}
              className="clarity-feature-card rounded-[24px] border border-slate-200 bg-white p-8"
            >
              <div className="flex items-center justify-between">
                <span className="flex h-16 w-16 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600">
                  <Icon name={step.icon} size={30} />
                </span>

                <span className="text-5xl font-bold tracking-tight text-indigo-200">
                  {step.number}
                </span>
              </div>

              <h3 className="mt-7 text-2xl font-bold tracking-tight">
                {step.title}
              </h3>

              <p className="mt-4 leading-relaxed text-slate-600">
                {step.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   ACCESSIBILITY TOGGLE
===================================================== */

function Toggle({ label, description, checked, onChange }) {
  return (
    <div className="flex items-center justify-between gap-4">
      <div>
        <p className="text-sm font-semibold text-slate-800">{label}</p>

        <p className="mt-1 text-xs leading-relaxed text-slate-500">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={label}
        aria-checked={checked}
        onClick={() => onChange(!checked)}
        className={`relative h-6 w-11 shrink-0 rounded-full transition-colors ${
          checked ? "bg-indigo-600" : "bg-slate-300"
        }`}
      >
        <span
          className={`absolute left-1 top-1 h-4 w-4 rounded-full bg-white shadow-sm transition-transform ${
            checked ? "translate-x-5" : "translate-x-0"
          }`}
        />
      </button>
    </div>
  );
}

/* =====================================================
   ACCESSIBILITY PLAYGROUND
===================================================== */

function AccessibilityPlayground() {
  const [simple, setSimple] = useState(true);
  const [highlight, setHighlight] = useState(true);
  const [focus, setFocus] = useState(false);
  const [short, setShort] = useState(false);
  const [dark, setDark] = useState(false);
  const [fontSize, setFontSize] = useState(16);

  function resetPreferences() {
    setSimple(true);
    setHighlight(true);
    setFocus(false);
    setShort(false);
    setDark(false);
    setFontSize(16);
  }

  return (
    <div className="overflow-hidden rounded-[28px] border border-indigo-100 bg-white shadow-[0_20px_70px_rgba(79,70,229,.12)]">
      <div className="border-b border-slate-200 px-6 py-6 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
            <Icon name="sliders" size={24} />
          </span>

          <div>
            <h3 className="text-xl font-bold tracking-tight">
              Accessibility playground
            </h3>

            <p className="mt-1 text-xs text-slate-500">
              Try it yourself. Changes appear instantly.
            </p>
          </div>
        </div>
      </div>

      <div className="px-6 py-7 sm:px-8">
        <div className="space-y-5">
          <Toggle
            label="Simple language"
            description="Use easier words and sentences."
            checked={simple}
            onChange={setSimple}
          />

          <Toggle
            label="Highlight important information"
            description="Emphasize the important parts of an answer."
            checked={highlight}
            onChange={setHighlight}
          />

          <Toggle
            label="Focus mode"
            description="Hide secondary preview elements."
            checked={focus}
            onChange={setFocus}
          />

          <Toggle
            label="Short responses"
            description="Show only essential information."
            checked={short}
            onChange={setShort}
          />

          <Toggle
            label="Dark reading mode"
            description="Switch to a darker reading surface."
            checked={dark}
            onChange={setDark}
          />
        </div>

        {/* FONT SIZE */}

        <div className="mt-7 border-t border-slate-200 pt-6">
          <div className="flex items-center justify-between gap-4">
            <label
              htmlFor="clarity-font-size"
              className="text-sm font-semibold text-slate-700"
            >
              Reading text size
            </label>

            <span className="rounded-lg bg-indigo-50 px-3 py-1 text-sm font-semibold text-indigo-600">
              {fontSize}px
            </span>
          </div>

          <input
            id="clarity-font-size"
            type="range"
            min="14"
            max="24"
            step="1"
            value={fontSize}
            onChange={(event) => setFontSize(Number(event.target.value))}
            className="mt-5 w-full cursor-pointer accent-indigo-600"
          />

          <div className="mt-2 flex justify-between text-xs text-slate-500">
            <span>Smaller</span>
            <span>Larger</span>
          </div>
        </div>

        {/* LIVE PREVIEW */}

        <div
          className={`mt-7 rounded-2xl border p-5 transition-colors ${
            dark
              ? "border-slate-700 bg-[#15182B] text-slate-200"
              : focus
                ? "border-slate-200 bg-white text-slate-700"
                : "border-indigo-100 bg-indigo-50 text-slate-700"
          }`}
        >
          {!focus && (
            <div className="mb-4 flex items-center justify-between gap-3">
              <span
                className={`text-xs font-semibold uppercase tracking-widest ${
                  dark ? "text-indigo-300" : "text-indigo-600"
                }`}
              >
                Live reading preview
              </span>

              <Icon
                name="eye"
                size={17}
                className={dark ? "text-indigo-300" : "text-indigo-500"}
              />
            </div>
          )}

          <p
            aria-live="polite"
            style={{
              fontSize: `${fontSize}px`,
              lineHeight: 1.8,
            }}
          >
            {simple
              ? "AI can help you understand "
              : "Generative AI can facilitate "}

            <span
              className={
                highlight
                  ? dark
                    ? "rounded bg-indigo-500/30 px-1 font-semibold text-indigo-100"
                    : "rounded bg-indigo-200 px-1 font-semibold text-indigo-950"
                  : ""
              }
            >
              {simple ? "complex information." : "information comprehension."}
            </span>

            {!short &&
              (simple
                ? " However, AI can make mistakes. Checking important information helps you make better decisions."
                : " Nevertheless, independent verification remains important when evaluating the credibility of AI-generated content.")}
          </p>

          {!focus && (
            <p
              className={`mt-4 text-xs ${
                dark ? "text-slate-400" : "text-slate-500"
              }`}
            >
              Illustrative AI-generated response
            </p>
          )}
        </div>

        <button
          onClick={resetPreferences}
          className="mt-5 w-full rounded-xl border border-slate-200 px-4 py-3 text-sm font-medium text-slate-600 transition-colors hover:bg-slate-50"
        >
          Reset preview preferences
        </button>
      </div>
    </div>
  );
}

/* =====================================================
   ACCESSIBILITY SECTION
===================================================== */

function AccessibilitySection({ onLaunch }) {
  return (
    <section
      id="accessibility"
      className="clarity-section relative overflow-hidden bg-[#EEF0FF]"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-0 top-0 h-[500px] w-[500px] rounded-full bg-indigo-200/50 blur-[120px]"
      />

      <div className="relative mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-2 xl:gap-20">
        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-white/60 px-4 py-2 text-xs font-semibold text-indigo-700">
            <Icon name="brain" size={17} />
            DESIGNED FOR DIFFERENT MINDS
          </div>

          <h2 className="mt-6 text-4xl font-bold leading-[1.1] tracking-[-0.05em] md:text-5xl xl:text-6xl">
            Your mind.
            <br />
            Your preferences.
            <br />
            <span className="text-indigo-600">Your experience.</span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            Everyone processes information differently. ClarityAI explores how
            AI can adapt to individual needs rather than expecting everyone to
            interact in the same way.
          </p>

          <div className="mt-8 space-y-4">
            {[
              "Reduce unnecessary cognitive complexity",
              "Control response length and reading preferences",
              "Understand information at your own pace",
              "Access personalization without disclosing a diagnosis",
            ].map((item) => (
              <div key={item} className="flex items-start gap-3">
                <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-indigo-100 text-indigo-600">
                  <Icon name="check" size={15} />
                </span>

                <span className="leading-relaxed text-slate-700">{item}</span>
              </div>
            ))}
          </div>

          <button
            onClick={onLaunch}
            className={`${primaryButton} mt-9 bg-indigo-600 text-white shadow-lg shadow-indigo-200 hover:bg-indigo-700`}
          >
            Personalize Your AI
            <Icon name="arrow" size={18} />
          </button>
        </div>

        <AccessibilityPlayground />
      </div>
    </section>
  );
}

/* =====================================================
   RESEARCH SECTION
===================================================== */

function ResearchSection() {
  const themes = [
    ["01", "Reliable sources and evidence"],
    ["02", "Individual personalization"],
    ["03", "Uncertainty and confidence"],
    ["04", "Information provenance"],
    ["05", "Cognitive accessibility"],
  ];

  return (
    <section id="research" className="clarity-section bg-[#F8F9FC]">
      <div className="mx-auto grid max-w-[1400px] items-center gap-12 px-5 sm:px-8 lg:grid-cols-2 lg:gap-20">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-indigo-600">
            Human-centred research
          </p>

          <h2 className="mt-5 text-4xl font-bold leading-[1.12] tracking-[-0.05em] md:text-5xl xl:text-6xl">
            Research into action.
            <span className="block text-indigo-600">
              Real needs into design.
            </span>
          </h2>

          <p className="mt-6 text-lg leading-relaxed text-slate-600">
            ClarityAI translates qualitative participant findings into practical
            interface features addressing uncertainty, information verification,
            personalization, and cognitive accessibility in GenAI interactions.
          </p>

          <p className="mt-5 leading-relaxed text-slate-600">
            Our objective is not to make people trust AI more. It is to help
            people understand when information deserves trust and when
            additional verification is needed.
          </p>

          <div className="mt-8 grid grid-cols-2 gap-4">
            {[
              ["30", "Derived feature requirements"],
              ["05", "Participant-derived themes"],
            ].map(([number, label]) => (
              <div
                key={label}
                className="rounded-2xl border border-slate-200 bg-white p-6"
              >
                <p className="text-5xl font-bold tracking-tight text-indigo-600">
                  {number}
                </p>

                <p className="mt-3 text-sm text-slate-600">{label}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-[28px] border border-slate-200 bg-white p-6 shadow-sm md:p-8">
          <div className="flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
              <Icon name="book" size={24} />
            </span>

            <div>
              <h3 className="text-xl font-bold">Design foundations</h3>

              <p className="mt-1 text-xs text-slate-500">
                From qualitative findings to system features
              </p>
            </div>
          </div>

          <div className="mt-6 divide-y divide-slate-100">
            {themes.map(([number, title]) => (
              <div key={number} className="flex items-center gap-4 py-5">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-sm font-semibold text-indigo-600">
                  {number}
                </span>

                <span className="flex-1 text-sm font-medium text-slate-700 sm:text-base">
                  {title}
                </span>

                <Icon name="check" size={17} className="text-indigo-500" />
              </div>
            ))}
          </div>

          <div className="mt-4 rounded-xl border border-indigo-100 bg-indigo-50 p-4">
            <p className="text-sm leading-relaxed text-indigo-900">
              A research prototype exploring accessible uncertainty
              communication and appropriately calibrated trust in generative AI.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   PRIVACY SECTION
===================================================== */

function PrivacySection() {
  const items = [
    [
      "lock",
      "Consent first",
      "Choose whether your preferences and conversation context are retained.",
    ],
    [
      "shield",
      "No diagnosis required",
      "Accessibility features should be available to everyone.",
    ],
    [
      "eye",
      "Transparent limitations",
      "Understand what the system can and cannot do.",
    ],
  ];

  return (
    <section
      id="privacy"
      className="border-y border-slate-200 bg-white py-16 lg:py-20"
    >
      <div className="mx-auto grid max-w-[1400px] items-center gap-8 px-5 sm:px-8 lg:grid-cols-3">
        <div>
          <p className="text-xs font-semibold uppercase tracking-widest text-indigo-600">
            Responsible design
          </p>

          <h2 className="mt-4 text-3xl font-bold tracking-tight">
            Privacy is not an optional feature.
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-3 lg:col-span-2">
          {items.map(([icon, title, description]) => (
            <div
              key={title}
              className="clarity-feature-card rounded-2xl border border-slate-200 p-5"
            >
              <Icon name={icon} size={25} className="text-indigo-600" />

              <h3 className="mt-4 font-semibold">{title}</h3>

              <p className="mt-2 text-sm leading-relaxed text-slate-500">
                {description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   FAQ SECTION
===================================================== */

function FAQSection() {
  const [openIndex, setOpenIndex] = useState(null);

  const questions = [
    {
      question: "What is ClarityAI?",
      answer:
        "ClarityAI is a research-driven generative AI interface prototype that explores uncertainty communication, evidence transparency, personalization, and cognitive accessibility.",
    },
    {
      question: "Who is ClarityAI designed for?",
      answer:
        "ClarityAI is designed for users with diverse cognitive and communication preferences, including neurodivergent adults and people who prefer more structured or accessible information.",
    },
    {
      question: "How is ClarityAI different from other AI chatbots?",
      answer:
        "ClarityAI emphasizes the information behind an answer, including supporting evidence, uncertainty, alternative representations, and customizable reading preferences.",
    },
    {
      question: "Does ClarityAI guarantee accurate answers?",
      answer:
        "No. AI-generated information can contain errors. ClarityAI is designed to help users recognize uncertainty and inspect supporting evidence rather than guarantee correctness.",
    },
    {
      question: "Do I need to disclose a medical diagnosis?",
      answer:
        "No. Accessibility and personalization features are designed to be available without requiring disclosure of a diagnosis or sensitive personal information.",
    },
    {
      question: "Is this a fully operational AI system?",
      answer:
        "The current version is an interactive frontend research prototype using illustrative responses and demonstration data. Live AI generation, source retrieval, and calibrated confidence estimation require backend integration.",
    },
  ];

  return (
    <section id="faq" className="clarity-section bg-[#F8F9FC]">
      <div className="mx-auto max-w-4xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Frequently asked questions"
          title="A little more clarity."
          description="Everything you need to know about the ClarityAI research prototype."
        />

        <div className="mt-12 space-y-3">
          {questions.map((item, index) => {
            const open = openIndex === index;

            return (
              <div
                key={item.question}
                className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                  open ? "border-indigo-300" : "border-slate-200"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={open}
                    aria-controls={`clarity-faq-${index}`}
                    onClick={() => setOpenIndex(open ? null : index)}
                    className="flex w-full items-center justify-between gap-5 p-5 text-left font-semibold text-slate-800 sm:p-6"
                  >
                    {item.question}

                    <span
                      className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-lg ${
                        open
                          ? "bg-indigo-600 text-white"
                          : "bg-indigo-50 text-indigo-600"
                      }`}
                    >
                      <Icon name={open ? "minus" : "plus"} size={18} />
                    </span>
                  </button>
                </h3>

                <div
                  id={`clarity-faq-${index}`}
                  hidden={!open}
                  className="px-5 pb-6 text-sm leading-relaxed text-slate-600 sm:px-6 sm:text-base"
                >
                  {item.answer}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

/* =====================================================
   FINAL CALL TO ACTION
===================================================== */

function CallToAction({ onLaunch }) {
  return (
    <section className="bg-[#F8F9FC] px-5 pb-20 sm:px-8 lg:pb-24">
      <div className="relative isolate mx-auto max-w-[1400px] overflow-hidden rounded-[32px] bg-[#101326] px-6 py-16 text-center text-white md:p-20">
        <HeroBackground />

        <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-indigo-200">
          <Icon name="sparkles" size={35} />
        </span>

        <p className="mt-7 text-xs font-semibold uppercase tracking-[0.2em] text-indigo-300">
          A more understandable AI experience
        </p>

        <h2 className="mt-5 text-4xl font-bold leading-[1.1] tracking-[-0.05em] md:text-6xl xl:text-7xl">
          Your mind. Your AI.
          <span className="block bg-gradient-to-r from-indigo-300 via-violet-200 to-sky-200 bg-clip-text pb-2 text-transparent">
            Your clarity.
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-slate-300">
          Explore an AI interface that puts understanding, transparency, and
          your individual needs at the centre of every interaction.
        </p>

        <button
          onClick={onLaunch}
          className={`${primaryButton} mt-9 bg-white text-indigo-950 shadow-xl hover:bg-indigo-100`}
        >
          Experience ClarityAI
          <Icon name="diagonal" size={20} />
        </button>

        <p className="mt-5 text-xs text-slate-400">
          Interactive research prototype · No API key required for demo
        </p>
      </div>
    </section>
  );
}

/* =====================================================
   FOOTER
===================================================== */

function Footer({ onLaunch }) {
  return (
    <footer className="border-t border-white/10 bg-[#0B0D18] text-white">
      <div className="mx-auto grid max-w-[1400px] gap-10 px-6 py-14 sm:px-8 md:grid-cols-2 lg:grid-cols-4">
        <div>
          <Brand dark />

          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-400">
            Making generative AI more transparent, accessible, understandable,
            and human-centred.
          </p>
        </div>

        <div>
          <h3 className="font-semibold">Explore</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <a href="#features" className="hover:text-white">
              Features
            </a>

            <a href="#how-it-works" className="hover:text-white">
              How it works
            </a>

            <a href="#accessibility" className="hover:text-white">
              Accessibility
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Our approach</h3>

          <div className="mt-5 flex flex-col gap-3 text-sm text-slate-400">
            <a href="#research" className="hover:text-white">
              Research
            </a>

            <a href="#privacy" className="hover:text-white">
              Privacy & ethics
            </a>

            <a href="#faq" className="hover:text-white">
              Frequently asked questions
            </a>
          </div>
        </div>

        <div>
          <h3 className="font-semibold">Get started</h3>

          <p className="mt-5 text-sm leading-relaxed text-slate-400">
            Discover a different way to interact with generative AI.
          </p>

          <button
            onClick={onLaunch}
            className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-indigo-300 hover:text-white"
          >
            Launch workspace
            <Icon name="diagonal" size={17} />
          </button>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="mx-auto flex max-w-[1400px] flex-col items-center justify-between gap-4 px-6 py-6 text-xs text-slate-400 sm:flex-row sm:px-8">
          <p>
            © {new Date().getFullYear()} ClarityAI. Human-centred AI research.
          </p>

          <p>Designed for understanding, not blind trust.</p>

          <a href="#top" className="flex items-center gap-2 hover:text-white">
            Back to top
            <Icon name="up" size={15} />
          </a>
        </div>
      </div>
    </footer>
  );
}

/* =====================================================
   RESPONSIVE LANDING PAGE CSS
   Scoped to the landing page.
===================================================== */

function LandingStyles() {
  return (
    <style>{`

      .clarity-landing {
        width: 100%;
        min-height: 100vh;
        overflow-x: clip;
        -webkit-font-smoothing: antialiased;
        font-family: Inter, ui-sans-serif, system-ui,
          -apple-system, BlinkMacSystemFont, "Segoe UI", sans-serif;
      }

      .clarity-landing *,
      .clarity-landing *::before,
      .clarity-landing *::after {
        box-sizing: border-box;
      }

      .clarity-landing button {
        cursor: pointer;
      }

      .clarity-landing button:focus-visible,
      .clarity-landing a:focus-visible,
      .clarity-landing input:focus-visible {
        outline: 2px solid #818cf8;
        outline-offset: 4px;
      }

      .clarity-landing section[id] {
        scroll-margin-top: 68px;
      }

      .clarity-hero-layout {
        padding-top: 48px;
        padding-bottom: 48px;
      }

      .clarity-hero-title {
        font-size: clamp(2.8rem, 4.35vw, 5.1rem);
      }

      .clarity-hero-description {
        font-size: clamp(1rem, 1.15vw, 1.2rem);
      }

      .clarity-workspace-wrapper {
        padding-block: 30px;
      }

      .clarity-section {
        padding-top: 96px;
        padding-bottom: 96px;
      }

      .clarity-feature-card {
        transition:
          transform 220ms ease,
          box-shadow 220ms ease,
          border-color 220ms ease;
      }

      @media (hover: hover) and (prefers-reduced-motion: no-preference) {

        .clarity-feature-card:hover {
          transform: translateY(-4px);
          box-shadow: 0 16px 40px rgba(15,23,42,.06);
        }

      }


      /* ========================================
         DESKTOP FULL VIEWPORT HERO
      ======================================== */

      @media (min-width: 1024px) {

        .clarity-hero-layout {
          min-height: calc(100vh - 68px);
          min-height: calc(100svh - 68px);
          padding-top: 24px;
          padding-bottom: 24px;
        }

        .clarity-workspace-wrapper {
          padding-top: 30px;
          padding-bottom: 30px;
        }

      }


      /* ========================================
         COMPACT LAPTOP DISPLAY
      ======================================== */

      @media (min-width: 1024px) and (max-height: 850px) {

        .clarity-hero-layout {
          padding-top: 16px;
          padding-bottom: 16px;
        }

        .clarity-hero-title {
          font-size: clamp(2.7rem, 4vw, 4.65rem);
          margin-top: 20px;
        }

        .clarity-hero-description {
          font-size: 1rem;
          margin-top: 16px;
        }

        .clarity-hero-subtitle {
          font-size: .875rem;
        }

        .clarity-hero-actions,
        .clarity-hero-principles {
          margin-top: 22px;
        }

        .clarity-workspace-body {
          padding: 16px;
        }

        .clarity-workspace-wrapper {
          padding-block: 26px;
        }

        .clarity-demo-panel {
          padding: 12px;
          min-height: 105px;
        }

      }


      /* ========================================
         SMALL LAPTOP DISPLAY
      ======================================== */

      @media (min-width: 1024px) and (max-height: 720px) {

        .clarity-hero-layout {
          padding-top: 12px;
          padding-bottom: 12px;
          column-gap: 32px;
        }

        .clarity-hero-title {
          font-size: clamp(2.5rem, 3.8vw, 4.1rem);
          margin-top: 16px;
        }

        .clarity-hero-description {
          margin-top: 12px;
          line-height: 1.6;
        }

        .clarity-hero-actions,
        .clarity-hero-principles {
          margin-top: 16px;
        }

        .clarity-workspace-wrapper {
          padding-block: 0;
        }

        .clarity-floating-card {
          display: none !important;
        }

        .clarity-workspace-body {
          padding: 14px;
        }

        .clarity-ai-identity,
        .clarity-ai-response,
        .clarity-workspace-tabs,
        .clarity-demo-composer {
          margin-top: 10px;
        }

        .clarity-answer-points {
          margin-top: 8px;
        }

        .clarity-demo-panel {
          margin-top: 8px;
          padding: 10px;
          min-height: 96px;
        }

      }


      /* ========================================
         TABLET
      ======================================== */

      @media (min-width: 768px) and (max-width: 1023px) {

        .clarity-hero-layout {
          max-width: 850px;
          padding-top: 60px;
          padding-bottom: 40px;
        }

        .clarity-hero-title {
          font-size: clamp(3.5rem, 7vw, 5rem);
        }

        .clarity-workspace-wrapper {
          padding-block: 0;
        }

        .clarity-section {
          padding-top: 72px;
          padding-bottom: 72px;
        }

      }


      /* ========================================
         MOBILE
      ======================================== */

      @media (max-width: 767px) {

        .clarity-hero-layout {
          min-height: auto;
          padding-top: 40px;
          padding-bottom: 32px;
          gap: 32px;
        }

        .clarity-hero-title {
          font-size: clamp(2.5rem, 8.5vw, 4rem);
          letter-spacing: -.04em;
          line-height: 1.1;
        }

        .clarity-hero-description {
          font-size: 1rem;
        }

        .clarity-hero-actions {
          gap: 12px;
        }

        .clarity-hero-actions > * {
          flex-grow: 1;
        }

        .clarity-workspace-wrapper {
          padding-block: 0;
        }

        .clarity-section {
          padding-top: 64px;
          padding-bottom: 64px;
        }

      }


      /* ========================================
         REDUCED MOTION
      ======================================== */

      @media (prefers-reduced-motion: reduce) {

        .clarity-landing *,
        .clarity-landing *::before,
        .clarity-landing *::after {
          animation: none !important;
          transition: none !important;
          scroll-behavior: auto !important;
        }

      }

    `}</style>
  );
}

/* =====================================================
   MAIN LANDING PAGE
===================================================== */

export default function LandingPage({ onLaunch }) {
  return (
    <div className="clarity-landing min-h-screen w-full bg-[#F8F9FC] text-slate-950 antialiased selection:bg-indigo-200 selection:text-indigo-950">
      <LandingStyles />

      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-3 focus:top-3 focus:z-[100] focus:rounded-lg focus:bg-white focus:p-4 focus:text-slate-900"
      >
        Skip to main content
      </a>

      <Navbar onLaunch={onLaunch} />

      <main id="main-content">
        <Hero onLaunch={onLaunch} />

        <PrinciplesStrip />

        <Features onLaunch={onLaunch} />

        <HowItWorks />

        <AccessibilitySection onLaunch={onLaunch} />

        <ResearchSection />

        <PrivacySection />

        <FAQSection />

        <CallToAction onLaunch={onLaunch} />
      </main>

      <Footer onLaunch={onLaunch} />
    </div>
  );
}
