import type { RootState } from "../index";

export const selectCode = (s: RootState) => s.editor.code;
export const selectLanguage = (s: RootState) => s.editor.language;
export const selectTheme = (s: RootState) => s.editor.theme;
export const selectFontSize = (s: RootState) => s.editor.fontSize;
export const selectIsRunning = (s: RootState) => s.editor.isRunning;
export const selectResult = (s: RootState) => s.editor.result;
export const selectSessionId = (s: RootState) => s.editor.sessionId;
export const selectIsSaving = (s: RootState) => s.editor.isSaving;
export const selectCodeId = (s: RootState) => s.editor.codeId; // ← NEW
