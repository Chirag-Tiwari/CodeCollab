import { useEffect } from "react";
import { useSelector } from "react-redux";
import { selectToasts } from "../../store/toast/toast.selectors";
import useToast from "../../hooks/useToast";
import type { ToastType } from "../../utils/constants";

const config: Record<
  ToastType,
  { icon: string; color: string; bg: string; border: string }
> = {
  success: {
    icon: "✓",
    color: "var(--ok)",
    bg: "var(--ok-dim)",
    border: "rgba(34,197,94,0.25)",
  },
  error: {
    icon: "✕",
    color: "var(--bad)",
    bg: "var(--bad-dim)",
    border: "rgba(239,68,68,0.25)",
  },
  warning: {
    icon: "!",
    color: "var(--warn)",
    bg: "var(--warn-dim)",
    border: "rgba(234,179,8,0.25)",
  },
  info: {
    icon: "i",
    color: "var(--info)",
    bg: "var(--info-dim)",
    border: "rgba(59,130,246,0.25)",
  },
};

type ToastItemProps = {
  id: string;
  message: string;
  type: ToastType;
  duration?: number;
};

const ToastItem = ({ id, message, type, duration = 3500 }: ToastItemProps) => {
  const { dismiss } = useToast();
  const c = config[type];

  useEffect(() => {
    const t = setTimeout(() => dismiss(id), duration);
    return () => clearTimeout(t);
  }, [id, duration, dismiss]);

  return (
    <div
      className="anim-slide-right"
      style={{
        display: "flex",
        alignItems: "flex-start",
        gap: "10px",
        padding: "12px 14px",
        background: "var(--paper)",
        border: `1px solid ${c.border}`,
        borderRadius: "var(--r-md)",
        boxShadow: "var(--sh-md)",
        minWidth: "280px",
        maxWidth: "360px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Left accent bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          bottom: 0,
          width: "3px",
          background: c.color,
          borderRadius: "var(--r-md) 0 0 var(--r-md)",
        }}
      />

      {/* Icon */}
      <span
        style={{
          width: "20px",
          height: "20px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          borderRadius: "50%",
          background: c.bg,
          color: c.color,
          fontSize: "11px",
          fontWeight: 700,
          fontFamily: "var(--mono)",
          marginLeft: "6px",
        }}
      >
        {c.icon}
      </span>

      {/* Message */}
      <p
        style={{
          flex: 1,
          fontSize: "13px",
          color: "var(--ink)",
          lineHeight: 1.5,
          fontFamily: "var(--sans)",
          marginTop: "1px",
        }}
      >
        {message}
      </p>

      {/* Close */}
      <button
        onClick={() => dismiss(id)}
        style={{
          flexShrink: 0,
          width: "18px",
          height: "18px",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "none",
          border: "none",
          color: "var(--muted)",
          cursor: "pointer",
          fontSize: "12px",
          borderRadius: "4px",
          transition: "color var(--t-fast)",
        }}
        onMouseEnter={(e) =>
          ((e.currentTarget as HTMLElement).style.color = "var(--ink)")
        }
        onMouseLeave={(e) =>
          ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
        }
      >
        ✕
      </button>

      {/* Progress bar */}
      <div
        style={{
          position: "absolute",
          left: 0,
          bottom: 0,
          right: 0,
          height: "2px",
          background: c.color,
          opacity: 0.3,
          transformOrigin: "left",
          animation: `toast-timer ${duration}ms linear forwards`,
        }}
      />
    </div>
  );
};

const Toast = () => {
  const toasts = useSelector(selectToasts);
  if (!toasts.length) return null;

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        zIndex: 9999,
        display: "flex",
        flexDirection: "column",
        gap: "8px",
      }}
      aria-live="polite"
    >
      {toasts.map((t) => (
        <ToastItem key={t.id} {...t} />
      ))}
    </div>
  );
};

export default Toast;
