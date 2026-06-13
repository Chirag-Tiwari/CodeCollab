import { configureStore } from "@reduxjs/toolkit";
import createSagaMiddleware from "redux-saga";
import rootReducer from "./rootReducer";
import { rootSaga } from "./rootSaga";

const sagaMiddleware = createSagaMiddleware();

export const store = configureStore({
  reducer: rootReducer,
  middleware: (getDefaultMiddleware) =>
    getDefaultMiddleware({
      thunk: false,
      serializableCheck: { ignoredActions: ["persist/PERSIST"] },
    }).concat(sagaMiddleware),
});

// ── Persist editor state to sessionStorage on every change ──
store.subscribe(() => {
  const state = store.getState();
  try {
    sessionStorage.setItem(
      "cc_editor_state",
      JSON.stringify({
        code: state.editor.code,
        language: state.editor.language,
        theme: state.editor.theme,
        fontSize: state.editor.fontSize,
      })
    );
  } catch {}
});

sagaMiddleware.run(rootSaga);

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
