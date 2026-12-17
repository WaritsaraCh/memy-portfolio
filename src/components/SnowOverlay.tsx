import React, { useEffect, useRef, useState } from "react";
import Snowfall from "react-snowfall";
import { RotateCcw, Snowflake } from "lucide-react";
import { Button } from "@/components/ui/button";

export interface SnowConfig {
  enabled: boolean;
  color: string; // "auto" or hex color
  count: number; // 20 - 250
  speed: number; // 0.5 - 3
  wind: number; // -3 - 3
  size: number; // 1 - 6
}

export const DEFAULT_SNOW_CONFIG: SnowConfig = {
  enabled: false,
  color: "auto",
  count: 100,
  speed: 1,
  wind: 0.4,
  size: 3.5,
};

const STORAGE_KEY = "memy-snow-config";

const COLOR_PRESETS: Array<{ label: string; value: string; preview: string }> =
  [
    {
      label: "อัตโนมัติ (ตามธีม)",
      value: "auto",
      preview: "linear-gradient(135deg, #64748b 50%, #ffffff 50%)",
    },
    { label: "ขาว", value: "#ffffff", preview: "#ffffff" },
    { label: "ฟ้าไอซ์", value: "#7dd3fc", preview: "#7dd3fc" },
    { label: "เขียวมิ้นต์", value: "#34d399", preview: "#34d399" },
    { label: "ชมพูซากุระ", value: "#f9a8d4", preview: "#f9a8d4" },
    { label: "ทองอ่อน", value: "#fcd34d", preview: "#fcd34d" },
  ];

export function loadSnowConfig(): SnowConfig {
  if (typeof window === "undefined") return DEFAULT_SNOW_CONFIG;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return DEFAULT_SNOW_CONFIG;
    const parsed = JSON.parse(raw) as Partial<SnowConfig>;
    return {
      enabled:
        typeof parsed.enabled === "boolean"
          ? parsed.enabled
          : DEFAULT_SNOW_CONFIG.enabled,
      color:
        typeof parsed.color === "string"
          ? parsed.color
          : DEFAULT_SNOW_CONFIG.color,
      count:
        typeof parsed.count === "number"
          ? parsed.count
          : DEFAULT_SNOW_CONFIG.count,
      speed:
        typeof parsed.speed === "number"
          ? parsed.speed
          : DEFAULT_SNOW_CONFIG.speed,
      wind:
        typeof parsed.wind === "number" ? parsed.wind : DEFAULT_SNOW_CONFIG.wind,
      size:
        typeof parsed.size === "number" ? parsed.size : DEFAULT_SNOW_CONFIG.size,
    };
  } catch {
    return DEFAULT_SNOW_CONFIG;
  }
}

export function saveSnowConfig(config: SnowConfig) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Ignore storage errors
  }
}

interface SnowOverlayProps {
  config: SnowConfig;
}

const SnowOverlay: React.FC<SnowOverlayProps> = ({ config }) => {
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

  if (!config.enabled) return null;

  const resolvedColor =
    config.color === "auto"
      ? isDark
        ? "rgba(255, 255, 255, 0.85)"
        : "rgba(100, 116, 139, 0.55)"
      : config.color;

  const minRadius = Math.max(0.8, Number((config.size * 0.4).toFixed(1)));
  const maxRadius = Math.max(minRadius + 0.5, config.size);
  const minSpeed = Number((0.4 * config.speed).toFixed(2));
  const maxSpeed = Number((1.6 * config.speed).toFixed(2));
  const minWind = Number((config.wind - 0.5).toFixed(2));
  const maxWind = Number((config.wind + 0.5).toFixed(2));

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-30 h-screen w-screen overflow-hidden"
    >
      <Snowfall
        color={resolvedColor}
        snowflakeCount={config.count}
        radius={[minRadius, maxRadius]}
        speed={[minSpeed, maxSpeed]}
        wind={[minWind, maxWind]}
      />
    </div>
  );
};

interface SnowControlButtonProps {
  config: SnowConfig;
  onChange: (next: SnowConfig) => void;
}

