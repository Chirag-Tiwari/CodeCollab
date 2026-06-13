import {
  call,
  put,
  take,
  fork,
  takeLatest,
  cancelled,
  select,
} from "redux-saga/effects";
import { eventChannel, type EventChannel } from "redux-saga";
import type { PayloadAction } from "@reduxjs/toolkit";
import type { Socket } from "socket.io-client";
import { connectSocket, disconnectSocket } from "../../services/socketService";
import { COLLAB_EVENTS } from "../../utils/constants";
import { selectToken } from "../auth/auth.selectors";
import {
  joinRequest,
  joinSuccess,
  joinFailure,
  leaveSession,
  setConnected,
  userJoined,
  userLeft,
  setSessionUsers,
  type CollabUser,
} from "./collab.slice";
import { setCodeFromRemote } from "../editor/editor.slice";

// ── Create event channel from socket ──
function createSocketChannel(socket: Socket): EventChannel<unknown> {
  return eventChannel((emit) => {
    socket.on("connect", () => emit(setConnected(true)));
    socket.on("disconnect", () => emit(setConnected(false)));
    socket.on("connect_error", () => emit(setConnected(false)));

    socket.on(COLLAB_EVENTS.USER_JOINED, (data: CollabUser) =>
      emit(userJoined(data))
    );
    socket.on(COLLAB_EVENTS.USER_LEFT, (data: { id: string }) =>
      emit(userLeft(data.id))
    );
    socket.on(COLLAB_EVENTS.SESSION_USERS, (data: CollabUser[]) =>
      emit(setSessionUsers(data))
    );
    socket.on(COLLAB_EVENTS.CODE_CHANGE, (data: { code: string }) =>
      emit(setCodeFromRemote(data.code))
    );

    // ← NEW: load session code when joining an existing session
    socket.on("session_code", (data: { code: string }) =>
      emit(setCodeFromRemote(data.code))
    );

    return () => {
      socket.off("connect");
      socket.off("disconnect");
      socket.off("connect_error");
      socket.off(COLLAB_EVENTS.USER_JOINED);
      socket.off(COLLAB_EVENTS.USER_LEFT);
      socket.off(COLLAB_EVENTS.SESSION_USERS);
      socket.off(COLLAB_EVENTS.CODE_CHANGE);
      socket.off("session_code"); // ← NEW
    };
  });
}

// ── Listen to incoming socket events and dispatch to Redux ──
function* watchSocketEvents(socket: Socket) {
  const channel: EventChannel<unknown> = yield call(
    createSocketChannel,
    socket
  );
  try {
    while (true) {
      const action: unknown = yield take(channel);
      yield put(action as ReturnType<typeof setConnected>);
    }
  } finally {
    if (yield cancelled()) {
      channel.close();
    }
  }
}

// ── Handle join session ──
function* handleJoin(
  action: PayloadAction<{ sessionId: string; username: string }>
) {
  const token: string | null = yield select(selectToken);

  try {
    const socket: Socket = yield call(connectSocket, token ?? "");

    // Start listening to events in background
    yield fork(watchSocketEvents, socket);

    // Tell server we joined
    socket.emit(COLLAB_EVENTS.JOIN_SESSION, {
      sessionId: action.payload.sessionId,
      username: action.payload.username,
    });

    yield put(joinSuccess());
  } catch (err: unknown) {
    const msg = err instanceof Error ? err.message : "Connection failed";
    yield put(joinFailure(msg));
  }
}

// ── Handle leave session ──
function* handleLeave() {
  disconnectSocket();
}

export function* collabSaga() {
  yield takeLatest(joinRequest.type, handleJoin);
  yield takeLatest(leaveSession.type, handleLeave);
}
