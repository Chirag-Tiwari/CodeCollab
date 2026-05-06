import { getLanguageOptions } from "../../utils/languageConfig";
import useEditor from "../../hooks/useEditor";

const LanguageSelector = () => {
  const { language, setLanguage } = useEditor();
  const options = getLanguageOptions();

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
        LANG
      </label>
      <select
        value={language}
        onChange={(e) => setLanguage(e.target.value)}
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
          minWidth: "120px",
          transition: "border-color var(--t-fast)",
        }}
        onFocus={(e) => (e.currentTarget.style.borderColor = "var(--fire)")}
        onBlur={(e) => (e.currentTarget.style.borderColor = "var(--subtle)")}
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default LanguageSelector;