export const SnowControlButton: React.FC<SnowControlButtonProps> = ({
  config,
  onChange,
}) => {
  const [open, setOpen] = useState(false);
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (!open) return;

    const handleClickOutside = (e: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(e.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };

    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const update = (patch: Partial<SnowConfig>) => {
    onChange({ ...config, ...patch });
  };

  return (
    <div ref={containerRef} className="relative">
      <Button
        variant="ghost"
        size="icon"
        onClick={() => setOpen((prev) => !prev)}
        aria-label="ตั้งค่าหิมะ"
        aria-expanded={open}
        title="เปิด-ปิด และตั้งค่าหิมะ"
        className="relative"
      >
        <Snowflake
          className={[
            "h-4 w-4 transition-colors",
            config.enabled ? "text-primary" : "text-muted-foreground",
          ].join(" ")}
        />
        {config.enabled && (
          <span className="absolute right-1.5 top-1.5 h-1.5 w-1.5 rounded-full bg-primary" />
        )}
      </Button>

      {open && (
        <div
          role="dialog"
          aria-label="ตั้งค่าเอฟเฟกต์หิมะ"
          className="absolute right-0 top-11 z-50 w-72 rounded-xl border border-border bg-card/95 p-4 text-card-foreground shadow-xl backdrop-blur-md"
        >
          {/* Header & On/Off Switch */}
          <div className="mb-3.5 flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Snowflake className="h-4 w-4 text-primary" />
              <span className="text-sm font-semibold text-foreground">
                เอฟเฟกต์หิมะ
              </span>
            </div>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                onClick={() => onChange(DEFAULT_SNOW_CONFIG)}
                title="รีเซ็ตค่าเริ่มต้น"
                aria-label="รีเซ็ตค่าเริ่มต้น"
                className="flex h-6 w-6 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                role="switch"
                aria-checked={config.enabled}
                onClick={() => update({ enabled: !config.enabled })}
                className={[
                  "relative inline-flex h-5 w-9 items-center rounded-full transition-colors",
                  config.enabled ? "bg-primary" : "bg-secondary",
                ].join(" ")}
              >
                <span
                  className={[
                    "inline-block h-3.5 w-3.5 rounded-full bg-background shadow-sm transition-transform",
                    config.enabled ? "translate-x-4" : "translate-x-1",
                  ].join(" ")}
                />
              </button>
            </div>
          </div>

          <div
            className={[
              "space-y-3.5 transition-opacity",
              config.enabled ? "opacity-100" : "pointer-events-none opacity-45",
            ].join(" ")}
          >
            {/* Color Presets + Custom Picker */}
            <div>
              <div className="mb-1.5 flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">สีหิมะ</span>
                <span className="font-mono text-[11px] text-muted-foreground">
                  {config.color === "auto" ? "Auto" : config.color}
                </span>
              </div>
              <div className="flex items-center gap-2">
                {COLOR_PRESETS.map((preset) => {
                  const active = config.color === preset.value;
                  return (
                    <button
                      key={preset.value}
                      type="button"
                      onClick={() => update({ color: preset.value })}
                      title={preset.label}
                      aria-label={preset.label}
                      className={[
                        "h-6 w-6 rounded-full border transition-transform hover:scale-110",
                        active
                          ? "border-primary ring-2 ring-primary/40"
                          : "border-border",
                      ].join(" ")}
                      style={{ background: preset.preview }}
                    />
                  );
                })}

                {/* Custom Color Input */}
                <label
                  title="เลือกสีเอง"
                  className="relative flex h-6 w-6 cursor-pointer items-center justify-center overflow-hidden rounded-full border border-dashed border-muted-foreground/60 text-[10px] font-bold text-muted-foreground transition-transform hover:scale-110 hover:border-primary"
                >
                  <span>+</span>
                  <input
                    type="color"
                    value={config.color === "auto" ? "#ffffff" : config.color}
                    onChange={(e) => update({ color: e.target.value })}
                    aria-label="เลือกสีหิมะเอง"
                    className="absolute inset-0 cursor-pointer opacity-0"
                  />
                </label>
              </div>
            </div>

            {/* Density Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">
                  ปริมาณหิมะ
                </span>
                <span className="font-mono text-[11px] text-foreground">
                  {config.count}
                </span>
              </div>
              <input
                type="range"
                min={20}
                max={250}
                step={10}
                value={config.count}
                onChange={(e) => update({ count: Number(e.target.value) })}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            {/* Speed Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">
                  ความเร็วตก
                </span>
                <span className="font-mono text-[11px] text-foreground">
                  {config.speed.toFixed(1)}x
                </span>
              </div>
              <input
                type="range"
                min={0.5}
                max={3}
                step={0.1}
                value={config.speed}
                onChange={(e) => update({ speed: Number(e.target.value) })}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            {/* Wind Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">แรงลม</span>
                <span className="font-mono text-[11px] text-foreground">
                  {config.wind > 0
                    ? `→ ${config.wind.toFixed(1)}`
                    : config.wind < 0
                      ? `← ${Math.abs(config.wind).toFixed(1)}`
                      : "0.0"}
                </span>
              </div>
              <input
                type="range"
                min={-3}
                max={3}
                step={0.2}
                value={config.wind}
                onChange={(e) => update({ wind: Number(e.target.value) })}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>

            {/* Size Slider */}
            <div className="space-y-1">
              <div className="flex items-center justify-between text-xs">
                <span className="font-medium text-muted-foreground">
                  ขนาดเกล็ด
                </span>
                <span className="font-mono text-[11px] text-foreground">
                  {config.size.toFixed(1)}px
                </span>
              </div>
              <input
                type="range"
                min={1.5}
                max={6.5}
                step={0.5}
                value={config.size}
                onChange={(e) => update({ size: Number(e.target.value) })}
                className="h-1.5 w-full cursor-pointer accent-primary"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SnowOverlay;
