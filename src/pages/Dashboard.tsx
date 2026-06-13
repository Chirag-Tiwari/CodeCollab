import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import useAuth from "../hooks/useAuth";
import useToast from "../hooks/useToast";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import Loader from "../components/common/Loader";
import { ROUTES } from "../utils/constants";
import { generateSessionId, timeAgo } from "../utils/helpers";
import type { SavedCode } from "../types/code.types";
import { getCodesApi, deleteCodeApi } from "../services/codeService";

const LANG_COLOR: Record<string, { bg: string; fg: string }> = {
  python: { bg: "rgba(59,130,246,0.1)", fg: "#3b82f6" },
  javascript: { bg: "rgba(234,179,8,0.1)", fg: "#eab308" },
  typescript: { bg: "rgba(99,102,241,0.1)", fg: "#6366f1" },
  cpp: { bg: "rgba(34,197,94,0.1)", fg: "#22c55e" },
  java: { bg: "rgba(239,68,68,0.1)", fg: "#ef4444" },
  c: { bg: "rgba(168,85,247,0.1)", fg: "#a855f7" },
  go: { bg: "rgba(6,182,212,0.1)", fg: "#06b6d4" },
  rust: { bg: "rgba(249,115,22,0.1)", fg: "#f97316" },
};
const DEFAULT_LANG = { bg: "var(--surface)", fg: "var(--mid)" };

const QUICK = [
  { label: "Python", lang: "python", mono: "py" },
  { label: "JavaScript", lang: "javascript", mono: "js" },
  { label: "TypeScript", lang: "typescript", mono: "ts" },
  { label: "C++", lang: "cpp", mono: "cpp" },
  { label: "Rust", lang: "rust", mono: "rs" },
  { label: "Go", lang: "go", mono: "go" },
];

