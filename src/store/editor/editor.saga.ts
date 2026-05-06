import { call, put, select, takeLatest } from "redux-saga/effects";
import { debounce } from "redux-saga/effects";
import type { PayloadAction } from "@reduxjs/toolkit";
import {
  runRequest,
  runSuccess,
  runFailure,
  saveRequest,
  saveSuccess,
  saveFailure,
  setCode,
} from "./editor.slice";
import {
  selectCode,
  selectLanguage,
  selectSessionId,
} from "./editor.selectors";
import { selectIsConnected } from "../collab/collab.selectors";
import { executeCode, saveCodeApi } from "../../services/codeService";
import type { ExecutionResult } from "./editor.slice";
import { getSocket } from "../../services/socketService";
import { COLLAB_EVENTS } from "../../utils/constants";
import { addToast } from "../toast/toast.slice";

// ── Run code ──
function* handleRun() {
  try {
    const code: string = yield select(selectCode);
    const language: string = yield select(selectLanguage);
    const result: ExecutionResult = yield call(executeCode, { code, language });
    yield put(runSuccess(result));
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Execution failed";
    yield put(runFailure(message));
    yield put(addToast({ message, type: "error" }));
  }
}

// ── Save code ──
function* handleSave(
  action: PayloadAction<{ title: string; language: string; code: string }>
) {
  try {
    yield call(saveCodeApi, {
      title: action.payload.title,
      language: action.payload.language,
      code: action.payload.code,
    });

    yield put(saveSuccess());
    yield put(
      addToast({ message: "Code saved successfully!", type: "success" })
    );
  } catch (err: unknown) {
    const message = err instanceof Error ? err.message : "Save failed";
    yield put(saveFailure());
    yield put(addToast({ message, type: "error" }));
  }
}

// ── Emit code change to socket (debounced) ──
function* handleCollabCodeChange(action: PayloadAction<string>) {
  const sessionId: string | null = yield select(selectSessionId);
  const isConnected: boolean = yield select(selectIsConnected);

  if (sessionId && isConnected) {
    const socket = getSocket();
    socket?.emit(COLLAB_EVENTS.CODE_CHANGE, {
      sessionId,
      code: action.payload,
    });
  }
}

export function* editorSaga() {
  yield takeLatest(runRequest.type, handleRun);
  yield takeLatest(saveRequest.type, handleSave);
  yield debounce(300, setCode.type, handleCollabCodeChange);
}
