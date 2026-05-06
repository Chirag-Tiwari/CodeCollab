import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import useAuth from "../../hooks/useAuth";
import { ROUTES, APP_NAME } from "../../utils/constants";
import { generateSessionId } from "../../utils/helpers";
import Button from "../common/Button";

const Logo = () => (
  <svg width="28" height="28" viewBox="0 0 28 28" fill="none">
    <rect width="28" height="28" rx="8" fill="var(--fire)" />
    <path
      d="M8 10 L14 7 L20 10 L20 18 L14 21 L8 18 Z"
      fill="none"
      stroke="white"
      strokeWidth="1.5"
      strokeLinejoin="round"
    />
    <circle cx="14" cy="14" r="2" fill="white" />
  </svg>
);

const Navbar = () => {
  const { user, isLoggedIn, logout } = useAuth();
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false);

  const handleLogout = () => {
    logout();
    setMenuOpen(false);
    navigate(ROUTES.LOGIN);
  };

  return (
    <nav
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        right: 0,
        zIndex: 500,
        height: "var(--nav-h)",
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 20px",
        background: "var(--paper)",
        borderBottom: "1px solid var(--surface)",
        backdropFilter: "blur(12px)",
        fontFamily: "var(--sans)",
      }}
    >
      {/* Logo */}
      <Link
        to={isLoggedIn ? ROUTES.DASHBOARD : ROUTES.HOME}
        style={{ display: "flex", alignItems: "center", gap: "10px" }}
      >
        <Logo />
        <span
          style={{
            fontFamily: "var(--serif)",
            fontSize: "17px",
            color: "var(--ink)",
            letterSpacing: "-0.03em",
          }}
        >
          {APP_NAME}
        </span>
      </Link>

      {/* Center nav */}
      <div style={{ display: "flex", alignItems: "center", gap: "4px" }}>
        {[{ label: "Explore", route: "/explore" }].map((item) => (
          <button
            key={item.route}
            onClick={() => navigate(item.route)}
            style={{
              padding: "5px 12px",
              height: "30px",
              background: "none",
              border: "none",
              color: "var(--mid)",
              fontSize: "13px",
              cursor: "pointer",
              borderRadius: "var(--r-sm)",
              transition: "all var(--t-fast)",
              fontFamily: "var(--sans)",
            }}
            onMouseEnter={(e) => {
              (e.currentTarget as HTMLElement).style.background =
                "var(--surface)";
              (e.currentTarget as HTMLElement).style.color = "var(--ink)";
            }}
            onMouseLeave={(e) => {
              (e.currentTarget as HTMLElement).style.background = "none";
              (e.currentTarget as HTMLElement).style.color = "var(--mid)";
            }}
          >
            {item.label}
          </button>
        ))}
      </div>

      {/* Right side */}
      <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
        {isLoggedIn ? (
          <>
            {/* New session */}
            <Button
              size="sm"
              onClick={() => navigate(`/editor/${generateSessionId()}`)}
              icon={
                <svg width="13" height="13" viewBox="0 0 13 13" fill="none">
                  <path
                    d="M6.5 2v9M2 6.5h9"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                </svg>
              }
            >
              New session
            </Button>

            {/* User avatar menu */}
            <div style={{ position: "relative" }}>
              <button
                onClick={() => setMenuOpen((p) => !p)}
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: "7px",
                  padding: "5px 10px 5px 6px",
                  background: menuOpen ? "var(--surface)" : "transparent",
                  border: "1px solid var(--subtle)",
                  borderRadius: "var(--r-sm)",
                  cursor: "pointer",
                  transition: "all var(--t-fast)",
                  color: "var(--ink)",
                }}
                onMouseEnter={(e) =>
                  ((e.currentTarget as HTMLElement).style.background =
                    "var(--surface)")
                }
                onMouseLeave={(e) => {
                  if (!menuOpen)
                    (e.currentTarget as HTMLElement).style.background =
                      "transparent";
                }}
              >
                {/* Avatar */}
                <div
                  style={{
                    width: "24px",
                    height: "24px",
                    borderRadius: "50%",
                    background: "var(--fire-dim)",
                    border: "1.5px solid var(--fire-mid)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "11px",
                    fontWeight: 600,
                    color: "var(--fire)",
                    letterSpacing: 0,
                  }}
                >
                  {user?.username?.charAt(0).toUpperCase()}
                </div>
                <span
                  style={{
                    fontSize: "13px",
                    color: "var(--ink-3)",
                    maxWidth: "100px",
                    overflow: "hidden",
                    textOverflow: "ellipsis",
                    whiteSpace: "nowrap",
                  }}
                >
                  {user?.username}
                </span>
                <svg
                  width="11"
                  height="11"
                  viewBox="0 0 11 11"
                  fill="none"
                  style={{
                    color: "var(--mid)",
                    transform: menuOpen ? "rotate(180deg)" : "none",
                    transition: "transform var(--t-fast)",
                  }}
                >
                  <path
                    d="M2 4l3.5 3.5L9 4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </button>

              {menuOpen && (
                <div
                  className="anim-scale-in"
                  style={{
                    position: "absolute",
                    right: 0,
                    top: "calc(100% + 6px)",
                    width: "200px",
                    background: "var(--paper)",
                    border: "1px solid var(--subtle)",
                    borderRadius: "var(--r-md)",
                    boxShadow: "var(--sh-lg)",
                    overflow: "hidden",
                    zIndex: 600,
                  }}
                >
                  {/* User info */}
                  <div
                    style={{
                      padding: "12px 14px",
                      borderBottom: "1px solid var(--surface)",
                    }}
                  >
                    <p
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "var(--ink)",
                      }}
                    >
                      {user?.username}
                    </p>
                    <p
                      style={{
                        fontSize: "11px",
                        color: "var(--mid)",
                        marginTop: "2px",
                        fontFamily: "var(--mono)",
                        overflow: "hidden",
                        textOverflow: "ellipsis",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {user?.email}
                    </p>
                  </div>

                  {/* Nav items */}
                  {[
                    { label: "Dashboard", route: ROUTES.DASHBOARD },
                    {
                      label: "New session",
                      route: `/editor/${generateSessionId()}`,
                    },
                  ].map((item) => (
                    <button
                      key={item.label}
                      onClick={() => {
                        navigate(item.route);
                        setMenuOpen(false);
                      }}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        padding: "9px 14px",
                        background: "none",
                        border: "none",
                        fontSize: "13px",
                        color: "var(--ink-3)",
                        cursor: "pointer",
                        transition: "background var(--t-fast)",
                        fontFamily: "var(--sans)",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "var(--surface)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "none")
                      }
                    >
                      {item.label}
                    </button>
                  ))}

                  <div style={{ borderTop: "1px solid var(--surface)" }}>
                    <button
                      onClick={handleLogout}
                      style={{
                        display: "block",
                        width: "100%",
                        textAlign: "left",
                        padding: "9px 14px",
                        background: "none",
                        border: "none",
                        fontSize: "13px",
                        color: "var(--bad)",
                        cursor: "pointer",
                        transition: "background var(--t-fast)",
                        fontFamily: "var(--sans)",
                      }}
                      onMouseEnter={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "var(--bad-dim)")
                      }
                      onMouseLeave={(e) =>
                        ((e.currentTarget as HTMLElement).style.background =
                          "none")
                      }
                    >
                      Sign out
                    </button>
                  </div>
                </div>
              )}
            </div>
          </>
        ) : (
          <>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate(ROUTES.LOGIN)}
            >
              Sign in
            </Button>
            <Button size="sm" onClick={() => navigate(ROUTES.REGISTER)}>
              Get started
            </Button>
          </>
        )}
      </div>
    </nav>
  );
};

export default Navbar;
