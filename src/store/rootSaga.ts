import { all } from "redux-saga/effects";
import { authSaga } from "./auth/auth.saga";
import { editorSaga } from "./editor/editor.saga";
import { collabSaga } from "./collab/collab.saga";

export function* rootSaga() {
  yield all([authSaga(), editorSaga(), collabSaga()]);
}
