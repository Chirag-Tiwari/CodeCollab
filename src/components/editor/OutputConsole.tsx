import useEditor from "../../hooks/useEditor";

const OutputConsole = () => {
  const { result, isRunning, clearResult } = useEditor();

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        height: "100%",
        background: "var(--paper)",
        borderTop: "1px solid var(--surface)",
        fontFamily: "var(--mono)",
      }}
    >
      {/* Header bar */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "8px 14px",
          borderBottom: "1px solid var(--surface)",
          flexShrink: 0,
          background: "var(--surface)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
          <span
            style={{
              width: "7px",
              height: "7px",
              borderRadius: "50%",
              flexShrink: 0,
              background: isRunning
                ? "var(--warn)"
                : result?.isError
                ? "var(--bad)"
                : result
                ? "var(--ok)"
                : "var(--muted)",
              animation: isRunning
                ? "pulse-dot 1s ease-in-out infinite"
                : "none",
            }}
          />
          <span
            style={{
              fontSize: "11px",
              fontFamily: "var(--mono)",
              color: "var(--mid)",
              letterSpacing: "0.04em",
            }}
          >
            {isRunning ? "RUNNING" : result ? "OUTPUT" : "CONSOLE"}
          </span>
          {result && !isRunning && (
            <span
              style={{
                fontSize: "10px",
                fontFamily: "var(--mono)",
                padding: "1px 6px",
                borderRadius: "99px",
                background: result.isError ? "var(--bad-dim)" : "var(--ok-dim)",
                color: result.isError ? "var(--bad)" : "var(--ok)",
              }}
            >
              {result.isError ? "error" : "success"}
            </span>
          )}
        </div>
        {result && !isRunning && (
          <button
            onClick={clearResult}
            style={{
              background: "none",
              border: "none",
              fontSize: "11px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              cursor: "pointer",
              padding: "2px 6px",
              borderRadius: "4px",
              transition: "all var(--t-fast)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "var(--subtle)";
              (e.currentTarget as HTMLElement).style.color = "var(--ink)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "none";
              (e.currentTarget as HTMLElement).style.color = "var(--muted)";
            }}
          >
            clear
          </button>
        )}
      </div>

      {/* Body */}
      <div style={{ flex: 1, overflow: "auto", padding: "14px 16px" }}>
        {/* Running state */}
        {isRunning && (
          <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
            <span
              style={{
                width: "12px",
                height: "12px",
                border: "2px solid var(--subtle)",
                borderTopColor: "var(--fire)",
                borderRadius: "50%",
                animation: "spin 0.7s linear infinite",
                flexShrink: 0,
              }}
            />
            <span style={{ fontSize: "12px", color: "var(--mid)" }}>
              Executing…
            </span>
          </div>
        )}

        {/* Empty state */}
        {!isRunning && !result && (
          <p
            style={{ fontSize: "12px", color: "var(--muted)", lineHeight: 1.6 }}
          >
            Press{" "}
            <kbd
              style={{
                fontFamily: "var(--mono)",
                fontSize: "11px",
                padding: "1px 6px",
                background: "var(--surface)",
                borderRadius: "4px",
                border: "1px solid var(--subtle)",
                color: "var(--ink)",
              }}
            >
              Run
            </kbd>{" "}
            to execute your code and see the output here.
          </p>
        )}

        {/* Result */}
        {!isRunning && result && (
          <div
            style={{ display: "flex", flexDirection: "column", gap: "14px" }}
          >
            {result.output && (
              <div>
                <span
                  style={{
                    display: "block",
                    fontSize: "10px",
                    color: "var(--muted)",
                    letterSpacing: "0.06em",
                    marginBottom: "8px",
                  }}
                >
                  STDOUT
                </span>
                <pre
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.7,
                    color: "var(--ink)",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {result.output}
                </pre>
              </div>
            )}
            {result.error && (
              <div>
                <span
                  style={{
                    display: "block",
                    fontSize: "10px",
                    color: "var(--bad)",
                    letterSpacing: "0.06em",
                    marginBottom: "8px",
                  }}
                >
                  STDERR
                </span>
                <pre
                  style={{
                    fontSize: "12px",
                    lineHeight: 1.7,
                    color: "var(--bad)",
                    whiteSpace: "pre-wrap",
                    wordBreak: "break-word",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {result.error}
                </pre>
              </div>
            )}
            <div
              style={{
                paddingTop: "10px",
                borderTop: "1px solid var(--surface)",
                fontSize: "10px",
                color: "var(--muted)",
                letterSpacing: "0.04em",
              }}
            >
              {result.language} · exited ·{" "}
              {new Date(result.runAt).toLocaleTimeString()}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default OutputConsole;
