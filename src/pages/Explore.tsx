import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { generateSessionId } from "../utils/helpers";

// ── Curated code samples per language ──────────────────────────────────────
const SAMPLES: {
  lang: string;
  label: string;
  ext: string;
  color: string;
  bg: string;
  snippet: { line: string; tokens: { t: string; c: string }[] }[];
  description: string;
  difficulty: "Beginner" | "Intermediate" | "Advanced";
  useCase: string;
}[] = [
  {
    lang: "python",
    label: "Python",
    ext: ".py",
    color: "#3b82f6",
    bg: "rgba(59,130,246,0.08)",
    description: "Batteries included. Great for scripting, data, and AI.",
    difficulty: "Beginner",
    useCase: "Data Science · Automation · ML",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "class", c: "#f97316" },
          { t: " Stack", c: "#60a5fa" },
          { t: ":", c: "#d4d4d8" },
        ],
      },
      {
        line: "2",
        tokens: [
          { t: "    def ", c: "#f97316" },
          { t: "__init__", c: "#60a5fa" },
          { t: "(self):", c: "#d4d4d8" },
        ],
      },
      {
        line: "3",
        tokens: [
          { t: "        self.data = ", c: "#d4d4d8" },
          { t: "[]", c: "#22c55e" },
        ],
      },
      { line: "4", tokens: [] },
      {
        line: "5",
        tokens: [
          { t: "    def ", c: "#f97316" },
          { t: "push", c: "#60a5fa" },
          { t: "(self, x):", c: "#d4d4d8" },
        ],
      },
      {
        line: "6",
        tokens: [
          { t: "        self.data.", c: "#d4d4d8" },
          { t: "append", c: "#60a5fa" },
          { t: "(x)", c: "#d4d4d8" },
        ],
      },
    ],
  },
  {
    lang: "javascript",
    label: "JavaScript",
    ext: ".js",
    color: "#eab308",
    bg: "rgba(234,179,8,0.08)",
    description: "The language of the web. Runs everywhere.",
    difficulty: "Beginner",
    useCase: "Web · APIs · Node.js",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "async function ", c: "#f97316" },
          { t: "fetchUser", c: "#60a5fa" },
          { t: "(id) {", c: "#d4d4d8" },
        ],
      },
      {
        line: "2",
        tokens: [
          { t: "  const ", c: "#f97316" },
          { t: "res = ", c: "#d4d4d8" },
          { t: "await ", c: "#f97316" },
          { t: "fetch(", c: "#d4d4d8" },
        ],
      },
      {
        line: "3",
        tokens: [
          { t: "    ", c: "#d4d4d8" },
          { t: "`/api/users/${", c: "#22c55e" },
          { t: "id", c: "#60a5fa" },
          { t: "}`", c: "#22c55e" },
        ],
      },
      { line: "4", tokens: [{ t: "  );", c: "#d4d4d8" }] },
      {
        line: "5",
        tokens: [
          { t: "  return ", c: "#f97316" },
          { t: "res.", c: "#d4d4d8" },
          { t: "json", c: "#60a5fa" },
          { t: "();", c: "#d4d4d8" },
        ],
      },
      { line: "6", tokens: [{ t: "}", c: "#d4d4d8" }] },
    ],
  },
  {
    lang: "typescript",
    label: "TypeScript",
    ext: ".ts",
    color: "#6366f1",
    bg: "rgba(99,102,241,0.08)",
    description: "JavaScript with types. Catch errors before runtime.",
    difficulty: "Intermediate",
    useCase: "Large Apps · APIs · Tooling",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "interface ", c: "#f97316" },
          { t: "User", c: "#60a5fa" },
          { t: " {", c: "#d4d4d8" },
        ],
      },
      {
        line: "2",
        tokens: [
          { t: "  id:", c: "#d4d4d8" },
          { t: " number", c: "#f97316" },
          { t: ";", c: "#d4d4d8" },
        ],
      },
      {
        line: "3",
        tokens: [
          { t: "  name:", c: "#d4d4d8" },
          { t: " string", c: "#f97316" },
          { t: ";", c: "#d4d4d8" },
        ],
      },
      {
        line: "4",
        tokens: [
          { t: "  role?:", c: "#d4d4d8" },
          { t: " ", c: "#d4d4d8" },
          { t: '"admin"', c: "#22c55e" },
          { t: " | ", c: "#d4d4d8" },
          { t: '"user"', c: "#22c55e" },
          { t: ";", c: "#d4d4d8" },
        ],
      },
      { line: "5", tokens: [{ t: "}", c: "#d4d4d8" }] },
      { line: "6", tokens: [] },
    ],
  },
  {
    lang: "rust",
    label: "Rust",
    ext: ".rs",
    color: "#f97316",
    bg: "rgba(249,115,22,0.08)",
    description: "Performance and safety without a garbage collector.",
    difficulty: "Advanced",
    useCase: "Systems · WebAssembly · CLI",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "fn ", c: "#f97316" },
          { t: "fibonacci", c: "#60a5fa" },
          { t: "(n: ", c: "#d4d4d8" },
          { t: "u64", c: "#f97316" },
          { t: ") -> ", c: "#d4d4d8" },
          { t: "u64", c: "#f97316" },
          { t: " {", c: "#d4d4d8" },
        ],
      },
      {
        line: "2",
        tokens: [
          { t: "    match ", c: "#f97316" },
          { t: "n {", c: "#d4d4d8" },
        ],
      },
      {
        line: "3",
        tokens: [
          { t: "        0 => ", c: "#d4d4d8" },
          { t: "0", c: "#22c55e" },
          { t: ",", c: "#d4d4d8" },
        ],
      },
      {
        line: "4",
        tokens: [
          { t: "        1 => ", c: "#d4d4d8" },
          { t: "1", c: "#22c55e" },
          { t: ",", c: "#d4d4d8" },
        ],
      },
      {
        line: "5",
        tokens: [
          { t: "        n => ", c: "#d4d4d8" },
          { t: "fibonacci", c: "#60a5fa" },
          { t: "(n-", c: "#d4d4d8" },
          { t: "1", c: "#22c55e" },
          { t: ")+", c: "#d4d4d8" },
          { t: "fibonacci", c: "#60a5fa" },
          { t: "(n-", c: "#d4d4d8" },
          { t: "2", c: "#22c55e" },
          { t: ")", c: "#d4d4d8" },
        ],
      },
      {
        line: "6",
        tokens: [
          { t: "    }", c: "#d4d4d8" },
          { t: " }", c: "#d4d4d8" },
        ],
      },
    ],
  },
  {
    lang: "go",
    label: "Go",
    ext: ".go",
    color: "#06b6d4",
    bg: "rgba(6,182,212,0.08)",
    description: "Simple, fast, compiled. Made for concurrency.",
    difficulty: "Intermediate",
    useCase: "APIs · Cloud · Microservices",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "func ", c: "#f97316" },
          { t: "reverseString", c: "#60a5fa" },
          { t: "(s ", c: "#d4d4d8" },
          { t: "string", c: "#f97316" },
          { t: ") ", c: "#d4d4d8" },
          { t: "string", c: "#f97316" },
          { t: " {", c: "#d4d4d8" },
        ],
      },
      {
        line: "2",
        tokens: [
          { t: "  r := ", c: "#d4d4d8" },
          { t: "[]rune", c: "#f97316" },
          { t: "(s)", c: "#d4d4d8" },
        ],
      },
      {
        line: "3",
        tokens: [
          { t: "  for ", c: "#f97316" },
          { t: "i, j := ", c: "#d4d4d8" },
          { t: "0", c: "#22c55e" },
          { t: ", ", c: "#d4d4d8" },
          { t: "len", c: "#60a5fa" },
          { t: "(r)-", c: "#d4d4d8" },
          { t: "1", c: "#22c55e" },
          { t: "; i < j; i, j = i+", c: "#d4d4d8" },
          { t: "1", c: "#22c55e" },
          { t: ", j-", c: "#d4d4d8" },
          { t: "1", c: "#22c55e" },
          { t: " {", c: "#d4d4d8" },
        ],
      },
      {
        line: "4",
        tokens: [{ t: "    r[i], r[j] = r[j], r[i]", c: "#d4d4d8" }],
      },
      { line: "5", tokens: [{ t: "  }", c: "#d4d4d8" }] },
      {
        line: "6",
        tokens: [
          { t: "  return ", c: "#f97316" },
          { t: "string", c: "#f97316" },
          { t: "(r)", c: "#d4d4d8" },
          { t: " }", c: "#d4d4d8" },
        ],
      },
    ],
  },
  {
    lang: "cpp",
    label: "C++",
    ext: ".cpp",
    color: "#22c55e",
    bg: "rgba(34,197,94,0.08)",
    description: "Zero-overhead abstractions. Power when you need it.",
    difficulty: "Advanced",
    useCase: "Games · Systems · Competitive",
    snippet: [
      {
        line: "1",
        tokens: [
          { t: "#include", c: "#f97316" },
          { t: " <", c: "#d4d4d8" },
          { t: "iostream", c: "#22c55e" },
          { t: ">", c: "#d4d4d8" },
        ],
      },
      { line: "2", tokens: [] },
      {
        line: "3",
        tokens: [
          { t: "int ", c: "#f97316" },
          { t: "main", c: "#60a5fa" },
          { t: "() {", c: "#d4d4d8" },
        ],
      },
      {
        line: "4",
        tokens: [
          { t: "  std::", c: "#d4d4d8" },
          { t: "cout", c: "#60a5fa" },
          { t: ' << "Hello, World!" << std::', c: "#d4d4d8" },
          { t: "endl", c: "#60a5fa" },
          { t: ";", c: "#d4d4d8" },
        ],
      },
      {
        line: "5",
        tokens: [
          { t: "  return ", c: "#f97316" },
          { t: "0", c: "#22c55e" },
          { t: ";", c: "#d4d4d8" },
        ],
      },
      { line: "6", tokens: [{ t: "}", c: "#d4d4d8" }] },
    ],
  },
];

