import { useEffect, useState, useRef } from "react";
import { useParams, useLocation, useNavigate } from "react-router-dom";
import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store";

import useEditor from "../hooks/useEditor";
import useToast from "../hooks/useToast";
import useAuth from "../hooks/useAuth";
import useCollaboration from "../hooks/useCollaboration";

import {
  setSessionId,
  setLanguage as setLang,
  loadSavedCode,
  newSession,
  saveRequest,
  setFontSize,
} from "../store/editor/editor.slice";
import { selectCodeId } from "../store/editor/editor.selectors";
import { generateSessionId } from "../utils/helpers";
import { getCodeByIdApi } from "../services/codeService";

import CodeEditor from "../components/editor/CodeEditor";
import OutputConsole from "../components/editor/OutputConsole";
import LanguageSelector from "../components/editor/LanguageSelector";
import ThemeSelector from "../components/editor/ThemeSelector";
import CollabPanel from "../components/editor/CollabPanel";
import Button from "../components/common/Button";
import Modal from "../components/common/Modal";
import ResizablePanels from "../components/common/ResizablePanels";
import Loader from "../components/common/Loader";
import { getLanguageById } from "../utils/languageConfig";
import { selectCode } from "../store/editor/editor.selectors";

const RunIcon = () => (
  <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="currentColor">
    <path d="M8 5v14l11-7z" />
  </svg>
);

const SaveIcon = () => (
  <svg
    className="w-3.5 h-3.5"
    fill="none"
    viewBox="0 0 24 24"
    stroke="currentColor"
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      strokeWidth={2}
      d="M8 7H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V9a2 2 0 00-2-2h-3m-1 4l-3 3m0 0l-3-3m3 3V4"
    />
  </svg>
);

