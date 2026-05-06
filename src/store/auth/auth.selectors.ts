import type { RootState } from "../index";

export const selectUser = (state: RootState) => state.auth.user;
export const selectToken = (state: RootState) => state.auth.token;
export const selectIsLoading = (state: RootState) => state.auth.isLoading;
export const selectAuthError = (state: RootState) => state.auth.error;
export const selectIsLoggedIn = (state: RootState) =>
  Boolean(state.auth.user && state.auth.token);
