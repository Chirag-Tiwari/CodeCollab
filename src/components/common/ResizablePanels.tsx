import React, { useState, useRef, useCallback, useEffect } from "react";

type ResizablePanelsProps = {
  top: React.ReactNode;
  bottom: React.ReactNode;
  defaultTopSize?: number;
  minTopSize?: number;
  minBottomSize?: number;
};

const ResizablePanels = ({
  top,
  bottom,
  defaultTopSize = 65,
  minTopSize = 20,
  minBottomSize = 15,
}: ResizablePanelsProps) => {
  const [topSize, setTopSize] = useState(defaultTopSize);
  const containerRef = useRef<HTMLDivElement>(null);
  const isDragging = useRef(false);

  const onMouseDown = useCallback((e: React.MouseEvent) => {
    e.preventDefault();
    isDragging.current = true;
    document.body.style.cursor = "row-resize";
    document.body.style.userSelect = "none";
  }, []);

  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging.current || !containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      let newTop = ((e.clientY - rect.top) / rect.height) * 100;
      newTop = Math.max(minTopSize, Math.min(100 - minBottomSize, newTop));
      setTopSize(newTop);
    },
    [minTopSize, minBottomSize]
  );

  const onMouseUp = useCallback(() => {
    isDragging.current = false;
    document.body.style.cursor = "";
    document.body.style.userSelect = "";
  }, []);

  useEffect(() => {
    window.addEventListener("mousemove", onMouseMove);
    window.addEventListener("mouseup", onMouseUp);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.removeEventListener("mouseup", onMouseUp);
    };
  }, [onMouseMove, onMouseUp]);

  return (
    <div
      ref={containerRef}
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Top */}
      <div
        style={{
          height: `${topSize}%`,
          overflow: "hidden",
          position: "relative",
        }}
      >
        {top}
      </div>

      {/* Drag Handle */}
      <div
        onMouseDown={onMouseDown}
        className="
    h-2
    cursor-row-resize
    flex
    items-center
    justify-center
    transition
    hover:bg-[var(--bg-elevated)]
  "
        style={{
          background: "var(--bg-surface)",
          borderTop: "1px solid var(--border)",
          borderBottom: "1px solid var(--border)",
        }}
      >
        <div className="flex gap-1">
          {[0, 1, 2].map((i) => (
            <div
              key={i}
              className="w-1 h-1 rounded-full"
              style={{ background: "var(--border-light)" }}
            />
          ))}
        </div>
      </div>

      {/* Bottom */}
      <div style={{ flex: 1, overflow: "hidden", position: "relative" }}>
        {bottom}
      </div>
    </div>
  );
};

export default ResizablePanels;
