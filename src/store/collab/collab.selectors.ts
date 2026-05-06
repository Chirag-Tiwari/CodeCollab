import type { RootState } from "../index";

export const selectIsConnected = (s: RootState) => s.collab.isConnected;
export const selectIsJoining = (s: RootState) => s.collab.isJoining;
export const selectCollabError = (s: RootState) => s.collab.error;
export const selectSessionUsers = (s: RootState) => s.collab.users;
