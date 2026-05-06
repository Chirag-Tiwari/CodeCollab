import { call, put, takeLatest } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import { loginApi, registerApi } from "../../services/authService";
import type { AuthResponse } from "../../types/auth.types";
import type { LoginPayload, RegisterPayload } from "../../types/auth.types";
import {
  loginRequest,
  loginSuccess,
  loginFailure,
  registerRequest,
  registerSuccess,
  registerFailure,
} from "./auth.slice";
import { saveToken, saveUser, clearAuth } from "../../utils/helpers";
import { logout } from "./auth.slice";

// ---------- Login Saga ----------

function* handleLogin(action: PayloadAction<LoginPayload>) {
  try {
    const response: AuthResponse = yield call(loginApi, action.payload);

    // Persist to localStorage
    saveUser(response.user);
    saveToken(response.token);

    yield put(loginSuccess({ user: response.user, token: response.token }));
  } catch (err: unknown) {
    const message =
      err instanceof Error ? err.message : "Login failed. Please try again.";
    yield put(loginFailure(message));
  }
}

// ---------- Register Saga ----------

function* handleRegister(action: PayloadAction<RegisterPayload>) {
  try {
    const response: AuthResponse = yield call(registerApi, action.payload);

    saveUser(response.user);
    saveToken(response.token);

    yield put(registerSuccess({ user: response.user, token: response.token }));
  } catch (err: unknown) {
    const message =
      err instanceof Error
        ? err.message
        : "Registration failed. Please try again.";
    yield put(registerFailure(message));
  }
}

// ---------- Logout Saga ----------

function* handleLogout() {
  clearAuth(); // clears localStorage
}

// ---------- Watcher ----------

export function* authSaga() {
  yield takeLatest(loginRequest.type, handleLogin);
  yield takeLatest(registerRequest.type, handleRegister);
  yield takeLatest(logout.type, handleLogout);
}
