import { useEffect } from "react";
import useCollaboration from "../../hooks/useCollaboration";

const COLORS = [
  "#f97316",
  "#3b82f6",
  "#22c55e",
  "#a855f7",
  "#ef4444",
  "#06b6d4",
];

type CollabPanelProps = { sessionId: string; onClose?: () => void };

const CollabPanel = ({ sessionId, onClose }: CollabPanelProps) => {
  const { isConnected, isJoining, users, error, joinSession, leave } =
    useCollaboration();

  useEffect(() => {
    joinSession(sessionId);
    return () => {
      leave();
    };
  }, [sessionId]);

  const copyLink = () =>
    navigator.clipboard.writeText(
      `${window.location.origin}/editor/${sessionId}`
    );

  const statusColor = isConnected
    ? "var(--ok)"
    : isJoining
    ? "var(--warn)"
    : "var(--muted)";
  const statusLabel = isJoining
    ? "Connecting…"
    : isConnected
    ? "Live"
    : "Offline";

  return (
    <div
      style={{
        width: "220px",
        flexShrink: 0,
        display: "flex",
        flexDirection: "column",
        background: "var(--paper)",
        borderLeft: "1px solid var(--surface)",
        fontFamily: "var(--sans)",
        height: "100%",
      }}
    >
      {/* Header */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "12px 14px",
          borderBottom: "1px solid var(--surface)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "7px" }}>
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              background: statusColor,
              boxShadow: isConnected ? `0 0 6px ${statusColor}` : "none",
              flexShrink: 0,
              animation: isConnected
                ? "pulse-dot 2s ease-in-out infinite"
                : "none",
            }}
          />
          <span
            style={{ fontSize: "12px", fontWeight: 500, color: "var(--ink)" }}
          >
            {statusLabel}
          </span>
        </div>
        {onClose && (
          <button
            onClick={onClose}
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              fontSize: "14px",
              lineHeight: 1,
              padding: "2px 4px",
              borderRadius: "4px",
              transition: "all var(--t-fast)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "var(--surface)";
              (e.currentTarget as HTMLElement).style.color = "var(--ink)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "none";
              (e.currentTarget as HTMLElement).style.color = "var(--muted)";
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Session ID */}
      <div
        style={{
          padding: "12px 14px",
          borderBottom: "1px solid var(--surface)",
        }}
      >
        <p
          style={{
            fontSize: "10px",
            fontFamily: "var(--mono)",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            marginBottom: "7px",
          }}
        >
          SESSION
        </p>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "7px 10px",
            background: "var(--surface)",
            borderRadius: "var(--r-sm)",
            border: "1px solid var(--subtle)",
          }}
        >
          <code
            style={{
              fontFamily: "var(--mono)",
              fontSize: "10px",
              color: "var(--fire)",
              flex: 1,
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {sessionId}
          </code>
          <button
            onClick={copyLink}
            title="Copy link"
            style={{
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              padding: "2px",
              borderRadius: "3px",
              display: "flex",
              alignItems: "center",
              transition: "color var(--t-fast)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--fire)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
            }
          >
            <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
              <rect
                x="4"
                y="4"
                width="8"
                height="8"
                rx="1.5"
                stroke="currentColor"
                strokeWidth="1.3"
              />
              <path
                d="M3 9H2a1 1 0 0 1-1-1V2a1 1 0 0 1 1-1h6a1 1 0 0 1 1 1v1"
                stroke="currentColor"
                strokeWidth="1.3"
                strokeLinecap="round"
              />
            </svg>
          </button>
        </div>
      </div>

      {/* Online users */}
      <div style={{ flex: 1, padding: "12px 14px", overflowY: "auto" }}>
        <p
          style={{
            fontSize: "10px",
            fontFamily: "var(--mono)",
            color: "var(--muted)",
            letterSpacing: "0.06em",
            marginBottom: "10px",
          }}
        >
          ONLINE ({users.length + 1})
        </p>

        <div style={{ display: "flex", flexDirection: "column", gap: "4px" }}>
          {/* You */}
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "9px",
              padding: "7px 9px",
              background: "var(--fire-dim)",
              borderRadius: "var(--r-sm)",
            }}
          >
            <div
              style={{
                width: "26px",
                height: "26px",
                borderRadius: "50%",
                background: "var(--fire-mid)",
                flexShrink: 0,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "11px",
                fontWeight: 600,
                color: "var(--fire)",
              }}
            >
              Y
            </div>
            <div style={{ flex: 1, overflow: "hidden" }}>
              <p
                style={{
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--ink)",
                }}
              >
                You
              </p>
              <p
                style={{
                  fontSize: "10px",
                  color: "var(--muted)",
                  fontFamily: "var(--mono)",
                }}
              >
                owner
              </p>
            </div>
            <span
              style={{
                width: "6px",
                height: "6px",
                borderRadius: "50%",
                background: "var(--fire)",
                flexShrink: 0,
              }}
            />
          </div>

          {/* Remote users */}
          {users.map((u, i) => {
            const c = COLORS[i % COLORS.length];
            return (
              <div
                key={u.id}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "9px",
                  padding: "7px 9px",
                  background: "var(--surface)",
                  borderRadius: "var(--r-sm)",
                }}
              >
                <div
                  style={{
                    width: "26px",
                    height: "26px",
                    borderRadius: "50%",
                    background: `${c}18`,
                    flexShrink: 0,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: c,
                  }}
                >
                  {u.username.charAt(0).toUpperCase()}
                </div>
                <p
                  style={{
                    fontSize: "12px",
                    color: "var(--ink)",
                    flex: 1,
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {u.username}
                </p>
                <span
                  style={{
                    width: "6px",
                    height: "6px",
                    borderRadius: "50%",
                    background: c,
                    flexShrink: 0,
                    boxShadow: `0 0 5px ${c}`,
                  }}
                />
              </div>
            );
          })}
        </div>

        {error && (
          <div
            style={{
              marginTop: "12px",
              padding: "8px 10px",
              background: "var(--bad-dim)",
              borderRadius: "var(--r-sm)",
              fontSize: "11px",
              color: "var(--bad)",
              border: "1px solid rgba(239,68,68,0.2)",
            }}
          >
            {error}
          </div>
        )}
      </div>

      {/* Invite button */}
      <div
        style={{ padding: "12px 14px", borderTop: "1px solid var(--surface)" }}
      >
        <button
          onClick={copyLink}
          style={{
            width: "100%",
            padding: "9px",
            background: "var(--fire-dim)",
            border: "1px solid var(--fire-mid)",
            borderRadius: "var(--r-sm)",
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--fire)",
            cursor: "pointer",
            transition: "all var(--t-fast)",
            fontFamily: "var(--sans)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            gap: "6px",
          }}
          onMouseEnter={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "rgba(249,115,22,0.18)")
          }
          onMouseLeave={(e) =>
            ((e.currentTarget as HTMLElement).style.background =
              "var(--fire-dim)")
          }
        >
          <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
            <path
              d="M1 6.5C1 3.46 3.46 1 6.5 1S12 3.46 12 6.5 9.54 12 6.5 12"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
            />
            <path
              d="M9 6.5H4M4 4.5l-2 2 2 2"
              stroke="currentColor"
              strokeWidth="1.3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
          Copy invite link
        </button>
      </div>
    </div>
  );
};

export default CollabPanel;
