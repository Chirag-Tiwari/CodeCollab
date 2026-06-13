import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import {
  DEFAULT_LANGUAGE,
  DEFAULT_THEME,
  DEFAULT_FONT_SIZE,
} from "../../utils/constants";
import { getLanguageById } from "../../utils/languageConfig";

export type ExecutionResult = {
  output: string;
  error: string;
  isError: boolean;
  language: string;
  runAt: string;
};

type EditorState = {
  code: string;
  language: string;
  theme: string;
  fontSize: number;
  isRunning: boolean;
  result: ExecutionResult | null;
  sessionId: string | null;
  codeId: string | null; // ← NEW: ID of opened saved code
  isSaving: boolean;
};

// ── Session storage helpers ──
const SESSION_KEY = "cc_editor_state";

const loadEditorState = () => {
  try {
    const saved = sessionStorage.getItem(SESSION_KEY);
    if (saved) return JSON.parse(saved);
  } catch {}
  return null;
};

export const clearEditorSession = () => {
  try {
    sessionStorage.removeItem(SESSION_KEY);
  } catch {}
};

const savedState = loadEditorState();

const initialState: EditorState = {
  code: savedState?.code ?? getLanguageById(DEFAULT_LANGUAGE).defaultCode,
  language: savedState?.language ?? DEFAULT_LANGUAGE,
  theme: savedState?.theme ?? DEFAULT_THEME,
  fontSize: savedState?.fontSize ?? DEFAULT_FONT_SIZE,
  isRunning: false,
  result: null,
  sessionId: null,
  codeId: null,
  isSaving: false,
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setCode: (state, action: PayloadAction<string>) => {
      state.code = action.payload;
    },
    setCodeFromRemote: (state, action: PayloadAction<string>) => {
      state.code = action.payload;
    },
    setLanguage: (state, action: PayloadAction<string>) => {
      state.language = action.payload;
      state.code = getLanguageById(action.payload).defaultCode;
      state.result = null;
    },
    setTheme: (state, action: PayloadAction<string>) => {
      state.theme = action.payload;
    },
    setFontSize: (state, action: PayloadAction<number>) => {
      state.fontSize = action.payload;
    },
    setSessionId: (state, action: PayloadAction<string>) => {
      state.sessionId = action.payload;
    },
    setCodeId: (state, action: PayloadAction<string | null>) => {
      state.codeId = action.payload;
    }, // ← NEW

    // ← NEW: Load a full saved code into editor
    loadSavedCode: (
      state,
      action: PayloadAction<{
        code: string;
        language: string;
        codeId: string;
      }>
    ) => {
      state.code = action.payload.code;
      state.language = action.payload.language;
      state.codeId = action.payload.codeId;
      state.result = null;
    },

    // ← NEW: Reset editor to fresh state
    newSession: (state) => {
      clearEditorSession();
      state.code = getLanguageById(DEFAULT_LANGUAGE).defaultCode;
      state.language = DEFAULT_LANGUAGE;
      state.result = null;
      state.codeId = null;
      state.sessionId = null;
    },

    runRequest: (state) => {
      state.isRunning = true;
      state.result = null;
    },
    runSuccess: (state, action: PayloadAction<ExecutionResult>) => {
      state.isRunning = false;
      state.result = action.payload;
    },
    runFailure: (state, action: PayloadAction<string>) => {
      state.isRunning = false;
      state.result = {
        output: "",
        error: action.payload,
        isError: true,
        language: state.language,
        runAt: new Date().toISOString(),
      };
    },
    saveRequest: (
      state,
      _action: PayloadAction<{ title: string; language: string; code: string }>
    ) => {
      state.isSaving = true;
    },
    saveSuccess: (state) => {
      state.isSaving = false;
    },
    saveFailure: (state) => {
      state.isSaving = false;
    },
    clearResult: (state) => {
      state.result = null;
    },
    resetEditor: () => initialState,
  },
});

export const {
  setCode,
  setCodeFromRemote,
  setLanguage,
  setTheme,
  setFontSize,
  setSessionId,
  setCodeId,
  loadSavedCode,
  newSession,
  runRequest,
  runSuccess,
  runFailure,
  saveRequest,
  saveSuccess,
  saveFailure,
  clearResult,
  resetEditor,
} = editorSlice.actions;

export default editorSlice.reducer;