const Editor = () => {
  const { sessionId: urlSessionId, codeId: urlCodeId } = useParams<{
    sessionId?: string;
    codeId?: string;
  }>();

  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useDispatch<AppDispatch>();
  const toast = useToast();
  const { isLoggedIn } = useAuth();

  const { runCode, saveCode, isRunning, isSaving, fontSize, code, language } =
    useEditor();

  const { joinSession, leave, isConnected, users } = useCollaboration();
  const currentCodeId = useSelector(selectCodeId);

  const [collabOpen, setCollabOpen] = useState(false);
  const [saveModalOpen, setSaveModalOpen] = useState(false);
  const [joinModalOpen, setJoinModalOpen] = useState(false); // ← NEW
  const [saveTitle, setSaveTitle] = useState("");
  const [joinSessionInput, setJoinSessionInput] = useState(""); // ← NEW
  const [isLoadingCode, setIsLoadingCode] = useState(false);
  const [copiedText, setCopiedText] = useState(""); // ← NEW: copy feedback
  const [waitingForSession, setWaitingForSession] = useState(
    // Only show waiting if joining existing session (has session ID in URL)
    Boolean(urlSessionId)
  );

  // ✅ Computed once on mount, never changes
  const [activeSession] = useState(() => urlSessionId ?? generateSessionId());

  // ── On mount: load saved code OR set language from state ──
  useEffect(() => {
    // Case 1: Opening a saved code via /editor/code/:codeId
    if (urlCodeId) {
      const loadCode = async () => {
        setIsLoadingCode(true);
        try {
          const saved = await getCodeByIdApi(urlCodeId);
          dispatch(
            loadSavedCode({
              code: saved.code,
              language: saved.language,
              codeId: saved.id,
            })
          );
        } catch {
          toast.error("Failed to load saved code");
          navigate("/dashboard");
        } finally {
          setIsLoadingCode(false);
        }
      };
      loadCode();
      return;
    }

    // Case 2: New session via /editor/:sessionId
    dispatch(setSessionId(activeSession));

    const state = location.state as { language?: string } | null;

    // If coming from Quick Start, dispatch newSession first to clear old code
    if (state?.language) {
      dispatch(newSession());
      dispatch(setLang(state.language));
    } else if (!urlSessionId) {
      // Fresh /editor with no session ID — clear to default
      dispatch(newSession());
    }

    window.history.replaceState({}, "");
  }, [urlCodeId, urlSessionId]);

  const hasJoined = useRef(false);

  // ── Load code / set language ──
  useEffect(() => {
    if (urlCodeId) {
      const loadCode = async () => {
        setIsLoadingCode(true);
        try {
          const saved = await getCodeByIdApi(urlCodeId);
          dispatch(
            loadSavedCode({
              code: saved.code,
              language: saved.language,
              codeId: saved.id,
            })
          );
        } catch {
          toast.error("Failed to load saved code");
          navigate("/dashboard");
        } finally {
          setIsLoadingCode(false);
        }
      };
      loadCode();
      return;
    }

    dispatch(setSessionId(activeSession));
    const state = location.state as { language?: string } | null;
    if (state?.language) {
      dispatch(newSession());
      dispatch(setLang(state.language));
    } else if (!urlSessionId) {
      dispatch(newSession());
    }
    window.history.replaceState({}, "");
  }, []); // ← empty deps, runs once on mount only

  // ── Auto join collab ──
  useEffect(() => {
    if (!urlCodeId && isLoggedIn && !hasJoined.current) {
      hasJoined.current = true;
      joinSession(activeSession);
    }
    return () => {
      if (hasJoined.current) {
        leave();
        hasJoined.current = false;
      }
    };
  }, []);

  // ── Auto join collab session ──
  useEffect(() => {
    if (activeSession && isLoggedIn && !urlCodeId) {
      joinSession(activeSession);
    }
    return () => {
      leave();
    };
  }, [activeSession]);

  // ── Copy with feedback ──
  const copyWithFeedback = (text: string, label: string) => {
    navigator.clipboard.writeText(text).then(() => {
      setCopiedText(label);
      toast.success(`${label} copied!`);
      setTimeout(() => setCopiedText(""), 2000);
    });
  };

  // ── Join session by ID ──
  const handleJoinSession = () => {
    const id = joinSessionInput.trim().toUpperCase();
    if (!id) return;
    setJoinModalOpen(false);
    setJoinSessionInput("");
    navigate(`/editor/${id}`);
  };

  if (isLoadingCode) {
    return (
      <div
        className="flex items-center justify-center"
        style={{ height: "100vh", background: "var(--bg-base)" }}
      >
        <Loader size="lg" text="Loading saved code..." />
      </div>
    );
  }

  // Watch for code changes from remote (session_code event)
  const defaultCode = getLanguageById("python").defaultCode;

  useEffect(() => {
    if (waitingForSession && code !== defaultCode) {
      setWaitingForSession(false);
    }
    // Timeout fallback — stop waiting after 5 seconds
    const timer = setTimeout(() => setWaitingForSession(false), 5000);
    return () => clearTimeout(timer);
  }, [code, waitingForSession]);

  return (
    <div
      className="flex flex-col"
      style={{
        height: "100vh",
        paddingTop: "var(--navbar-height)",
        background: "var(--bg-base)",
        fontFamily: "var(--font-body)",
      }}
    >
      {/* ── Toolbar ── */}
      <div
        className="flex items-center gap-3 px-4 flex-shrink-0 mt-48"
        style={{
          height: "52px",
          background: "var(--bg-surface)",
          borderBottom: "1px solid var(--border)",
          overflow: "hidden",
          marginTop: "52px",
        }}
      >
        {/* Left */}
        <div className="flex items-center gap-3 flex-1 min-w-0">
          <LanguageSelector />
        </div>

        {/* Right */}
        <div className="flex items-center gap-2 flex-shrink-0">
          <ThemeSelector />

          {/* Font size */}
          <div
            className="hidden md:flex items-center gap-0 rounded-lg overflow-hidden"
            style={{ border: "1px solid var(--border)" }}
          >
            <button
              onClick={() => dispatch(setFontSize(Math.max(10, fontSize - 1)))}
              className="px-2.5 h-8 text-xs transition-colors"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
            >
              A−
            </button>
            <span
              className="px-2 h-8 flex items-center text-xs"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
                borderLeft: "1px solid var(--border)",
                borderRight: "1px solid var(--border)",
              }}
            >
              {fontSize}
            </span>
            <button
              onClick={() => dispatch(setFontSize(Math.min(24, fontSize + 1)))}
              className="px-2.5 h-8 text-sm transition-colors"
              style={{
                background: "var(--bg-elevated)",
                color: "var(--text-secondary)",
              }}
              onMouseEnter={(e) =>
                (e.currentTarget.style.color = "var(--text-primary)")
              }
              onMouseLeave={(e) =>
                (e.currentTarget.style.color = "var(--text-secondary)")
              }
            >
              A+
            </button>
          </div>

          {/* Join Session button ← NEW */}
          <Button
            variant="ghost"
            size="sm"
            onClick={() => setJoinModalOpen(true)}
            icon={
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            }
          >
            <span className="hidden sm:inline">Join</span>
          </Button>

          {/* Collab button */}
          <Button
            variant={isConnected ? "primary" : "ghost"}
            size="sm"
            onClick={() => setCollabOpen((p) => !p)}
            icon={
              <svg
                className="w-3.5 h-3.5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
            }
          >
            <span className="hidden sm:inline">
              {users.length > 0 ? `Collab (${users.length + 1})` : "Collab"}
            </span>
          </Button>

          <Button
            variant="secondary"
            size="sm"
            onClick={() => setSaveModalOpen(true)}
            isLoading={isSaving}
            icon={<SaveIcon />}
          >
            <span className="hidden sm:inline">Save</span>
          </Button>

          <Button
            size="sm"
            onClick={() => {
              runCode();
              toast.info("Running...");
            }}
            isLoading={isRunning}
            icon={<RunIcon />}
          >
            {isRunning ? "Running..." : "Run"}
          </Button>
        </div>
      </div>

      {/* ── Main content ── */}
      <div
        className="flex flex-1 overflow-hidden"
        style={{ position: "relative" }}
      >
        {/* Waiting for session overlay */}
        {waitingForSession && (
          <div
            className="absolute inset-0 flex items-center justify-center z-20"
            style={{
              background: "rgba(7,11,20,0.85)",
              backdropFilter: "blur(4px)",
            }}
          >
            <div className="flex flex-col items-center gap-3">
              <Loader size="md" />
              <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
                Loading session code...
              </p>
            </div>
          </div>
        )}

        <div className="flex-1 overflow-hidden">
          <ResizablePanels
            top={<CodeEditor />}
            bottom={<OutputConsole />}
            defaultTopSize={65}
            minTopSize={25}
            minBottomSize={15}
          />
        </div>

        {collabOpen && (
          <CollabPanel
            sessionId={activeSession}
            isConnected={isConnected}
            users={users}
            copiedText={copiedText}
            onCopy={copyWithFeedback}
            onClose={() => setCollabOpen(false)}
          />
        )}
      </div>

      {/* ── Save Modal ── */}
      <Modal
        isOpen={saveModalOpen}
        onClose={() => setSaveModalOpen(false)}
        title="Save Code"
        footer={
          <>
            <Button variant="secondary" onClick={() => setSaveModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={() => {
                if (!saveTitle.trim()) return;
                saveCode({ title: saveTitle, language, code });
                setSaveModalOpen(false);
                setSaveTitle("");
              }}
              disabled={!saveTitle.trim()}
            >
              Save
            </Button>
          </>
        }
      >
        <div>
          <label
            className="block text-xs font-medium mb-2 uppercase tracking-wider"
            style={{
              color: "var(--text-muted)",
              fontFamily: "var(--font-mono)",
            }}
          >
            Program Title
          </label>
          <input
            type="text"
            value={saveTitle}
            onChange={(e) => setSaveTitle(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && saveTitle.trim()) {
                saveCode({ title: saveTitle, language, code });
                setSaveModalOpen(false);
                setSaveTitle("");
              }
            }}
            placeholder="e.g. Binary Search"
            autoFocus
            className="w-full px-4 h-10 rounded-lg text-sm outline-none"
            style={{
              background: "var(--bg-elevated)",
              border: "1px solid var(--border)",
              color: "var(--text-primary)",
            }}
          />
        </div>
      </Modal>

      {/* ── Join Session Modal ← NEW ── */}
      <Modal
        isOpen={joinModalOpen}
        onClose={() => setJoinModalOpen(false)}
        title="Join Collab Session"
        footer={
          <>
            <Button variant="secondary" onClick={() => setJoinModalOpen(false)}>
              Cancel
            </Button>
            <Button
              onClick={handleJoinSession}
              disabled={!joinSessionInput.trim()}
            >
              Join
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <p className="text-sm" style={{ color: "var(--text-secondary)" }}>
            Enter a session ID shared by your collaborator to join their coding
            session.
          </p>
          <div>
            <label
              className="block text-xs font-medium mb-2 uppercase tracking-wider"
              style={{
                color: "var(--text-muted)",
                fontFamily: "var(--font-mono)",
              }}
            >
              Session ID
            </label>
            <input
              type="text"
              value={joinSessionInput}
              onChange={(e) =>
                setJoinSessionInput(e.target.value.toUpperCase())
              }
              onKeyDown={(e) => {
                if (e.key === "Enter" && joinSessionInput.trim())
                  handleJoinSession();
              }}
              placeholder="e.g. ABC12345"
              autoFocus
              className="w-full px-4 h-10 rounded-lg text-sm outline-none"
              style={{
                background: "var(--bg-elevated)",
                border: "1px solid var(--border)",
                color: "var(--text-primary)",
                fontFamily: "var(--font-mono)",
                letterSpacing: "0.1em",
              }}
            />
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Editor;
