type LoaderSize = "sm" | "md" | "lg";

type LoaderProps = {
  size?: LoaderSize;
  fullScreen?: boolean;
  text?: string;
};

const dims: Record<LoaderSize, number> = { sm: 16, md: 24, lg: 36 };

const Loader = ({ size = "md", fullScreen = false, text }: LoaderProps) => {
  const d = dims[size];

  const spinner = (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: "12px",
      }}
    >
      {/* Segmented arc spinner */}
      <svg width={d} height={d} viewBox="0 0 24 24" fill="none">
        <circle cx="12" cy="12" r="9" stroke="var(--subtle)" strokeWidth="2" />
        <path
          d="M12 3a9 9 0 0 1 9 9"
          stroke="var(--fire)"
          strokeWidth="2.5"
          strokeLinecap="round"
          style={{
            animation: "spin 0.75s linear infinite",
            transformOrigin: "12px 12px",
          }}
        />
      </svg>
      {text && (
        <p
          style={{
            fontFamily: "var(--mono)",
            fontSize: "11px",
            color: "var(--muted)",
            letterSpacing: "0.04em",
          }}
        >
          {text}
        </p>
      )}
    </div>
  );

  if (fullScreen) {
    return (
      <div
        style={{
          position: "fixed",
          inset: 0,
          zIndex: 9999,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "var(--paper)",
        }}
      >
        {spinner}
      </div>
    );
  }

  return spinner;
};

export default Loader;