const Dashboard = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const toast = useToast();

  const [codes, setCodes] = useState<SavedCode[]>([]);
  const [loading, setLoading] = useState(true);
  const [deleteTarget, setDeleteTarget] = useState<SavedCode | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [joinId, setJoinId] = useState("");

  useEffect(() => {
    getCodesApi()
      .then((data) =>
        setCodes(
          data.map((c) => ({
            ...c,
            createdAt: c.created_at ?? c.createdAt ?? "",
            updatedAt: c.updated_at ?? c.updatedAt ?? "",
          }))
        )
      )
      .catch(() => toast.error("Couldn't load your programs"))
      .finally(() => setLoading(false));
  }, []);

  const handleDelete = async () => {
    if (!deleteTarget) return;
    setDeleting(true);
    try {
      await deleteCodeApi(deleteTarget.id);
      setCodes((prev) => prev.filter((c) => c.id !== deleteTarget.id));
      toast.success(`"${deleteTarget.title}" deleted`);
    } catch {
      toast.error("Delete failed, try again");
    } finally {
      setDeleting(false);
      setDeleteTarget(null);
    }
  };

  const uniqueLangs = new Set(codes.map((c) => c.language)).size;

  return (
    <div
      style={{
        background: "var(--paper)",
        minHeight: "100svh",
        fontFamily: "var(--sans)",
      }}
    >
      <div
        style={{
          maxWidth: "1080px",
          margin: "0 auto",
          padding: "calc(var(--nav-h) + 40px) 24px 60px",
        }}
      >
        {/* ── Header ── */}
        <div
          className="anim-fade-up"
          style={{
            display: "flex",
            alignItems: "flex-start",
            justifyContent: "space-between",
            flexWrap: "wrap",
            gap: "16px",
            marginBottom: "40px",
          }}
        >
          <div>
            <p
              style={{
                fontSize: "11px",
                fontFamily: "var(--mono)",
                color: "var(--muted)",
                letterSpacing: "0.06em",
                marginBottom: "6px",
              }}
            >
              DASHBOARD
            </p>
            <h1
              style={{
                fontFamily: "var(--serif)",
                fontSize: "30px",
                color: "var(--ink)",
                letterSpacing: "-0.04em",
                lineHeight: 1,
                marginBottom: "5px",
              }}
            >
              Hey, {user?.username}
            </h1>
            <p style={{ fontSize: "14px", color: "var(--mid)" }}>
              Ready to write some code?
            </p>
          </div>
          <Button
            onClick={() => {
              navigate(`/editor/${generateSessionId()}`);
              toast.success("Session started!");
            }}
            icon={
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path
                  d="M7 2v10M2 7h10"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </svg>
            }
          >
            New session
          </Button>
        </div>

        {/* ── Stats ── */}
        <div
          className="anim-fade-up"
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(160px, 1fr))",
            gap: "12px",
            marginBottom: "40px",
            animationDelay: "40ms",
          }}
        >
          {[
            {
              label: "Saved programs",
              value: codes.length,
              accent: "var(--fire)",
            },
            {
              label: "Languages used",
              value: uniqueLangs,
              accent: "var(--info)",
            },
            { label: "Role", value: user?.role ?? "—", accent: "var(--ok)" },
          ].map((s) => (
            <div
              key={s.label}
              style={{
                padding: "18px 20px",
                background: "var(--surface)",
                borderRadius: "var(--r-md)",
                border: "1px solid var(--subtle)",
              }}
            >
              <p
                style={{
                  fontFamily: "var(--serif)",
                  fontSize: "30px",
                  color: s.accent,
                  letterSpacing: "-0.04em",
                  lineHeight: 1,
                }}
              >
                {s.value}
              </p>
              <p
                style={{
                  fontSize: "11px",
                  color: "var(--muted)",
                  marginTop: "4px",
                  fontFamily: "var(--mono)",
                  letterSpacing: "0.02em",
                }}
              >
                {s.label}
              </p>
            </div>
          ))}
        </div>

        {/* ── Quick start ── */}
        <div
          className="anim-fade-up"
          style={{ marginBottom: "40px", animationDelay: "80ms" }}
        >
          <h2
            style={{
              fontSize: "12px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              letterSpacing: "0.06em",
              marginBottom: "14px",
            }}
          >
            QUICK START
          </h2>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fill, minmax(140px, 1fr))",
              gap: "8px",
            }}
          >
            {QUICK.map((q) => {
              const lc = LANG_COLOR[q.lang] ?? DEFAULT_LANG;
              return (
                <button
                  key={q.lang}
                  onClick={() =>
                    navigate(`/editor/${generateSessionId()}`, {
                      state: { language: q.lang },
                    })
                  }
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "12px 14px",
                    background: "var(--paper)",
                    border: "1px solid var(--subtle)",
                    borderRadius: "var(--r-sm)",
                    cursor: "pointer",
                    transition: "all var(--t-fast)",
                    fontFamily: "var(--sans)",
                  }}
                  onMouseEnter={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor = lc.fg;
                    (e.currentTarget as HTMLElement).style.background = lc.bg;
                    (e.currentTarget as HTMLElement).style.transform =
                      "translateY(-1px)";
                  }}
                  onMouseLeave={(e) => {
                    (e.currentTarget as HTMLElement).style.borderColor =
                      "var(--subtle)";
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--paper)";
                    (e.currentTarget as HTMLElement).style.transform = "none";
                  }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "var(--ink)",
                    }}
                  >
                    {q.label}
                  </span>
                  <span
                    style={{
                      fontFamily: "var(--mono)",
                      fontSize: "10px",
                      color: lc.fg,
                      background: lc.bg,
                      padding: "2px 6px",
                      borderRadius: "4px",
                    }}
                  >
                    .{q.mono}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
        {/* ── Join Session ── */}
        <div
          className="anim-fade-up"
          style={{ marginBottom: "40px", animationDelay: "100ms" }}
        >
          <h2
            style={{
              fontSize: "12px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              letterSpacing: "0.06em",
              marginBottom: "14px",
            }}
          >
            JOIN SESSION
          </h2>
          <div
            style={{
              display: "flex",
              gap: "10px",
              alignItems: "center",
              padding: "16px 20px",
              background: "var(--surface)",
              borderRadius: "var(--r-md)",
              border: "1px solid var(--subtle)",
            }}
          >
            <div style={{ flex: 1 }}>
              <input
                type="text"
                value={joinId}
                onChange={(e) => setJoinId(e.target.value.toUpperCase())}
                onKeyDown={(e) => {
                  if (e.key === "Enter" && joinId.trim()) {
                    navigate(`/editor/${joinId.trim()}`);
                  }
                }}
                placeholder="Paste session ID (e.g. ABC12345)"
                style={{
                  width: "100%",
                  padding: "10px 14px",
                  background: "var(--paper)",
                  border: "1px solid var(--subtle)",
                  borderRadius: "var(--r-sm)",
                  fontSize: "13px",
                  fontFamily: "var(--mono)",
                  color: "var(--ink)",
                  outline: "none",
                  letterSpacing: "0.05em",
                }}
              />
            </div>
            <Button
              onClick={() => {
                if (!joinId.trim()) return;
                navigate(`/editor/${joinId.trim()}`);
              }}
              disabled={!joinId.trim()}
              icon={
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none">
                  <path
                    d="M13 5l7 7-7 7M5 12h14"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              }
            >
              Join
            </Button>
          </div>
          <p
            style={{
              fontSize: "11px",
              color: "var(--muted)",
              marginTop: "8px",
              fontFamily: "var(--mono)",
            }}
          >
            Ask your collaborator to share their session ID or invite link
          </p>
        </div>

        {/* ── Saved programs ── */}
        <div className="anim-fade-up" style={{ animationDelay: "120ms" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              marginBottom: "14px",
            }}
          >
            <h2
              style={{
                fontSize: "12px",
                fontFamily: "var(--mono)",
                color: "var(--muted)",
                letterSpacing: "0.06em",
              }}
            >
              SAVED PROGRAMS
            </h2>
            {codes.length > 0 && (
              <span
                style={{
                  fontSize: "11px",
                  fontFamily: "var(--mono)",
                  color: "var(--muted)",
                }}
              >
                {codes.length} {codes.length === 1 ? "program" : "programs"}
              </span>
            )}
          </div>

          {/* Loading */}
          {loading && (
            <div
              style={{
                padding: "60px 0",
                display: "flex",
                justifyContent: "center",
                background: "var(--surface)",
                borderRadius: "var(--r-md)",
                border: "1px solid var(--subtle)",
              }}
            >
              <Loader size="md" text="Loading programs…" />
            </div>
          )}

          {/* Empty */}
          {!loading && codes.length === 0 && (
            <div
              style={{
                padding: "60px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: "14px",
                background: "var(--surface)",
                borderRadius: "var(--r-md)",
                border: "1px dashed var(--subtle)",
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: "48px",
                  height: "48px",
                  border: "1.5px dashed var(--subtle)",
                  borderRadius: "var(--r-sm)",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                  <path
                    d="M10 4v12M4 10h12"
                    stroke="var(--muted)"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                  />
                </svg>
              </div>
              <div>
                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 500,
                    color: "var(--ink)",
                    marginBottom: "4px",
                  }}
                >
                  Nothing saved yet
                </p>
                <p style={{ fontSize: "13px", color: "var(--mid)" }}>
                  Run some code and save your first program
                </p>
              </div>
              <Button
                variant="secondary"
                size="sm"
                onClick={() => navigate(`/editor/${generateSessionId()}`)}
              >
                Open editor
              </Button>
            </div>
          )}

          {/* Cards */}
          {!loading && codes.length > 0 && (
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))",
                gap: "12px",
              }}
            >
              {codes.map((code) => {
                const lc = LANG_COLOR[code.language] ?? DEFAULT_LANG;
                return (
                  <div
                    key={code.id}
                    style={{
                      background: "var(--paper)",
                      border: "1px solid var(--subtle)",
                      borderRadius: "var(--r-md)",
                      padding: "18px",
                      display: "flex",
                      flexDirection: "column",
                      gap: "12px",
                      transition: "all var(--t-fast)",
                    }}
                    onMouseEnter={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow =
                        "var(--sh-md)";
                      (e.currentTarget as HTMLElement).style.transform =
                        "translateY(-2px)";
                    }}
                    onMouseLeave={(e) => {
                      (e.currentTarget as HTMLElement).style.boxShadow = "none";
                      (e.currentTarget as HTMLElement).style.transform = "none";
                    }}
                  >
                    {/* Header */}
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-start",
                        gap: "8px",
                      }}
                    >
                      <h3
                        style={{
                          fontSize: "14px",
                          fontWeight: 500,
                          color: "var(--ink)",
                          letterSpacing: "-0.01em",
                          overflow: "hidden",
                          textOverflow: "ellipsis",
                          whiteSpace: "nowrap",
                          flex: 1,
                        }}
                      >
                        {code.title}
                      </h3>
                      <span
                        style={{
                          flexShrink: 0,
                          fontFamily: "var(--mono)",
                          fontSize: "10px",
                          padding: "3px 8px",
                          borderRadius: "99px",
                          background: lc.bg,
                          color: lc.fg,
                        }}
                      >
                        {code.language}
                      </span>
                    </div>

                    {/* Code preview */}
                    <pre
                      style={{
                        fontFamily: "var(--mono)",
                        fontSize: "11px",
                        padding: "10px 12px",
                        background: "var(--surface)",
                        borderRadius: "var(--r-xs)",
                        color: "var(--muted)",
                        overflow: "hidden",
                        maxHeight: "64px",
                        lineHeight: 1.6,
                        border: "1px solid var(--subtle)",
                      }}
                    >
                      {code.code.slice(0, 100)}
                    </pre>

                    {/* Footer */}
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginTop: "auto",
                      }}
                    >
                      <span
                        style={{
                          fontSize: "11px",
                          fontFamily: "var(--mono)",
                          color: "var(--muted)",
                        }}
                      >
                        {timeAgo(code.updatedAt ?? code.updated_at ?? "")}
                      </span>
                      <div style={{ display: "flex", gap: "6px" }}>
                        <Button
                          size="xs"
                          variant="secondary"
                          onClick={() => navigate(`/editor/code/${code.id}`)}
                        >
                          Open
                        </Button>
                        <Button
                          size="xs"
                          variant="danger"
                          onClick={() => setDeleteTarget(code)}
                        >
                          Delete
                        </Button>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Delete modal */}
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete program"
        footer={
          <>
            <Button
              variant="secondary"
              onClick={() => setDeleteTarget(null)}
              disabled={deleting}
            >
              Cancel
            </Button>
            <Button
              variant="danger"
              onClick={handleDelete}
              isLoading={deleting}
            >
              Delete
            </Button>
          </>
        }
      >
        <p style={{ fontSize: "14px", color: "var(--mid)", lineHeight: 1.6 }}>
          Delete{" "}
          <strong style={{ color: "var(--ink)", fontWeight: 500 }}>
            "{deleteTarget?.title}"
          </strong>
          ? This can't be undone.
        </p>
      </Modal>
    </div>
  );
};

export default Dashboard;
