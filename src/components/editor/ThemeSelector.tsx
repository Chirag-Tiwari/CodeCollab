import { THEMES } from "../../utils/constants";
import useEditor from "../../hooks/useEditor";

const ThemeSelector = () => {
  const { theme, setTheme } = useEditor();

  return (
    <div style={{ display: "flex", alignItems: "center", gap: "8px" }}>
      <label
        style={{
          fontSize: "10px",
          fontFamily: "var(--mono)",
          color: "var(--muted)",
          letterSpacing: "0.06em",
          flexShrink: 0,
        }}
      >
        THEME
      </label>
      <select
        value={theme}
        onChange={(e) => setTheme(e.target.value)}
        style={{
          height: "32px",
          padding: "0 10px",
          background: "var(--surface)",
          color: "var(--ink)",
          border: "1.5px solid var(--subtle)",
          borderRadius: "var(--r-sm)",
          fontSize: "12px",
          fontFamily: "var(--mono)",
          cursor: "pointer",
          outline: "none",
          minWidth: "110px",
          transition: "border-color var(--t-fast)",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--fire)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--subtle)")}
      >
        {THEMES.map((t) => (
          <option key={t.value} value={t.value}>
            {t.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default ThemeSelector;
