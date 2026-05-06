import React from "react";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "xs" | "sm" | "md" | "lg";

type ButtonProps = {
  children?: React.ReactNode;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
  variant?: Variant;
  size?: Size;
  disabled?: boolean;
  fullWidth?: boolean;
  isLoading?: boolean;
  icon?: React.ReactNode;
  iconRight?: React.ReactNode;
  className?: string;
  title?: string;
};

const styles: Record<Variant, React.CSSProperties> = {
  primary: {
    background: "var(--fire)",
    color: "#fff",
    border: "1.5px solid var(--fire)",
  },
  secondary: {
    background: "var(--surface)",
    color: "var(--ink)",
    border: "1.5px solid var(--subtle)",
  },
  ghost: {
    background: "transparent",
    color: "var(--mid)",
    border: "1.5px solid transparent",
  },
  danger: {
    background: "var(--bad-dim)",
    color: "var(--bad)",
    border: "1.5px solid var(--bad)",
  },
  outline: {
    background: "transparent",
    color: "var(--ink)",
    border: "1.5px solid var(--subtle)",
  },
};

const hovers: Record<Variant, React.CSSProperties> = {
  primary: { filter: "brightness(1.1)", boxShadow: "var(--fire-glow)" },
  secondary: { background: "var(--subtle)", borderColor: "var(--muted)" },
  ghost: { background: "var(--surface)", color: "var(--ink)" },
  danger: { background: "rgba(239,68,68,0.18)" },
  outline: { background: "var(--surface)" },
};

const sizes: Record<
  Size,
  { padding: string; height: string; fontSize: string; gap: string }
> = {
  xs: { padding: "0 8px", height: "26px", fontSize: "11px", gap: "4px" },
  sm: { padding: "0 12px", height: "32px", fontSize: "13px", gap: "5px" },
  md: { padding: "0 16px", height: "38px", fontSize: "14px", gap: "6px" },
  lg: { padding: "0 22px", height: "46px", fontSize: "15px", gap: "7px" },
};

const Button = ({
  children,
  onClick,
  type = "button",
  variant = "primary",
  size = "md",
  disabled = false,
  fullWidth = false,
  isLoading = false,
  icon,
  iconRight,
  className = "",
  title,
}: ButtonProps) => {
  const s = sizes[size];
  const [hovered, setHovered] = React.useState(false);

  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    justifyContent: "center",
    gap: s.gap,
    height: s.height,
    padding: s.padding,
    fontSize: s.fontSize,
    fontFamily: "var(--sans)",
    fontWeight: 500,
    letterSpacing: "-0.01em",
    borderRadius: "var(--r-sm)",
    cursor: disabled || isLoading ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    transition: "all var(--t-fast)",
    whiteSpace: "nowrap",
    width: fullWidth ? "100%" : undefined,
    ...styles[variant],
    ...(hovered && !disabled && !isLoading ? hovers[variant] : {}),
    transform: hovered && !disabled && !isLoading ? "translateY(-1px)" : "none",
  };

  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled || isLoading}
      title={title}
      className={className}
      style={base}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
    >
      {isLoading ? (
        <>
          <span
            style={{
              width: "13px",
              height: "13px",
              border: "2px solid currentColor",
              borderTopColor: "transparent",
              borderRadius: "50%",
              animation: "spin 0.7s linear infinite",
              flexShrink: 0,
            }}
          />
          <span style={{ opacity: 0.7 }}>Loading</span>
        </>
      ) : (
        <>
          {icon && (
            <span style={{ display: "flex", flexShrink: 0 }}>{icon}</span>
          )}
          {children}
          {iconRight && (
            <span style={{ display: "flex", flexShrink: 0 }}>{iconRight}</span>
          )}
        </>
      )}
    </button>
  );
};

export default Button;
