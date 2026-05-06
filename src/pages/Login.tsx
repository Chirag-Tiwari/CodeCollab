import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import useAuth from "../hooks/useAuth";
import { ROUTES } from "../utils/constants";

const Schema = Yup.object({
  email: Yup.string().email("Enter a valid email").required("Required"),
  password: Yup.string().min(6, "At least 6 characters").required("Required"),
});

type FieldName = "email" | "password";

const Login = () => {
  const { login, isLoading, error, isLoggedIn, clearError } = useAuth();
  const navigate = useNavigate();
  const [showPass, setShowPass] = useState(false);

  useEffect(() => {
    if (isLoggedIn) navigate(ROUTES.DASHBOARD);
  }, [isLoggedIn]);
  useEffect(
    () => () => {
      clearError();
    },
    []
  );

  const formik = useFormik({
    initialValues: { email: "", password: "" },
    validationSchema: Schema,
    onSubmit: (values) => login(values),
  });

  const fieldStyle = (name: FieldName): React.CSSProperties => {
    const err = formik.touched[name] && formik.errors[name];
    return {
      width: "100%",
      height: "42px",
      padding: "0 14px",
      background: "var(--surface)",
      border: `1.5px solid ${err ? "var(--bad)" : "var(--subtle)"}`,
      borderRadius: "var(--r-sm)",
      fontSize: "14px",
      fontFamily: "var(--sans)",
      color: "var(--ink)",
      outline: "none",
      transition: "border-color var(--t-fast), box-shadow var(--t-fast)",
    };
  };

  return (
    <div
      style={{
        minHeight: "100svh",
        display: "flex",
        background: "var(--paper)",
      }}
    >
      {/* Left decorative panel */}
      <div
        className="auth-panel-left"
        style={{
          flex: "0 0 42%",
          background: "var(--ink)",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "48px",
          position: "relative",
          overflow: "hidden",
        }}
      >
        <div
          style={{
            position: "absolute",
            bottom: "-100px",
            right: "-80px",
            width: "320px",
            height: "320px",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.15) 0%, transparent 70%)",
            pointerEvents: "none",
          }}
        />

        <div style={{ display: "flex", alignItems: "center", gap: "10px" }}>
          <svg width="32" height="32" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="8" fill="var(--fire)" />
            <path
              d="M8 10L14 7L20 10V18L14 21L8 18Z"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="2" fill="white" />
          </svg>
          <span
            style={{
              fontFamily: "var(--serif)",
              fontSize: "18px",
              color: "#fafafa",
              letterSpacing: "-0.03em",
            }}
          >
            CodeCollab
          </span>
        </div>

        <div>
          <p
            style={{
              fontFamily: "var(--serif)",
              fontSize: "22px",
              color: "#fafafa",
              lineHeight: 1.4,
              letterSpacing: "-0.03em",
              marginBottom: "20px",
            }}
          >
            "The best way to learn programming is to write programs."
          </p>
          <p
            style={{
              fontSize: "12px",
              color: "#52525b",
              fontFamily: "var(--mono)",
            }}
          >
            — Dennis Ritchie
          </p>
          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            {[80, 60, 95, 45, 70].map((w, i) => (
              <div
                key={i}
                style={{
                  height: "6px",
                  borderRadius: "99px",
                  width: `${w}%`,
                  background:
                    i === 2 ? "rgba(249,115,22,0.3)" : "rgba(255,255,255,0.06)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 24px",
        }}
      >
        <div
          className="anim-fade-up"
          style={{ width: "100%", maxWidth: "360px" }}
        >
          {/* Back to home */}
          <button
            onClick={() => navigate(ROUTES.HOME)}
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: "6px",
              background: "none",
              border: "none",
              color: "var(--muted)",
              cursor: "pointer",
              fontSize: "12px",
              fontFamily: "var(--sans)",
              padding: "4px 0",
              marginBottom: "32px",
              transition: "color var(--t-fast)",
            }}
            onMouseEnter={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--ink)")
            }
            onMouseLeave={(e) =>
              ((e.currentTarget as HTMLElement).style.color = "var(--muted)")
            }
          >
            <svg
              width="13"
              height="13"
              viewBox="0 0 13 13"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M8.5 10.5L4.5 6.5l4-4" />
            </svg>
            Back to home
          </button>

          <h1
            style={{
              fontFamily: "var(--serif)",
              fontSize: "28px",
              color: "var(--ink)",
              letterSpacing: "-0.04em",
              marginBottom: "6px",
            }}
          >
            Welcome back
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "var(--mid)",
              marginBottom: "32px",
            }}
          >
            Sign in to your CodeCollab account
          </p>

          {error && (
            <div
              style={{
                marginBottom: "20px",
                padding: "10px 14px",
                background: "var(--bad-dim)",
                border: "1px solid rgba(239,68,68,0.25)",
                borderRadius: "var(--r-sm)",
                fontSize: "13px",
                color: "var(--bad)",
                display: "flex",
                alignItems: "center",
                gap: "8px",
              }}
            >
              <span style={{ fontFamily: "var(--mono)", fontWeight: 700 }}>
                !
              </span>
              {error}
            </div>
          )}

          <form
            onSubmit={formik.handleSubmit}
            noValidate
            style={{ display: "flex", flexDirection: "column", gap: "18px" }}
          >
            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--ink-3)",
                  marginBottom: "7px",
                  letterSpacing: "-0.01em",
                }}
              >
                Email address
              </label>
              <input
                type="email"
                placeholder="you@example.com"
                autoComplete="email"
                style={fieldStyle("email")}
                onFocus={(e) => {
                  e.currentTarget.style.borderColor = formik.errors.email
                    ? "var(--bad)"
                    : "var(--fire)";
                  e.currentTarget.style.boxShadow = formik.errors.email
                    ? "0 0 0 3px rgba(239,68,68,0.1)"
                    : "0 0 0 3px rgba(249,115,22,0.1)";
                }}
                onBlur={(e) => {
                  e.currentTarget.style.borderColor =
                    formik.touched.email && formik.errors.email
                      ? "var(--bad)"
                      : "var(--subtle)";
                  e.currentTarget.style.boxShadow = "none";
                  formik.handleBlur(e);
                }}
                {...formik.getFieldProps("email")}
              />
              {formik.touched.email && formik.errors.email && (
                <p
                  style={{
                    fontSize: "11px",
                    color: "var(--bad)",
                    marginTop: "5px",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {formik.errors.email}
                </p>
              )}
            </div>

            <div>
              <label
                style={{
                  display: "block",
                  fontSize: "12px",
                  fontWeight: 500,
                  color: "var(--ink-3)",
                  marginBottom: "7px",
                  letterSpacing: "-0.01em",
                }}
              >
                Password
              </label>
              <div style={{ position: "relative" }}>
                <input
                  type={showPass ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="current-password"
                  style={{ ...fieldStyle("password"), paddingRight: "40px" }}
                  onFocus={(e) => {
                    e.currentTarget.style.borderColor = formik.errors.password
                      ? "var(--bad)"
                      : "var(--fire)";
                    e.currentTarget.style.boxShadow = formik.errors.password
                      ? "0 0 0 3px rgba(239,68,68,0.1)"
                      : "0 0 0 3px rgba(249,115,22,0.1)";
                  }}
                  onBlur={(e) => {
                    e.currentTarget.style.borderColor =
                      formik.touched.password && formik.errors.password
                        ? "var(--bad)"
                        : "var(--subtle)";
                    e.currentTarget.style.boxShadow = "none";
                    formik.handleBlur(e);
                  }}
                  {...formik.getFieldProps("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPass((p) => !p)}
                  style={{
                    position: "absolute",
                    right: "12px",
                    top: "50%",
                    transform: "translateY(-50%)",
                    background: "none",
                    border: "none",
                    color: "var(--muted)",
                    cursor: "pointer",
                    fontSize: "12px",
                    fontFamily: "var(--mono)",
                    padding: 0,
                    lineHeight: 1,
                  }}
                >
                  {showPass ? "hide" : "show"}
                </button>
              </div>
              {formik.touched.password && formik.errors.password && (
                <p
                  style={{
                    fontSize: "11px",
                    color: "var(--bad)",
                    marginTop: "5px",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {formik.errors.password}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              style={{
                width: "100%",
                height: "44px",
                background: "var(--fire)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--r-sm)",
                fontSize: "14px",
                fontWeight: 500,
                cursor: isLoading ? "not-allowed" : "pointer",
                opacity: isLoading ? 0.7 : 1,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                gap: "8px",
                transition: "all var(--t-fast)",
                fontFamily: "var(--sans)",
                marginTop: "4px",
              }}
              onMouseEnter={(e) => {
                if (!isLoading) {
                  (e.currentTarget as HTMLElement).style.filter =
                    "brightness(1.08)";
                  (e.currentTarget as HTMLElement).style.transform =
                    "translateY(-1px)";
                }
              }}
              onMouseLeave={(e) => {
                (e.currentTarget as HTMLElement).style.filter = "none";
                (e.currentTarget as HTMLElement).style.transform = "none";
              }}
            >
              {isLoading && (
                <span
                  style={{
                    width: "14px",
                    height: "14px",
                    border: "2px solid rgba(255,255,255,0.4)",
                    borderTopColor: "#fff",
                    borderRadius: "50%",
                    animation: "spin 0.7s linear infinite",
                  }}
                />
              )}
              {isLoading ? "Signing in…" : "Sign in"}
            </button>
          </form>

          <p
            style={{
              marginTop: "24px",
              fontSize: "13px",
              color: "var(--mid)",
              textAlign: "center",
            }}
          >
            No account?{" "}
            <Link
              to={ROUTES.REGISTER}
              style={{
                color: "var(--fire)",
                fontWeight: 500,
                textDecoration: "none",
              }}
            >
              Create one free →
            </Link>
          </p>
        </div>
      </div>

      <style>{`
        @media (max-width: 700px) { .auth-panel-left { display: none !important; } }
      `}</style>
    </div>
  );
};

export default Login;
