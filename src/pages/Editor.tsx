import { useEffect, useState } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import type { AppDispatch } from "../store";
import useEditor from "../hooks/useEditor";
import useToast from "../hooks/useToast";
import {
  setSessionId,
  setLanguage as setLang,
  setFontSize,
} from "../store/editor/editor.slice";
import { generateSessionId } from "../utils/helpers";
import { ROUTES } from "../utils/constants";
import { getLanguageOptions } from "../utils/languageConfig";
import { THEMES } from "../utils/constants";

import CodeEditor from "../components/editor/CodeEditor";
import OutputConsole from "../components/editor/OutputConsole";
import CollabPanel from "../components/editor/CollabPanel";
import ResizablePanels from "../components/common/ResizablePanels";
import Modal from "../components/common/Modal";

// ── tiny SVG icons ────────────────────────────────────────────────────────────
const RunIcon = () => (
  <svg width="13" height="13" viewBox="0 0 13 13" fill="currentColor">
    <path d="M3 2.5l8 4-8 4V2.5z" />
  </svg>
);
const SaveIcon = () => (
  <svg
    width="13"
    height="13"
    viewBox="0 0 13 13"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.5"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M2 10.5v-8a1 1 0 0 1 1-1h5.5L11 4v6.5a1 1 0 0 1-1 1H3a1 1 0 0 1-1-1z" />
    <path d="M4 1.5v3h5v-3M4 7.5h5" />
  </svg>
);
const BackIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M9 11L5 7l4-4" />
  </svg>
);
const UsersIcon = () => (
  <svg
    width="14"
    height="14"
    viewBox="0 0 14 14"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <circle cx="5" cy="4.5" r="2" />
    <path d="M1 12c0-2.2 1.8-4 4-4s4 1.8 4 4" />
    <path d="M10 6c1.1 0 2 .9 2 2M12 12c0-1.7-1.1-3.1-2.6-3.6" />
  </svg>
);

// ── Reusable toolbar button ───────────────────────────────────────────────────
const TBtn = ({
  onClick,
  children,
  variant = "ghost",
  disabled = false,
  isLoading = false,
  title,
}: {
  onClick?: () => void;
  children: React.ReactNode;
  variant?: "ghost" | "primary" | "secondary";
  disabled?: boolean;
  isLoading?: boolean;
  title?: string;
}) => {
  const [hov, setHov] = useState(false);
  const base: React.CSSProperties = {
    display: "inline-flex",
    alignItems: "center",
    gap: "5px",
    height: "32px",
    padding: "0 11px",
    borderRadius: "var(--r-sm)",
    fontSize: "12px",
    fontWeight: 500,
    fontFamily: "var(--sans)",
    cursor: disabled || isLoading ? "not-allowed" : "pointer",
    opacity: disabled ? 0.45 : 1,
    border: "1.5px solid transparent",
    transition: "all var(--t-fast)",
    whiteSpace: "nowrap",
    flexShrink: 0,
    background:
      variant === "primary"
        ? "var(--fire)"
        : variant === "secondary"
        ? hov
          ? "var(--subtle)"
          : "var(--surface)"
        : hov
        ? "var(--surface)"
        : "transparent",
    color: variant === "primary" ? "#fff" : hov ? "var(--ink)" : "var(--mid)",
    borderColor: variant === "secondary" ? "var(--subtle)" : "transparent",
    transform: hov && !disabled ? "translateY(-1px)" : "none",
    filter: variant === "primary" && hov ? "brightness(1.1)" : "none",
    boxShadow: variant === "primary" && hov ? "var(--fire-glow)" : "none",
  };
  return (
    <button
      style={base}
      onClick={onClick}
      disabled={disabled || isLoading}
      title={title}
      onMouseEnter={() => setHov(true)}
      onMouseLeave={() => setHov(false)}
    >
      {isLoading ? (
        <span
          style={{
            width: "11px",
            height: "11px",
            border: "2px solid currentColor",
            borderTopColor: "transparent",
            borderRadius: "50%",
            animation: "spin 0.7s linear infinite",
          }}
        />
      ) : (
        children
      )}
    </button>
  );
};

