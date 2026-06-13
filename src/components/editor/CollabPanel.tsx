import type { CollabUser } from "../../store/collab/collab.slice";

const COLORS = [
  "#f97316",
  "#3b82f6",
  "#22c55e",
  "#a855f7",
  "#ef4444",
  "#06b6d4",
];

type CollabPanelProps = {
  sessionId: string;
  isConnected: boolean;
  users: CollabUser[];
  copiedText: string;
  onCopy: (text: string, label: string) => void;
  onClose?: () => void;
};

const CollabPanel = ({
  sessionId,
  isConnected,
  users,
  copiedText,
  onCopy,
  onClose,
}: CollabPanelProps) => {
  const sessionUrl = `${window.location.origin}/editor/${sessionId}`;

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
              background: isConnected ? "var(--ok)" : "var(--muted)",
              boxShadow: isConnected ? "0 0 6px var(--ok)" : "none",
            }}
          />
          <span
            style={{
              fontSize: "12px",
              fontWeight: 500,
              color: "var(--ink)",
            }}
          >
            {isConnected ? "Live Session" : "Connecting..."}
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
              padding: "2px 4px",
              borderRadius: "4px",
            }}
          >
            ✕
          </button>
        )}
      </div>

      {/* Session */}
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

        <button
          onClick={() => onCopy(sessionId, "Session ID")}
          style={{
            width: "100%",
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "7px 10px",
            background: "var(--surface)",
            borderRadius: "var(--r-sm)",
            border:
              copiedText === "Session ID"
                ? "1px solid var(--fire)"
                : "1px solid var(--subtle)",
            cursor: "pointer",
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
              textAlign: "left",
            }}
          >
            {sessionId}
          </code>

          <span
            style={{
              fontSize: "11px",
              color: "var(--muted)",
            }}
          >
            {copiedText === "Session ID" ? "✓" : "⎘"}
          </span>
        </button>
      </div>

      {/* Users */}
      <div
        style={{
          flex: 1,
          padding: "12px 14px",
          overflowY: "auto",
        }}
      >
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

        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: "4px",
          }}
        >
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

            <div style={{ flex: 1 }}>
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
              }}
            />
          </div>

          {/* Remote Users */}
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
                    boxShadow: `0 0 5px ${c}`,
                  }}
                />
              </div>
            );
          })}
        </div>
      </div>

      {/* Footer */}
      <div
        style={{
          padding: "12px 14px",
          borderTop: "1px solid var(--surface)",
        }}
      >
        <button
          onClick={() => onCopy(sessionUrl, "Invite Link")}
          style={{
            width: "100%",
            padding: "9px",
            background:
              copiedText === "Invite Link"
                ? "rgba(249,115,22,0.18)"
                : "var(--fire-dim)",
            border: "1px solid var(--fire-mid)",
            borderRadius: "var(--r-sm)",
            fontSize: "12px",
            fontWeight: 500,
            color: "var(--fire)",
            cursor: "pointer",
            fontFamily: "var(--sans)",
          }}
        >
          {copiedText === "Invite Link" ? "✓ Link Copied!" : "Copy invite link"}
        </button>
      </div>
    </div>
  );
};

export default CollabPanel;
