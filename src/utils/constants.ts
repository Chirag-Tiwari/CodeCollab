export const APP_NAME = "CodeCollab" as const;

export const ROUTES = {
  HOME: "/",
  LOGIN: "/login",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  EDITOR: "/editor",
  EDITOR_SESSION: "/editor/:sessionId",
  EDITOR_CODE: "/editor/code/:codeId",
  NOT_FOUND: "*",
} as const;
export const TOKEN_KEY = "cc_token";
export const USER_KEY = "cc_user";

export type ThemeOption = {
  label: string;
  value: string;
};

export const THEMES: ThemeOption[] = [
  { label: "VS Dark", value: "vs-dark" },
  { label: "VS Light", value: "light" },
  { label: "High Contrast", value: "hc-black" },
];

export const DEFAULT_LANGUAGE = "python";
export const DEFAULT_THEME = "vs-dark";
export const DEFAULT_FONT_SIZE = 14;

export const EXECUTION_STATUS = {
  IDLE: "idle",
  RUNNING: "running",
  SUCCESS: "success",
  ERROR: "error",
} as const;

export type ExecutionStatus =
  (typeof EXECUTION_STATUS)[keyof typeof EXECUTION_STATUS];

export const TOAST_TYPES = {
  SUCCESS: "success",
  ERROR: "error",
  INFO: "info",
  WARNING: "warning",
} as const;

export type ToastType = (typeof TOAST_TYPES)[keyof typeof TOAST_TYPES];

export const COLLAB_EVENTS = {
  JOIN_SESSION: "join_session",
  LEAVE_SESSION: "leave_session",
  CODE_CHANGE: "code_change",
  USER_JOINED: "user_joined",
  USER_LEFT: "user_left",
  SESSION_USERS: "session_users",
} as const;

export type CollabEvent = (typeof COLLAB_EVENTS)[keyof typeof COLLAB_EVENTS];
