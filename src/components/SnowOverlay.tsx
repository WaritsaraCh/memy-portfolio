import React, { useEffect, useState } from "react";
import Snowfall from "react-snowfall";

const SnowOverlay: React.FC = () => {
  const [isDark, setIsDark] = useState(false);

  useEffect(() => {
    const syncTheme = () => {
      setIsDark(document.documentElement.classList.contains("dark"));
    };

    syncTheme();

    const observer = new MutationObserver(syncTheme);
    observer.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ["class"],
    });

    return () => observer.disconnect();
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-40 h-screen w-screen overflow-hidden"
    >
      <Snowfall
        color={isDark ? "rgba(255, 255, 255, 0.85)" : "rgba(100, 116, 139, 0.55)"}
        snowflakeCount={100}
        radius={[1.5, 4.2]}
        speed={[0.6, 1.8]}
        wind={[-0.4, 1.0]}
      />
    </div>
  );
};

export default SnowOverlay;