const DIFF_COLOR = {
  Beginner: { bg: "rgba(34,197,94,0.1)", fg: "#22c55e" },
  Intermediate: { bg: "rgba(234,179,8,0.1)", fg: "#eab308" },
  Advanced: { bg: "rgba(239,68,68,0.1)", fg: "#ef4444" },
};

// ── Component ─────────────────────────────────────────────────────────────────
const Explore = () => {
  const navigate = useNavigate();
  const [active, setActive] = useState(SAMPLES[0]);
  const [filter, setFilter] = useState<
    "All" | "Beginner" | "Intermediate" | "Advanced"
  >("All");

  const filtered =
    filter === "All" ? SAMPLES : SAMPLES.filter((s) => s.difficulty === filter);

  return (
    <div
      style={{
        background: "var(--paper)",
        minHeight: "100svh",
        fontFamily: "var(--sans)",
        paddingTop: "var(--nav-h)",
      }}
    >
      <div
        style={{
          maxWidth: "1100px",
          margin: "0 auto",
          padding: "48px 24px 80px",
        }}
      >
        {/* Header */}
        <div className="anim-fade-up" style={{ marginBottom: "44px" }}>
          <p
            style={{
              fontFamily: "var(--mono)",
              fontSize: "11px",
              color: "var(--fire)",
              letterSpacing: "0.08em",
              marginBottom: "10px",
            }}
          >
            EXPLORE
          </p>
          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "clamp(28px, 4vw, 48px)",
              color: "var(--ink)",
              letterSpacing: "-0.04em",
              lineHeight: 1.1,
              marginBottom: "12px",
            }}
          >
            Pick a language.
            <br />
            Start coding instantly.
          </h1>
          <p
            style={{
              fontSize: "15px",
              color: "var(--mid)",
              maxWidth: "440px",
              lineHeight: 1.65,
            }}
          >
            Browse languages, read sample code, then open it directly in the
            editor. No setup, no installs.
          </p>
        </div>

        {/* Filter tabs */}
        <div
          style={{
            display: "flex",
            gap: "6px",
            marginBottom: "28px",
            flexWrap: "wrap",
          }}
        >
          {(["All", "Beginner", "Intermediate", "Advanced"] as const).map(
            (f) => {
              const sel = filter === f;
              return (
                <button
                  key={f}
                  onClick={() => setFilter(f)}
                  style={{
                    padding: "5px 14px",
                    borderRadius: "99px",
                    border: sel
                      ? "1.5px solid var(--fire)"
                      : "1.5px solid var(--subtle)",
                    background: sel ? "var(--fire-dim)" : "transparent",
                    color: sel ? "var(--fire)" : "var(--mid)",
                    fontSize: "12px",
                    fontWeight: sel ? 500 : 400,
                    cursor: "pointer",
                    transition: "all var(--t-fast)",
                    fontFamily: "var(--sans)",
                  }}
                >
                  {f}
                </button>
              );
            }
          )}
        </div>

        {/* Main grid */}
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1.4fr",
            gap: "20px",
            alignItems: "start",
          }}
          className="explore-grid"
        >
          {/* Language list */}
          <div style={{ display: "flex", flexDirection: "column", gap: "6px" }}>
            {filtered.map((s) => {
              const sel = active.lang === s.lang;
              const dc = DIFF_COLOR[s.difficulty];
              return (
                <button
                  key={s.lang}
                  onClick={() => setActive(s)}
                  style={{
                    display: "flex",
                    alignItems: "flex-start",
                    gap: "14px",
                    padding: "16px 16px",
                    background: sel ? s.bg : "var(--paper)",
                    border: sel
                      ? `1.5px solid ${s.color}`
                      : "1.5px solid var(--subtle)",
                    borderRadius: "var(--r-md)",
                    cursor: "pointer",
                    transition: "all var(--t-fast)",
                    textAlign: "left",
                    width: "100%",
                    fontFamily: "var(--sans)",
                  }}
                  onMouseEnter={(e) => {
                    if (!sel) {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        s.color;
                      (e.currentTarget as HTMLElement).style.background = s.bg;
                    }
                  }}
                  onMouseLeave={(e) => {
                    if (!sel) {
                      (e.currentTarget as HTMLElement).style.borderColor =
                        "var(--subtle)";
                      (e.currentTarget as HTMLElement).style.background =
                        "var(--paper)";
                    }
                  }}
                >
                  {/* Dot */}
                  <div
                    style={{
                      width: "34px",
                      height: "34px",
                      borderRadius: "var(--r-sm)",
                      background: s.bg,
                      border: `1px solid ${s.color}22`,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      flexShrink: 0,
                    }}
                  >
                    <code
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "10px",
                        color: s.color,
                      }}
                    >
                      {s.ext}
                    </code>
                  </div>
                  <div style={{ flex: 1, overflow: "hidden" }}>
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: "8px",
                        marginBottom: "3px",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "var(--ink)",
                        }}
                      >
                        {s.label}
                      </span>
                      <span
                        style={{
                          fontSize: "10px",
                          fontFamily: "var(--mono)",
                          padding: "1px 6px",
                          borderRadius: "99px",
                          background: dc.bg,
                          color: dc.fg,
                        }}
                      >
                        {s.difficulty}
                      </span>
                    </div>
                    <p
                      style={{
                        fontSize: "12px",
                        color: "var(--mid)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {s.useCase}
                    </p>
                  </div>
                  {sel && (
                    <svg
                      width="14"
                      height="14"
                      viewBox="0 0 14 14"
                      fill="none"
                      stroke={s.color}
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      style={{ flexShrink: 0, marginTop: "2px" }}
                    >
                      <path d="M5 3l4 4-4 4" />
                    </svg>
                  )}
                </button>
              );
            })}
          </div>

          {/* Preview panel */}
          <div
            key={active.lang}
            className="anim-fade-up"
            style={{ position: "sticky", top: "calc(var(--nav-h) + 24px)" }}
          >
            {/* Code window */}
            <div
              style={{
                borderRadius: "var(--r-lg)",
                overflow: "hidden",
                border: "1px solid var(--subtle)",
                boxShadow: "var(--sh-lg)",
                background: "#0e0e10",
                marginBottom: "16px",
              }}
            >
              {/* Window chrome */}
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "8px",
                  padding: "10px 14px",
                  background: "#18181b",
                  borderBottom: "1px solid #27272a",
                }}
              >
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#ef4444",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
                    borderRadius: "50%",
                    background: "#eab308",
                  }}
                />
                <div
                  style={{
                    width: "10px",
                    height: "10px",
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
                    example{active.ext}
                  </span>
                </div>
                <span
                  style={{
                    fontFamily: "var(--mono)",
                    fontSize: "10px",
                    padding: "2px 8px",
                    borderRadius: "99px",
                    background: `${active.color}18`,
                    color: active.color,
                  }}
                >
                  {active.label}
                </span>
              </div>

              {/* Code lines */}
              <div
                style={{
                  padding: "20px 18px",
                  fontFamily: "var(--mono)",
                  fontSize: "13px",
                  lineHeight: 1.85,
                }}
              >
                {active.snippet.map((line, i) => (
                  <div
                    key={`${active.lang}-${i}`}
                    className="anim-fade-up"
                    style={{
                      display: "flex",
                      gap: "16px",
                      animationDelay: `${i * 50}ms`,
                      opacity: 0,
                    }}
                  >
                    <span
                      style={{
                        color: "#3f3f46",
                        width: "14px",
                        textAlign: "right",
                        flexShrink: 0,
                        fontSize: "11px",
                        userSelect: "none",
                        paddingTop: "1px",
                      }}
                    >
                      {line.line}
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
              </div>
            </div>

            {/* Info + CTA */}
            <div
              style={{
                padding: "20px 22px",
                background: "var(--surface)",
                border: "1px solid var(--subtle)",
                borderRadius: "var(--r-md)",
              }}
            >
              <h3
                style={{
                  fontSize: "16px",
                  fontWeight: 500,
                  color: "var(--ink)",
                  letterSpacing: "-0.02em",
                  marginBottom: "6px",
                }}
              >
                {active.label}
              </h3>
              <p
                style={{
                  fontSize: "13px",
                  color: "var(--mid)",
                  lineHeight: 1.6,
                  marginBottom: "16px",
                }}
              >
                {active.description}
              </p>
              <div
                style={{
                  display: "flex",
                  gap: "6px",
                  flexWrap: "wrap",
                  marginBottom: "18px",
                }}
              >
                {active.useCase.split(" · ").map((uc) => (
                  <span
                    key={uc}
                    style={{
                      fontSize: "11px",
                      fontFamily: "var(--mono)",
                      padding: "3px 8px",
                      borderRadius: "99px",
                      background: active.bg,
                      color: active.color,
                    }}
                  >
                    {uc}
                  </span>
                ))}
              </div>
              <button
                onClick={() =>
                  navigate(`/editor/${generateSessionId()}`, {
                    state: { language: active.lang },
                  })
                }
                style={{
                  width: "100%",
                  height: "42px",
                  background: active.color,
                  color: "#fff",
                  border: "none",
                  borderRadius: "var(--r-sm)",
                  fontSize: "13px",
                  fontWeight: 500,
                  cursor: "pointer",
                  transition: "all var(--t-fast)",
                  fontFamily: "var(--sans)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: "7px",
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
                <svg
                  width="13"
                  height="13"
                  viewBox="0 0 13 13"
                  fill="currentColor"
                >
                  <path d="M3 2.5l8 4-8 4V2.5z" />
                </svg>
                Open {active.label} in editor
              </button>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @media (max-width: 768px) {
          .explore-grid { grid-template-columns: 1fr !important; }
        }
      `}</style>
    </div>
  );
};

export default Explore;
