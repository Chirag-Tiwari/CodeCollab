import { useDispatch, useSelector } from "react-redux";
import type { AppDispatch } from "../store";
import {
  selectCode,
  selectLanguage,
  selectTheme,
  selectFontSize,
  selectIsRunning,
  selectResult,
  selectIsSaving,
} from "../store/editor/editor.selectors";
import {
  setCode,
  setLanguage,
  setTheme,
  setFontSize,
  runRequest,
  saveRequest,
  clearResult,
  resetEditor,
} from "../store/editor/editor.slice";

const useEditor = () => {
  const dispatch = useDispatch<AppDispatch>();

  return {
    code: useSelector(selectCode),
    language: useSelector(selectLanguage),
    theme: useSelector(selectTheme),
    fontSize: useSelector(selectFontSize),
    isRunning: useSelector(selectIsRunning),
    result: useSelector(selectResult),
    isSaving: useSelector(selectIsSaving),

    setCode: (v: string) => dispatch(setCode(v)),
    setLanguage: (v: string) => dispatch(setLanguage(v)),
    setTheme: (v: string) => dispatch(setTheme(v)),
    setFontSize: (v: number) => dispatch(setFontSize(v)),
    runCode: () => dispatch(runRequest()),
    saveCode: (payload: { title: string; language: string; code: string }) =>
      dispatch(saveRequest(payload)),
    clearResult: () => dispatch(clearResult()),
    resetEditor: () => dispatch(resetEditor()),
  };
};

export default useEditor;
