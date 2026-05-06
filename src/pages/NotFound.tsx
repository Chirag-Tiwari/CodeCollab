import { useNavigate } from "react-router-dom";
import { ROUTES } from "../utils/constants";

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        background: "var(--paper)",
        fontFamily: "var(--sans)",
        padding: "24px",
        flexDirection: "column",
        textAlign: "center",
        gap: "0",
      }}
    >
      {/* Giant 404 */}
      <div style={{ position: "relative", marginBottom: "8px" }}>
        <p
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(100px, 20vw, 180px)",
            color: "var(--surface)",
            lineHeight: 1,
            letterSpacing: "-0.06em",
            userSelect: "none",
            WebkitTextStroke: "1px var(--subtle)",
          }}
        >
          404
        </p>
        {/* Floating code snippet */}
        <div
          className="anim-scale-in"
          style={{
            position: "absolute",
            top: "50%",
            left: "50%",
            transform: "translate(-50%, -50%)",
            background: "#0e0e10",
            borderRadius: "var(--r-md)",
            border: "1px solid #27272a",
            padding: "14px 20px",
            boxShadow: "var(--sh-xl)",
            whiteSpace: "nowrap",
          }}
        >
          <pre
            style={{
              fontFamily: "var(--mono)",
              fontSize: "13px",
              lineHeight: 1.8,
              margin: 0,
            }}
          >
            <span style={{ color: "#f97316" }}>throw</span>
            <span style={{ color: "#d4d4d8" }}> </span>
            <span style={{ color: "#60a5fa" }}>NotFoundError</span>
            <span style={{ color: "#d4d4d8" }}>(</span>
            <span style={{ color: "#22c55e" }}>"page"</span>
            <span style={{ color: "#d4d4d8" }}>);</span>
            <span
              style={{
                display: "inline-block",
                width: "2px",
                height: "14px",
                background: "#f97316",
                marginLeft: "2px",
                animation: "pulse-dot 1s ease-in-out infinite",
                verticalAlign: "middle",
              }}
            />
          </pre>
        </div>
      </div>

      {/* Text */}
      <div className="anim-fade-up" style={{ animationDelay: "200ms" }}>
        <h1
          style={{
            fontFamily: "var(--serif)",
            fontSize: "clamp(22px, 3vw, 32px)",
            color: "var(--ink)",
            letterSpacing: "-0.04em",
            marginBottom: "10px",
          }}
        >
          This page doesn't exist.
        </h1>
        <p
          style={{
            fontSize: "15px",
            color: "var(--mid)",
            marginBottom: "36px",
            maxWidth: "340px",
          }}
        >
          Maybe a typo in the URL, or this session has expired. Either way —
          let's get you back.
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
            onClick={() => navigate(ROUTES.HOME)}
            style={{
              height: "42px",
              padding: "0 22px",
              background: "var(--fire)",
              color: "#fff",
              border: "none",
              borderRadius: "var(--r-sm)",
              fontSize: "14px",
              fontWeight: 500,
              cursor: "pointer",
              transition: "all var(--t-fast)",
              fontFamily: "var(--sans)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.filter =
                "brightness(1.08)";
              (e.currentTarget as HTMLElement).style.transform =
                "translateY(-1px)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.filter = "none";
              (e.currentTarget as HTMLElement).style.transform = "none";
            }}
          >
            Go home
          </button>
          <button
            onClick={() => navigate(-1)}
            style={{
              height: "42px",
              padding: "0 20px",
              background: "transparent",
              color: "var(--mid)",
              border: "1.5px solid var(--subtle)",
              borderRadius: "var(--r-sm)",
              fontSize: "14px",
              cursor: "pointer",
              transition: "all var(--t-fast)",
              fontFamily: "var(--sans)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--muted)";
              (e.currentTarget as HTMLElement).style.color = "var(--ink)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.borderColor =
                "var(--subtle)";
              (e.currentTarget as HTMLElement).style.color = "var(--mid)";
            }}
          >
            Go back
          </button>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