const TSelect = ({
  value,
  onChange,
  options,
  minWidth = "110px",
}: {
  value: string;
  onChange: (v: string) => void;
  options: { value: string; label: string }[];
  minWidth?: string;
}) => (
  <select
    value={value}
    onChange={(e) => onChange(e.target.value)}
    style={{
      height: "32px",
      padding: "0 10px",
      background: "var(--surface)",
      color: "var(--ink)",
      border: "1.5px solid var(--subtle)",
      borderRadius: "var(--r-sm)",
      fontSize: "12px",
      fontFamily: "var(--mono)",
      cursor: "pointer",
      outline: "none",
      minWidth,
      flexShrink: 0,
      transition: "border-color var(--t-fast)",
    }}
    onFocus={(e) => (e.currentTarget.style.borderColor = "var(--fire)")}
    onBlur={(e) => (e.currentTarget.style.borderColor = "var(--subtle)")}
  >
    {options.map((o) => (
      <option key={o.value} value={o.value}>
        {o.label}
      </option>
    ))}
  </select>
);

const Divider = () => (
  <div
    style={{
      width: "1px",
      height: "20px",
      background: "var(--subtle)",
      flexShrink: 0,
    }}
  />
);

const Editor = () => {
  const { sessionId: urlSessionId } = useParams<{ sessionId: string }>();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const toast = useToast();

  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [saveTitle, setSaveTitle] = useState("");
  const [collabOpen, setCollabOpen] = useState(false);

  const {
    runCode,
    saveCode,
    isRunning,
    isSaving,
    fontSize,
    code,
    language,
    theme,
    setTheme,
    setLanguage,
  } = useEditor();

  const langOptions = getLanguageOptions();
  const themeOptions = THEMES;
  const activeSession = urlSessionId ?? generateSessionId();

  useEffect(() => {
    dispatch(setSessionId(activeSession));
    const state = location.state as { language?: string } | null;
    if (state?.language) dispatch(setLang(state.language));
  }, [activeSession]);

  const handleRun = () => {
    runCode();
    toast.info("Running…");
  };

  const handleSave = () => {
    if (!saveTitle.trim()) return;
    saveCode({ title: saveTitle, language, code });
    setSaveModalOpen(false);
    setSaveTitle("");
    toast.success("Saved!");
  };

  return (
    <div
      style={{
        height: "100svh",
        display: "flex",
        flexDirection: "column",
        background: "var(--paper)",
        fontFamily: "var(--sans)",
        overflow: "hidden",
      }}
    >
      {/* ══════════════════════════════════════════════════════════════════
          EDITOR TOOLBAR — full, always visible
      ══════════════════════════════════════════════════════════════════ */}
      <header
        style={{
          height: "52px",
          flexShrink: 0,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          padding: "0 14px",
          background: "var(--paper)",
          borderBottom: "1px solid var(--surface)",
          zIndex: 100,
          overflowX: "auto",
          marginTop: "52px",
        }}
      >
        {/* ← Back to dashboard */}
        <TBtn
          onClick={() => navigate(ROUTES.DASHBOARD)}
          title="Back to dashboard"
        >
          <BackIcon />
          <span style={{ fontSize: "12px" }}>Dashboard</span>
        </TBtn>

        <Divider />

        {/* Logo mark */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            cursor: "pointer",
            flexShrink: 0,
          }}
          onClick={() => navigate(ROUTES.HOME)}
        >
          <svg width="22" height="22" viewBox="0 0 28 28" fill="none">
            <rect width="28" height="28" rx="7" fill="var(--fire)" />
            <path
              d="M8 10L14 7L20 10V18L14 21L8 18Z"
              fill="none"
              stroke="white"
              strokeWidth="1.5"
              strokeLinejoin="round"
            />
            <circle cx="14" cy="14" r="2" fill="white" />
          </svg>
        </div>

        <Divider />

        {/* Language selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              letterSpacing: "0.06em",
              flexShrink: 0,
            }}
          >
            LANG
          </span>
          <TSelect
            value={language}
            onChange={(v) => setLanguage(v)}
            options={langOptions.map((o) => ({
              value: o.value,
              label: o.label,
            }))}
            minWidth="120px"
          />
        </div>

        {/* Theme selector */}
        <div style={{ display: "flex", alignItems: "center", gap: "6px" }}>
          <span
            style={{
              fontSize: "10px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              letterSpacing: "0.06em",
              flexShrink: 0,
            }}
          >
            THEME
          </span>
          <TSelect
            value={theme}
            onChange={(v) => setTheme(v)}
            options={themeOptions}
            minWidth="110px"
          />
        </div>

        {/* Font size */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            border: "1.5px solid var(--subtle)",
            borderRadius: "var(--r-sm)",
            overflow: "hidden",
            flexShrink: 0,
          }}
        >
          {[
            {
              label: "A−",
              action: () => dispatch(setFontSize(Math.max(10, fontSize - 1))),
            },
            { label: String(fontSize), action: null },
            {
              label: "A+",
              action: () => dispatch(setFontSize(Math.min(24, fontSize + 1))),
            },
          ].map((item, i) => (
            <button
              key={i}
              onClick={item.action ?? undefined}
              disabled={!item.action}
              style={{
                height: "32px",
                padding: "0 10px",
                background: "var(--surface)",
                border: "none",
                borderLeft: i > 0 ? "1px solid var(--subtle)" : "none",
                color: item.action ? "var(--mid)" : "var(--ink)",
                fontSize: item.action ? "11px" : "12px",
                fontFamily: item.action ? "var(--sans)" : "var(--mono)",
                cursor: item.action ? "pointer" : "default",
                transition: "color var(--t-fast)",
                minWidth: i === 1 ? "32px" : undefined,
                textAlign: "center",
              }}
              onMouseEnter={(e) => {
                if (item.action)
                  (e.currentTarget as HTMLElement).style.color = "var(--ink)";
              }}
              onMouseLeave={(e) => {
                if (item.action)
                  (e.currentTarget as HTMLElement).style.color = "var(--mid)";
              }}
            >
              {item.label}
            </button>
          ))}
        </div>

        {/* Spacer */}
        <div style={{ flex: 1 }} />

        <Divider />

        {/* Session ID pill */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "6px",
            padding: "4px 10px",
            background: "var(--surface)",
            borderRadius: "99px",
            border: "1px solid var(--subtle)",
            flexShrink: 0,
          }}
        >
          <span
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              background: "var(--ok)",
              animation: "pulse-dot 2s ease-in-out infinite",
            }}
          />
          <code
            style={{
              fontFamily: "var(--mono)",
              fontSize: "10px",
              color: "var(--muted)",
              maxWidth: "90px",
              overflow: "hidden",
              textOverflow: "ellipsis",
              whiteSpace: "nowrap",
            }}
          >
            {activeSession}
          </code>
        </div>

        {/* Collab */}
        <TBtn
          variant={collabOpen ? "secondary" : "ghost"}
          onClick={() => setCollabOpen((p) => !p)}
          title="Toggle collaboration panel"
        >
          <UsersIcon />
          <span>Collab</span>
        </TBtn>

        {/* Save */}
        <TBtn
          variant="secondary"
          onClick={() => setSaveModalOpen(true)}
          isLoading={isSaving}
          title="Save program"
        >
          <SaveIcon />
          <span>Save</span>
        </TBtn>

        {/* Run */}
        <TBtn
          variant="primary"
          onClick={handleRun}
          isLoading={isRunning}
          title="Run code (Ctrl+Enter)"
        >
          <RunIcon />
          <span>{isRunning ? "Running…" : "Run"}</span>
        </TBtn>
      </header>

      {/* ══════════════════════════════════════════════════════════════════
          MAIN CONTENT
      ══════════════════════════════════════════════════════════════════ */}
      <div style={{ flex: 1, display: "flex", overflow: "hidden" }}>
        {/* Editor + Console */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <ResizablePanels
            top={<CodeEditor />}
            bottom={<OutputConsole />}
            defaultTopSize={65}
            minTopSize={25}
            minBottomSize={15}
          />
        </div>

        {/* Collab panel — slides in */}
        {collabOpen && (
          <div
            className="anim-slide-right"
            style={{
              flexShrink: 0,
              width: "220px",
              height: "100%",
              overflow: "hidden",
            }}
          >
            <CollabPanel
              sessionId={activeSession}
              onClose={() => setCollabOpen(false)}
            />
          </div>
        )}
      </div>

      {/* ══════════════════════════════════════════════════════════════════
          SAVE MODAL
      ══════════════════════════════════════════════════════════════════ */}
      <Modal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title="Save program"
        footer={
          <>
            <button
              onClick={() => setSaveModalOpen(false)}
              style={{
                height: "36px",
                padding: "0 16px",
                background: "var(--surface)",
                color: "var(--ink)",
                border: "1.5px solid var(--subtle)",
                borderRadius: "var(--r-sm)",
                fontSize: "13px",
                cursor: "pointer",
                fontFamily: "var(--sans)",
                transition: "background var(--t-fast)",
              }}
              onMouseEnter={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--subtle)")
              }
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.background =
                  "var(--surface)")
              }
            >
              Cancel
            </button>
            <button
              onClick={handleSave}
              disabled={!saveTitle.trim()}
              style={{
                height: "36px",
                padding: "0 18px",
                background: "var(--fire)",
                color: "#fff",
                border: "none",
                borderRadius: "var(--r-sm)",
                fontSize: "13px",
                fontWeight: 500,
                cursor: saveTitle.trim() ? "pointer" : "not-allowed",
                opacity: saveTitle.trim() ? 1 : 0.45,
                fontFamily: "var(--sans)",
                transition: "all var(--t-fast)",
              }}
              onMouseEnter={(e) => {
                if (saveTitle.trim())
                  (e.currentTarget as HTMLElement).style.filter =
                    "brightness(1.08)";
              }}
              onMouseLeave={(e) =>
                ((e.currentTarget as HTMLElement).style.filter = "none")
              }
            >
              Save
            </button>
          </>
        }
      >
        <div>
          <label
            style={{
              display: "block",
              fontSize: "11px",
              fontFamily: "var(--mono)",
              color: "var(--muted)",
              letterSpacing: "0.06em",
              marginBottom: "10px",
            }}
          >
            PROGRAM TITLE
          </label>
          <input
            type="text"
            value={saveTitle}
            onChange={(e) => setSaveTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter") handleSave();
            }}
            placeholder="e.g. Binary search tree"
            autoFocus
            style={{
              width: "100%",
              height: "42px",
              padding: "0 14px",
              background: "var(--surface)",
              border: "1.5px solid var(--subtle)",
              borderRadius: "var(--r-sm)",
              fontSize: "14px",
              color: "var(--ink)",
              fontFamily: "var(--sans)",
              outline: "none",
              transition:
                "border-color var(--t-fast), box-shadow var(--t-fast)",
            }}
            onFocus={(e) => {
              e.currentTarget.style.borderColor = "var(--fire)";
              e.currentTarget.style.boxShadow =
                "0 0 0 3px rgba(249,115,22,0.1)";
            }}
            onBlur={(e) => {
              e.currentTarget.style.borderColor = "var(--subtle)";
              e.currentTarget.style.boxShadow = "none";
            }}
          />
          <p
            style={{
              fontSize: "11px",
              color: "var(--muted)",
              marginTop: "8px",
              fontFamily: "var(--mono)",
            }}
          >
            {language} · {code.split("\n").length} lines
          </p>
        </div>
      </Modal>
    </div>
  );
};

export default Editor;
