import { combineReducers } from "@reduxjs/toolkit";
import authReducer from "./auth/auth.slice";
import toastReducer from "./toast/toast.slice";
import editorReducer from "./editor/editor.slice";
import collabReducer from "./collab/collab.slice";

const rootReducer = combineReducers({
  auth: authReducer,
  toast: toastReducer,
  editor: editorReducer,
  collab: collabReducer,
});

export default rootReducer;
