import Editor, { type BeforeMount } from "@monaco-editor/react";
import useEditor from "../../hooks/useEditor";
import Loader from "../common/Loader";

const handleBeforeMount: BeforeMount = (monaco) => {
  monaco.editor.defineTheme("codecollab-dark", {
    base: "vs-dark",
    inherit: true,
    rules: [],
    colors: {
      "editor.background": "#0e0e10",
      "editor.foreground": "#e4e4e7",
      "editorLineNumber.foreground": "#3f3f46",
      "editorLineNumber.activeForeground": "#71717a",
      "editor.lineHighlightBackground": "#18181b",
      "editor.selectionBackground": "#f9731630",
      "editorCursor.foreground": "#f97316",
      "editorIndentGuide.background1": "#27272a",
    },
  });
};

const CodeEditor = () => {
  const { code, language, theme, fontSize, setCode } = useEditor();

  const monacoTheme =
    theme === "vs-dark"
      ? "codecollab-dark"
      : theme === "hc-black"
      ? "hc-black"
      : "light";

  return (
    <div style={{ width: "100%", height: "100%" }}>
      <Editor
        width="100%"
        height="100%"
        language={
          language === "cpp" ? "cpp" : language === "c" ? "c" : language
        }
        value={code}
        theme={monacoTheme}
        beforeMount={handleBeforeMount}
        onChange={(val) => setCode(val ?? "")}
        loading={
          <div
            style={{
              width: "100%",
              height: "100%",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              background: "#0e0e10",
            }}
          >
            <Loader size="md" text="Loading editor..." />
          </div>
        }
        options={{
          fontSize,
          fontFamily: "Geist Mono, JetBrains Mono, monospace",
          fontLigatures: true,
          minimap: { enabled: false },
          scrollBeyondLastLine: false,
          wordWrap: "on",
          padding: { top: 20, bottom: 20 },
          lineNumbers: "on",
          renderLineHighlight: "line",
          cursorBlinking: "smooth",
          cursorSmoothCaretAnimation: "on",
          smoothScrolling: true,
          contextmenu: true,
          automaticLayout: true,
          tabSize: 2,
          bracketPairColorization: { enabled: true },
          formatOnPaste: true,
          formatOnType: true,
          scrollbar: {
            verticalScrollbarSize: 4,
            horizontalScrollbarSize: 4,
          },
        }}
      />
    </div>
  );
};

export default CodeEditor;
