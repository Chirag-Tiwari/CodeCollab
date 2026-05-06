import { useNavigate, Link } from "react-router-dom";
import { ROUTES } from "../utils/constants";
import { LANGUAGES } from "../utils/languageConfig";

const CODE_SNIPPET = [
  {
    n: 1,
    tokens: [
      { t: "def ", c: "#f97316" },
      { t: "fibonacci", c: "#60a5fa" },
      { t: "(n: int) -> int:", c: "#d4d4d8" },
    ],
  },
  {
    n: 2,
    tokens: [
      { t: "    if ", c: "#f97316" },
      { t: "n <= 1:", c: "#d4d4d8" },
    ],
  },
  {
    n: 3,
    tokens: [
      { t: "        return ", c: "#f97316" },
      { t: "n", c: "#60a5fa" },
    ],
  },
  {
    n: 4,
    tokens: [
      { t: "    return ", c: "#f97316" },
      { t: "(", c: "#d4d4d8" },
    ],
  },
  {
    n: 5,
    tokens: [
      { t: "        fibonacci", c: "#60a5fa" },
      { t: "(n - 1) +", c: "#d4d4d8" },
    ],
  },
  {
    n: 6,
    tokens: [
      { t: "        fibonacci", c: "#60a5fa" },
      { t: "(n - 2)", c: "#d4d4d8" },
    ],
  },
  { n: 7, tokens: [{ t: "    )", c: "#d4d4d8" }] },
  { n: 8, tokens: [] },
  {
    n: 9,
    tokens: [
      { t: "print", c: "#60a5fa" },
      { t: "(fibonacci(10))", c: "#d4d4d8" },
    ],
  },
  { n: 10, tokens: [{ t: "# → 55", c: "#6b7280" }] },
];

const FEATS = [
  {
    title: "Monaco editor",
    desc: "The exact editor powering VS Code. IntelliSense, bracket matching, 20+ themes.",
    tag: "Editor",
  },
  {
    title: "Instant execution",
    desc: "Run Python, JS, C++, Rust and 5 more with zero setup via the Piston sandbox.",
    tag: "Runtime",
  },
  {
    title: "Live collaboration",
    desc: "Share a link. See cursors. Code changes sync in real time via WebSockets.",
    tag: "Realtime",
  },
  {
    title: "Persistent snippets",
    desc: "Save any program to your account. Open it again from anywhere, any browser.",
    tag: "Cloud",
  },
];

const STATS = [
  { v: "8", l: "languages" },
  { v: "< 1s", l: "run time" },
  { v: "∞", l: "sessions" },
  { v: "0", l: "installs" },
];

