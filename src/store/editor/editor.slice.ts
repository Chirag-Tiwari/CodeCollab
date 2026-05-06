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
  isSaving: boolean;
};

const initialState: EditorState = {
  code: getLanguageById(DEFAULT_LANGUAGE).defaultCode,
  language: DEFAULT_LANGUAGE,
  theme: DEFAULT_THEME,
  fontSize: DEFAULT_FONT_SIZE,
  isRunning: false,
  result: null,
  sessionId: null,
  isSaving: false,
};

const editorSlice = createSlice({
  name: "editor",
  initialState,
  reducers: {
    setCode: (state, action: PayloadAction<string>) => {
      state.code = action.payload;
    },

    // ← NEW: from socket — does NOT trigger socket re-emit in saga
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
      _action: PayloadAction<
        { title: string; language: string; code: string } | undefined
      >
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
