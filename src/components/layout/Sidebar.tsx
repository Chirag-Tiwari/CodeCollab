import { useNavigate, useLocation } from "react-router-dom";
import { ROUTES } from "../../utils/constants";
import useAuth from "../../hooks/useAuth";
import { generateSessionId } from "../../utils/helpers";

type SidebarProps = { isOpen: boolean; onClose?: () => void };

const NAV = [
  {
    label: "Dashboard",
    route: ROUTES.DASHBOARD,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <rect
          x="1"
          y="1"
          width="6"
          height="6"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect
          x="9"
          y="1"
          width="6"
          height="6"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect
          x="1"
          y="9"
          width="6"
          height="6"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <rect
          x="9"
          y="9"
          width="6"
          height="6"
          rx="1.5"
          stroke="currentColor"
          strokeWidth="1.4"
        />
      </svg>
    ),
  },
  {
    label: "New session",
    route: ROUTES.EDITOR,
    icon: (
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
        <path
          d="M2 4h12M2 8h8M2 12h5"
          stroke="currentColor"
          strokeWidth="1.4"
          strokeLinecap="round"
        />
      </svg>
    ),
  },
];

const Sidebar = ({ isOpen, onClose }: SidebarProps) => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user } = useAuth();

  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div
          style={{
            position: "fixed",
            inset: 0,
            zIndex: 300,
            background: "rgba(0,0,0,0.25)",
            backdropFilter: "blur(3px)",
          }}
          className="anim-fade-in"
          onClick={onClose}
        />
      )}

      <aside
        style={{
          position: "fixed",
          top: 0,
          left: 0,
          height: "100dvh",
          width: "240px",
          zIndex: 400,
          background: "var(--paper)",
          borderRight: "1px solid var(--surface)",
          paddingTop: "var(--nav-h)",
          display: "flex",
          flexDirection: "column",
          transform: isOpen ? "translateX(0)" : "translateX(-100%)",
          transition: "transform 300ms cubic-bezier(0.4,0,0.2,1)",
          fontFamily: "var(--sans)",
        }}
      >
        {/* Nav */}
        <nav
          style={{
            flex: 1,
            padding: "12px 10px",
            display: "flex",
            flexDirection: "column",
            gap: "2px",
          }}
        >
          {NAV.map((item) => {
            const active = location.pathname === item.route;
            return (
              <button
                key={item.route}
                onClick={() => {
                  navigate(item.route);
                  onClose?.();
                }}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "10px",
                  padding: "8px 12px",
                  borderRadius: "var(--r-sm)",
                  background: active ? "var(--fire-dim)" : "transparent",
                  border: "none",
                  color: active ? "var(--fire)" : "var(--mid)",
                  fontSize: "13px",
                  fontWeight: active ? 500 : 400,
                  cursor: "pointer",
                  transition: "all var(--t-fast)",
                  textAlign: "left",
                  width: "100%",
                  fontFamily: "var(--sans)",
                }}
                onMouseEnter={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background =
                      "var(--surface)";
                    (e.currentTarget as HTMLElement).style.color = "var(--ink)";
                  }
                }}
                onMouseLeave={(e) => {
                  if (!active) {
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                    (e.currentTarget as HTMLElement).style.color = "var(--mid)";
                  }
                }}
              >
                <span
                  style={{
                    color: active ? "var(--fire)" : "currentColor",
                    flexShrink: 0,
                  }}
                >
                  {item.icon}
                </span>
                {item.label}
                {active && (
                  <span
                    style={{
                      marginLeft: "auto",
                      width: "5px",
                      height: "5px",
                      borderRadius: "50%",
                      background: "var(--fire)",
                    }}
                  />
                )}
              </button>
            );
          })}
        </nav>

        {/* User card */}
        <div
          style={{
            margin: "10px",
            padding: "10px 12px",
            borderRadius: "var(--r-md)",
            background: "var(--surface)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
          }}
        >
          <div
            style={{
              width: "30px",
              height: "30px",
              borderRadius: "50%",
              background: "var(--fire-dim)",
              border: "1.5px solid var(--fire-mid)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontSize: "12px",
              fontWeight: 600,
              color: "var(--fire)",
              flexShrink: 0,
            }}
          >
            {user?.username?.charAt(0).toUpperCase()}
          </div>
          <div style={{ overflow: "hidden" }}>
            <p
              style={{
                fontSize: "13px",
                fontWeight: 500,
                color: "var(--ink)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {user?.username}
            </p>
            <p
              style={{
                fontSize: "11px",
                color: "var(--mid)",
                fontFamily: "var(--mono)",
              }}
            >
              {user?.role}
            </p>
          </div>
        </div>
      </aside>
    </>
  );
};

export default Sidebar;