const Home = () => {
  const nav = useNavigate();

  return (
    <div
      style={{
        background: "var(--paper)",
        fontFamily: "var(--sans)",
        overflowX: "hidden",
      }}
    >
      {/* ── Navbar spacer ── */}
      <div style={{ height: "var(--nav-h)" }} />

      {/* ══════════════════════════════════════
          HERO
      ══════════════════════════════════════ */}
      <section
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "72px 24px 80px",
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "60px",
          alignItems: "center",
        }}
        className="hero-grid"
      >
        {/* Left */}
        <div className="anim-fade-up" style={{ animationDelay: "0ms" }}>
          {/* Eyebrow */}
          <div
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              padding: "4px 10px",
              borderRadius: "99px",
              border: "1px solid var(--subtle)",
              marginBottom: "28px",
            }}
          >
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--ok)",
                animation: "pulse-dot 2s ease-in-out infinite",
              }}
            />
            <span
              style={{
                fontSize: "11px",
                color: "var(--mid)",
                fontFamily: "var(--mono)",
                letterSpacing: "0.04em",
              }}
            >
              no setup · just code
            </span>
          </div>

          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(38px, 5vw, 60px)",
              lineHeight: 1.08,
              color: "var(--ink)",
              letterSpacing: "-0.04em",
              marginBottom: "20px",
            }}
          >
            Write code.
            <br />
            <em style={{ fontStyle: "italic", color: "var(--fire)" }}>
              Build together.
            </em>
          </h1>

          <p
            style={{
              fontSize: "16px",
              color: "var(--mid)",
              lineHeight: 1.7,
              marginBottom: "36px",
              maxWidth: "420px",
            }}
          >
            A browser-based IDE with real-time collaboration, instant execution
            in 8 languages, and zero configuration.
          </p>

          {/* CTAs */}
          <div style={{ display: "flex", gap: "10px", flexWrap: "wrap" }}>
            <button
              onClick={() => nav(ROUTES.REGISTER)}
              style={{
                display: "flex",
                alignItems: "center",
                gap: "7px",
                padding: "0 22px",
                height: "46px",
                background: "var(--fire)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--r-sm)",
                fontSize: "15px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all var(--t-fast)",
                fontFamily: "var(--sans)",
                letterSpacing: "-0.01em",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.filter =
                  "brightness(1.08)";
                (e.currentTarget as HTMLElement).style.boxShadow =
                  "var(--fire-glow)";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = "none";
                (e.currentTarget as HTMLElement).style.boxShadow = "none";
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              Start for free
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="white"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button
              onClick={() => nav(ROUTES.LOGIN)}
              style={{
                padding: "0 20px",
                height: "46px",
                background: "transparent",
                color: "var(--ink)",
                border: "1.5px solid var(--subtle)",
                borderRadius: "var(--r-sm)",
                fontSize: "15px",
                fontWeight: 400,
                cursor: "pointer",
                transition: "all var(--t-fast)",
                fontFamily: "var(--sans)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--muted)";
                (e.currentTarget as HTMLElement).style.background =
                  "var(--surface)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.borderColor =
                  "var(--subtle)";
                (e.currentTarget as HTMLElement).style.background =
                  "transparent";
              }}
            >
              Sign in
            </button>
          </div>
        </div>

        {/* Right: code window */}
        <div className="anim-fade-up" style={{ animationDelay: "120ms" }}>
          <div
            style={{
              borderRadius: "var(--r-lg)",
              border: "1px solid var(--subtle)",
              overflow: "hidden",
              boxShadow: "var(--sh-xl)",
              background: "#0e0e10",
            }}
          >
            {/* Window chrome */}
            <div
              style={{
                display: "flex",
                alignItems: "center",
                gap: "8px",
                padding: "10px 14px",
                borderBottom: "1px solid #27272a",
                background: "#18181b",
              }}
            >
              <div
                style={{
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  background: "#ef4444",
                }}
              />
              <div
                style={{
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  background: "#eab308",
                }}
              />
              <div
                style={{
                  width: "11px",
                  height: "11px",
                  borderRadius: "50%",
                  background: "#22c55e",
                }}
              />
              <div
                style={{ flex: 1, display: "flex", justifyContent: "center" }}
              >
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "11px",
                    color: "#52525b",
                    padding: "2px 10px",
                    background: "#0e0e10",
                    borderRadius: "4px",
                    border: "1px solid #27272a",
                  }}
                >
                  fibonacci.py
                </span>
              </div>
              <div
                style={{ display: "flex", alignItems: "center", gap: "5px" }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "var(--ok)",
                    animation: "pulse-dot 2s ease-in-out infinite",
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "10px",
                    color: "#22c55e",
                    letterSpacing: "0.06em",
                  }}
                >
                  LIVE
                </span>
              </div>
            </div>

            {/* Code */}
            <div
              style={{
                padding: "18px 16px",
                fontFamily: "var(--mono)",
                fontSize: "13px",
                lineHeight: "1.8",
              }}
            >
              {CODE_SNIPPET.map((line, i) => (
                <div
                  key={i}
                  className="anim-fade-up"
                  style={{
                    display: "flex",
                    gap: "16px",
                    animationDelay: `${80 + i * 60}ms`,
                    opacity: 0,
                  }}
                >
                  <span
                    style={{
                      color: "#3f3f46",
                      width: "16px",
                      textAlign: "right",
                      flexShrink: 0,
                      userSelect: "none",
                      fontSize: "11px",
                      paddingTop: "1px",
                    }}
                  >
                    {line.n}
                  </span>
                  <span>
                    {line.tokens.map((tok, j) => (
                      <span key={j} style={{ color: tok.c }}>
                        {tok.t}
                      </span>
                    ))}
                  </span>
                </div>
              ))}

              {/* Output */}
              <div
                className="anim-fade-up"
                style={{
                  marginTop: "14px",
                  paddingTop: "14px",
                  borderTop: "1px solid #27272a",
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  animationDelay: "900ms",
                  opacity: 0,
                }}
              >
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: "#22c55e",
                    flexShrink: 0,
                  }}
                />
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "12px",
                    color: "#52525b",
                  }}
                >
                  stdout
                </span>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "13px",
                    color: "#22c55e",
                  }}
                >
                  55
                </span>
              </div>
            </div>
          </div>

          {/* Floating collab pill */}
          <div
            className="anim-fade-up"
            style={{
              marginTop: "12px",
              display: "inline-flex",
              alignItems: "center",
              gap: "8px",
              padding: "8px 12px",
              background: "var(--paper)",
              border: "1px solid var(--subtle)",
              borderRadius: "var(--r-lg)",
              boxShadow: "var(--sh-md)",
              animationDelay: "1100ms",
              opacity: 0,
            }}
          >
            {["A", "B", "C"].map((l, i) => (
              <div
                key={l}
                style={{
                  width: "26px",
                  height: "26px",
                  borderRadius: "50%",
                  background: [
                    "var(--fire-dim)",
                    "var(--info-dim)",
                    "var(--ok-dim)",
                  ][i],
                  border: `2px solid var(--paper)`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  fontSize: "10px",
                  fontWeight: 600,
                  color: ["var(--fire)", "var(--info)", "var(--ok)"][i],
                  marginLeft: i === 0 ? 0 : "-8px",
                }}
              >
                {l}
              </div>
            ))}
            <span
              style={{
                fontSize: "12px",
                color: "var(--mid)",
                marginLeft: "4px",
              }}
            >
              3 people coding live
            </span>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          STATS STRIP
      ══════════════════════════════════════ */}
      <div
        style={{
          borderTop: "1px solid var(--surface)",
          borderBottom: "1px solid var(--surface)",
          padding: "28px 24px",
        }}
      >
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            display: "grid",
            gridTemplateColumns: "repeat(4,1fr)",
            gap: "0",
          }}
        >
          {STATS.map((s, i) => (
            <div
              key={s.l}
              style={{
                textAlign: "center",
                padding: "0 16px",
                borderRight:
                  i < STATS.length - 1 ? "1px solid var(--surface)" : "none",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "28px",
                  color: "var(--fire)",
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                }}
              >
                {s.v}
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  marginTop: "4px",
                  fontFamily: "var(--mono)",
                  letterSpacing: "0.04em",
                }}
              >
                {s.l}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* ══════════════════════════════════════
          FEATURES
      ══════════════════════════════════════ */}
      <section
        style={{ maxWidth: "1100px", margin: "0 auto", padding: "80px 24px" }}
      >
        <div style={{ marginBottom: "52px" }}>
          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "11px",
              color: "var(--fire)",
              letterSpacing: "0.08em",
              marginBottom: "10px",
            }}
          >
            WHAT'S INSIDE
          </p>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px, 3.5vw, 44px)",
              color: "var(--ink)",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              maxWidth: "400px",
            }}
          >
            Everything you actually need.
          </h2>
        </div>

        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))",
            gap: "1px",
            border: "1px solid var(--surface)",
            borderRadius: "var(--r-lg)",
            overflow: "hidden",
            background: "var(--surface)",
          }}
        >
          {FEATS.map((f, i) => (
            <div
              key={f.title}
              className="anim-fade-up"
              style={{
                padding: "28px 26px",
                background: "var(--paper)",
                transition: "background var(--t-fast)",
                animationDelay: `${i * 60}ms`,
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--surface)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--paper)")
              }
            >
              <span
                style={{
                  display: "inline-block",
                  fontSize: "10px",
                  fontFamily: "var(--mono)",
                  letterSpacing: "0.08em",
                  color: "var(--fire)",
                  background: "var(--fire-dim)",
                  padding: "3px 8px",
                  borderRadius: "99px",
                  marginBottom: "14px",
                }}
              >
                {f.tag}
              </span>
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "var(--ink)",
                  marginBottom: "8px",
                  letterSpacing: "-0.02em",
                }}
              >
                {f.title}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--mid)",
                  lineHeight: 1.65,
                }}
              >
                {f.desc}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* ══════════════════════════════════════
          LANGUAGES
      ══════════════════════════════════════ */}
      <section
        style={{ borderTop: "1px solid var(--surface)", padding: "60px 24px" }}
      >
        <div
          style={{ maxWidth: "700px", margin: "0 auto", textAlign: "center" }}
        >
          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "11px",
              color: "var(--muted)",
              letterSpacing: "0.08em",
              marginBottom: "24px",
            }}
          >
            SUPPORTED LANGUAGES
          </p>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: "8px",
            }}
          >
            {LANGUAGES.map((lang) => (
              <span
                key={lang.id}
                style={{
                  padding: "6px 14px",
                  borderRadius: "99px",
                  background: "var(--surface)",
                  border: "1px solid var(--subtle)",
                  fontSize: "12px",
                  fontFamily: "var(--mono)",
                  color: "var(--mid)",
                  transition: "all var(--t-fast)",
                  cursor: "default",
                }}
                onMouseEnter={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--fire-dim)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--fire-mid)";
                  (e.currentTarget as HTMLElement).style.color = "var(--fire)";
                }}
                onMouseLeave={(e) => {
                  (e.currentTarget as HTMLElement).style.background =
                    "var(--surface)";
                  (e.currentTarget as HTMLElement).style.borderColor =
                    "var(--subtle)";
                  (e.currentTarget as HTMLElement).style.color = "var(--mid)";
                }}
              >
                {lang.label}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          CTA
      ══════════════════════════════════════ */}
      <section style={{ padding: "80px 24px" }}>
        <div
          style={{
            maxWidth: "640px",
            margin: "0 auto",
            padding: "60px 48px",
            background: "var(--ink)",
            borderRadius: "var(--r-xl)",
            textAlign: "center",
            position: "relative",
            overflow: "hidden",
          }}
        >
          {/* Subtle fire glow decoration */}
          <div
            style={{
              position: "absolute",
              top: "-60px",
              right: "-60px",
              width: "200px",
              height: "200px",
              background:
                "radial-gradient(circle, rgba(249,115,22,0.2) 0%, transparent 70%)",
              pointerEvents: "none",
            }}
          />

          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "11px",
              color: "var(--fire)",
              letterSpacing: "0.08em",
              marginBottom: "16px",
            }}
          >
            READY?
          </p>
          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px, 4vw, 42px)",
              color: "#fafafa",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              marginBottom: "14px",
            }}
          >
            Open your browser.
            <br />
            Start coding.
          </h2>
          <p
            style={{
              fontSize: "14px",
              color: "#71717a",
              marginBottom: "32px",
              lineHeight: 1.6,
            }}
          >
            No downloads. No config. Create a free account and your environment
            is ready.
          </p>
          <div
            style={{
              display: "flex",
              gap: "10px",
              justifyContent: "center",
              flexWrap: "wrap",
            }}
          >
            <button
              onClick={() => nav(ROUTES.REGISTER)}
              style={{
                padding: "0 28px",
                height: "48px",
                background: "var(--fire)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--r-sm)",
                fontSize: "15px",
                fontWeight: 500,
                cursor: "pointer",
                transition: "all var(--t-fast)",
                fontFamily: "var(--sans)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.filter =
                  "brightness(1.1)";
                (e.currentTarget as HTMLElement).style.transform =
                  "translateY(-1px)";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = "none";
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              Create free account
            </button>
            <button
              onClick={() => nav(ROUTES.LOGIN)}
              style={{
                padding: "0 22px",
                height: "48px",
                background: "transparent",
                color: "#a1a1aa",
                border: "1.5px solid #3f3f46",
                borderRadius: "var(--r-sm)",
                fontSize: "15px",
                cursor: "pointer",
                transition: "all var(--t-fast)",
                fontFamily: "var(--sans)",
              }}
              onMouseEnter={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#fafafa";
                (e.currentTarget as HTMLElement).style.borderColor = "#71717a";
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.color = "#a1a1aa";
                (e.currentTarget as HTMLElement).style.borderColor = "#3f3f46";
              }}
            >
              Sign in
            </button>
          </div>
        </div>
      </section>

      {/* ══════════════════════════════════════
          FOOTER
      ══════════════════════════════════════ */}
      <footer
        style={{
          borderTop: "1px solid var(--surface)",
          padding: "24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "12px",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="7" fill="var(--fire)" />
            <path
              d="M8 10L14 7L20 10V18L14 21L8 18Z"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="2" fill="white" />
          </svg>
          <span
            style={{
              fontFamily: "var(--serif)",
              fontSize: "14px",
              color: "var(--ink-3)",
              letterSpacing: "-0.02em",
            }}
          >
            CodeCollab
          </span>
        </div>
        <p
          style={{
            fontSize: "11px",
            color: "var(--muted)",
            fontFamily: "var(--mono)",
          }}
        >
          © {new Date().getFullYear()} CodeCollab. Built for developers.
        </p>
        <div style={{ display: "flex", gap: "16px" }}>
          {[
            { l: "Sign in", r: ROUTES.LOGIN },
            { l: "Register", r: ROUTES.REGISTER },
          ].map((item) => (
            <Link
              key={item.l}
              to={item.r}
              style={{
                fontSize: "12px",
                color: "var(--muted)",
                transition: "color var(--t-fast)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--ink)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
              }
            >
              {item.l}
            </Link>
          ))}
        </div>
      </footer>

      {/* ── Responsive hero grid ── */}
      <style>{`
        @media (max-width: 768px) {
          .hero-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Home;
