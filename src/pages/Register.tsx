import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useFormik } from "formik";
import * as Yup from "yup";
import useAuth from "../hooks/useAuth";
import { ROUTES } from "../utils/constants";

const Schema = Yup.object({
  username: Yup.string()
    .min(3, "Min 3 chars")
    .max(20, "Max 20 chars")
    .required("Required"),
  email: Yup.string().email("Invalid email").required("Required"),
  password: Yup.string()
    .min(6, "Min 6 chars")
    .matches(/[A-Z]/, "One uppercase letter")
    .matches(/[0-9]/, "One number")
    .required("Required"),
  confirm: Yup.string()
    .oneOf([Yup.ref("password")], "Passwords don't match")
    .required("Required"),
});

type FieldKey = "username" | "email" | "password" | "confirm";

const FIELDS: {
  name: FieldKey;
  label: string;
  type: string;
  placeholder: string;
  hint?: string;
}[] = [
  {
    name: "username",
    label: "Username",
    type: "text",
    placeholder: "johndoe",
    hint: "3–20 characters",
  },
  {
    name: "email",
    label: "Email address",
    type: "email",
    placeholder: "you@example.com",
  },
  {
    name: "password",
    label: "Password",
    type: "password",
    placeholder: "••••••••",
    hint: "Min 6 chars, 1 uppercase, 1 number",
  },
  {
    name: "confirm",
    label: "Confirm password",
    type: "password",
    placeholder: "••••••••",
  },
];

const Register = () => {
  const { register, isLoading, error, isLoggedIn, clearError } = useAuth();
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
    initialValues: { username: "", email: "", password: "", confirm: "" },
    validationSchema: Schema,
    onSubmit: ({ username, email, password }) =>
      register({ username, email, password }),
  });

  const fieldStyle = (name: FieldKey): React.CSSProperties => {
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
      {/* ── Left panel ── */}
      <div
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
        className="auth-panel-left"
      >
        <div
          style={{
            position: "absolute",
            top: "-80px",
            left: "-80px",
            width: "260px",
            height: "260px",
            background:
              "radial-gradient(circle, rgba(249,115,22,0.12) 0%, transparent 70%)",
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
          {/* Step indicator */}
          <div style={{ display: "flex", gap: "8px", marginBottom: "32px" }}>
            {["Account", "Profile", "Code"].map((s, i) => (
              <div
                key={s}
                style={{ display: "flex", alignItems: "center", gap: "6px" }}
              >
                <div
                  style={{
                    width: "22px",
                    height: "22px",
                    borderRadius: "50%",
                    background:
                      i === 0 ? "var(--fire)" : "rgba(255,255,255,0.08)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: "10px",
                    fontFamily: "var(--mono)",
                    color: i === 0 ? "#fff" : "#52525b",
                  }}
                >
                  {i + 1}
                </div>
                <span
                  style={{
                    fontSize: "11px",
                    color: i === 0 ? "#fafafa" : "#52525b",
                    fontFamily: "var(--mono)",
                  }}
                >
                  {s}
                </span>
              </div>
            ))}
          </div>

          <h2
            style={{
              fontFamily: "var(--serif)",
              fontSize: "22px",
              color: "#fafafa",
              lineHeight: 1.3,
              letterSpacing: "-0.03em",
              marginBottom: "12px",
            }}
          >
            Join thousands of developers coding smarter.
          </h2>
          <p style={{ fontSize: "13px", color: "#71717a", lineHeight: 1.6 }}>
            Free forever. No credit card. Start writing code in under 30
            seconds.
          </p>

          <div
            style={{
              marginTop: "32px",
              display: "flex",
              flexDirection: "column",
              gap: "6px",
            }}
          >
            {[70, 50, 85, 40, 65, 30].map((w, i) => (
              <div
                key={i}
                style={{
                  height: "5px",
                  borderRadius: "99px",
                  width: `${w}%`,
                  background:
                    i === 2
                      ? "rgba(249,115,22,0.25)"
                      : "rgba(255,255,255,0.05)",
                }}
              />
            ))}
          </div>
        </div>
      </div>

      {/* ── Right panel: form ── */}
      <div
        style={{
          flex: 1,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          padding: "48px 24px",
          overflowY: "auto",
        }}
      >
        <div
          className="anim-fade-up"
          style={{ width: "100%", maxWidth: "380px" }}
        >
          {/* ← Back to home */}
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
              marginBottom: "28px",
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
            Create account
          </h1>
          <p
            style={{
              fontSize: "14px",
              color: "var(--mid)",
              marginBottom: "32px",
            }}
          >
            Free forever · no credit card needed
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
            style={{ display: "flex", flexDirection: "column", gap: "16px" }}
          >
            {FIELDS.map(({ name, label, type, placeholder, hint }) => {
              const isPass = type === "password";
              return (
                <div key={name}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "7px",
                    }}
                  >
                    <label
                      style={{
                        fontSize: "12px",
                        fontWeight: 500,
                        color: "var(--ink-3)",
                        letterSpacing: "-0.01em",
                      }}
                    >
                      {label}
                    </label>
                    {hint && (
                      <span
                        style={{
                          fontSize: "10px",
                          color: "var(--muted)",
                          fontFamily: "var(--mono)",
                        }}
                      >
                        {hint}
                      </span>
                    )}
                  </div>
                  <div style={{ position: "relative" }}>
                    <input
                      type={isPass && showPass ? "text" : type}
                      placeholder={placeholder}
                      autoComplete={name === "confirm" ? "new-password" : name}
                      style={{
                        ...fieldStyle(name),
                        paddingRight: isPass ? "48px" : "14px",
                      }}
                      onFocus={(e) => {
                        const err = formik.errors[name];
                        e.currentTarget.style.borderColor = err
                          ? "var(--bad)"
                          : "var(--fire)";
                        e.currentTarget.style.boxShadow = err
                          ? "0 0 0 3px rgba(239,68,68,0.1)"
                          : "0 0 0 3px rgba(249,115,22,0.1)";
                      }}
                      onBlur={(e) => {
                        e.currentTarget.style.borderColor =
                          formik.touched[name] && formik.errors[name]
                            ? "var(--bad)"
                            : "var(--subtle)";
                        e.currentTarget.style.boxShadow = "none";
                        formik.handleBlur(e);
                      }}
                      {...formik.getFieldProps(name)}
                    />
                    {isPass && name === "password" && (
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
                          fontSize: "11px",
                          fontFamily: "var(--mono)",
                          padding: 0,
                          lineHeight: 1,
                        }}
                      >
                        {showPass ? "hide" : "show"}
                      </button>
                    )}
                  </div>
                  {formik.touched[name] && formik.errors[name] && (
                    <p
                      style={{
                        fontSize: "11px",
                        color: "var(--bad)",
                        marginTop: "5px",
                        fontFamily: "var(--mono)",
                      }}
                    >
                      {formik.errors[name]}
                    </p>
                  )}
                </div>
              );
            })}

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
                marginTop: "6px",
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
              {isLoading ? "Creating account…" : "Create account"}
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
            Already have an account?{" "}
            <Link
              to={ROUTES.LOGIN}
              style={{ color: "var(--fire)", fontWeight: 500 }}
            >
              Sign in →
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

export default Register;
