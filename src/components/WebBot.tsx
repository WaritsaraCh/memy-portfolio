import React, { useEffect, useRef, useState } from "react";
import {
  ArrowDownRight,
  Bot,
  Check,
  Copy,
  ExternalLink,
  MessageCircle,
  RotateCcw,
  Send,
  Sparkles,
  X,
} from "lucide-react";
import {
  generateBotReply,
  getWelcomeReply,
  INITIAL_SUGGESTIONS,
  type BotAction,
} from "@/lib/botKnowledge";

type BotState = "idle" | "walk" | "run" | "sleep" | "happy" | "drag";

interface ChatMessage {
  id: string;
  sender: "bot" | "user";
  text: string;
  actions?: BotAction[];
}

const BOT_WIDTH = 72;
const BOT_HEIGHT = 80;
const EDGE_PADDING = 20;
const HEADER_SAFE_TOP = 76;
const DRAG_THRESHOLD = 6;
const MOUSE_NOTICE_RADIUS = 360;
const MOUSE_STOP_RADIUS = 86;
const MOUSE_ACTIVE_MS = 2600;
const STORAGE_KEY = "memy-web-bot-visible";

const randomRange = (min: number, max: number) =>
  min + Math.random() * (max - min);

const clamp = (value: number, min: number, max: number) =>
  Math.max(min, Math.min(max, value));

const getViewportBounds = () => {
  const maxX = Math.max(
    EDGE_PADDING,
    window.innerWidth - BOT_WIDTH - EDGE_PADDING
  );
  const maxY = Math.max(
    HEADER_SAFE_TOP,
    window.innerHeight - BOT_HEIGHT - EDGE_PADDING
  );
  return {
    minX: EDGE_PADDING,
    maxX,
    minY: HEADER_SAFE_TOP,
    maxY,
  };
};

const createWelcomeMessage = (): ChatMessage => {
  const welcome = getWelcomeReply();
  return {
    id: `welcome-${Date.now()}`,
    sender: "bot",
    text: welcome.text,
    actions: welcome.actions,
  };
};

/** Renders plain text with lightweight **bold** emphasis safely without innerHTML. */
const FormattedText: React.FC<{ text: string }> = ({ text }) => {
  const lines = text.split("\n");
  return (
    <div className="space-y-1 break-words leading-relaxed">
      {lines.map((line, lineIdx) => {
        if (line.trim() === "") {
          return <div key={lineIdx} className="h-1" />;
        }
        const parts = line.split(/(\*\*[^*]+\*\*)/g);
        return (
          <p key={lineIdx}>
            {parts.map((part, partIdx) => {
              if (part.startsWith("**") && part.endsWith("**")) {
                return (
                  <strong
                    key={partIdx}
                    className="font-semibold text-foreground"
                  >
                    {part.slice(2, -2)}
                  </strong>
                );
              }
              return <React.Fragment key={partIdx}>{part}</React.Fragment>;
            })}
          </p>
        );
      })}
    </div>
  );
};

const WebBot: React.FC = () => {
  const [visible, setVisible] = useState<boolean>(() => {
    if (typeof window === "undefined") return true;
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved === null ? true : saved === "true";
  });

  const [chatOpen, setChatOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(() => [
    createWelcomeMessage(),
  ]);
  const [suggestions, setSuggestions] = useState<string[]>(INITIAL_SUGGESTIONS);
  const [inputValue, setInputValue] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [copiedValue, setCopiedValue] = useState<string | null>(null);

  const [botState, setBotState] = useState<BotState>("idle");
  const [facing, setFacing] = useState<1 | -1>(1);
  const [dragTilt, setDragTilt] = useState(0);
  const [isBlinking, setIsBlinking] = useState(false);

  const botElRef = useRef<HTMLButtonElement | null>(null);
  const eyesGroupRef = useRef<SVGGElement | null>(null);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const replyTimeoutRef = useRef<number | undefined>(undefined);

  const chatOpenRef = useRef(chatOpen);
  const stateRef = useRef<BotState>("idle");
  const facingRef = useRef<1 | -1>(1);
  const posRef = useRef<{ x: number; y: number }>({ x: 40, y: 120 });
  const targetRef = useRef<{ x: number; y: number }>({ x: 40, y: 120 });
  const timerRef = useRef<number>(1.2);
  const speedRef = useRef<number>(0);

  // Mouse tracking refs
  const mouseRef = useRef<{ x: number; y: number; activeAt: number }>({
    x: -9999,
    y: -9999,
    activeAt: 0,
  });

  // Drag state refs
  const dragRef = useRef<{
    pointerId: number | null;
    startX: number;
    startY: number;
    offsetX: number;
    offsetY: number;
    lastX: number;
    isDragging: boolean;
    justDragged: boolean;
  }>({
    pointerId: null,
    startX: 0,
    startY: 0,
    offsetX: 0,
    offsetY: 0,
    lastX: 0,
    isDragging: false,
    justDragged: false,
  });

  const applyTransform = () => {
    if (!botElRef.current) return;
    botElRef.current.style.transform = `translate3d(${posRef.current.x.toFixed(1)}px, ${posRef.current.y.toFixed(1)}px, 0)`;
  };

  useEffect(() => {
    chatOpenRef.current = chatOpen;
    if (chatOpen) {
      speedRef.current = 0;
      stateRef.current = "idle";
      setBotState("idle");
      window.setTimeout(() => inputRef.current?.focus(), 120);
    } else {
      timerRef.current = 1.0;
    }
  }, [chatOpen]);

  // Auto-scroll chat to newest message
  useEffect(() => {
    if (!chatOpen) return;
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, chatOpen]);

  // Close chat on Escape
  useEffect(() => {
    if (!chatOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setChatOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [chatOpen]);

  useEffect(() => {
    return () => {
      window.clearTimeout(replyTimeoutRef.current);
    };
  }, []);

  const toggleVisible = (next: boolean) => {
    setVisible(next);
    if (!next) setChatOpen(false);
    localStorage.setItem(STORAGE_KEY, String(next));
  };

  // Track mouse movement globally for eye-tracking & playful following
  useEffect(() => {
    if (!visible) return;

    const handlePointerMoveGlobal = (e: PointerEvent) => {
      if (e.pointerType === "touch") return;
      mouseRef.current.x = e.clientX;
      mouseRef.current.y = e.clientY;
      mouseRef.current.activeAt = performance.now();
    };

    const handlePointerLeave = () => {
      mouseRef.current.activeAt = 0;
    };

    window.addEventListener("pointermove", handlePointerMoveGlobal, {
      passive: true,
    });
    window.addEventListener("pointerleave", handlePointerLeave);
    return () => {
      window.removeEventListener("pointermove", handlePointerMoveGlobal);
      window.removeEventListener("pointerleave", handlePointerLeave);
    };
  }, [visible]);

  // Natural blinking loop
  useEffect(() => {
    if (!visible) return;
    let blinkTimeout: number | undefined;
    let openTimeout: number | undefined;

    const scheduleBlink = () => {
      const delay = randomRange(2200, 5200);
      blinkTimeout = window.setTimeout(() => {
        if (
          stateRef.current !== "sleep" &&
          stateRef.current !== "happy" &&
          stateRef.current !== "drag"
        ) {
          setIsBlinking(true);
          openTimeout = window.setTimeout(() => {
            setIsBlinking(false);
            scheduleBlink();
          }, 130);
        } else {
          scheduleBlink();
        }
      }, delay);
    };

    scheduleBlink();
    return () => {
      window.clearTimeout(blinkTimeout);
      window.clearTimeout(openTimeout);
    };
  }, [visible]);

  // Main autonomous + mouse-interactive movement loop
  useEffect(() => {
    if (!visible) return;

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const bounds = getViewportBounds();
    posRef.current = {
      x: clamp(bounds.maxX - 48, bounds.minX, bounds.maxX),
      y: clamp(bounds.maxY - 24, bounds.minY, bounds.maxY),
    };
    targetRef.current = { ...posRef.current };

    applyTransform();

    if (prefersReducedMotion) {
      stateRef.current = "idle";
      setBotState("idle");
      return;
    }

    const setNextState = (next: BotState) => {
      if (stateRef.current !== next) {
        stateRef.current = next;
        setBotState(next);
      }
    };

    const updateFacing = (dx: number) => {
      if (Math.abs(dx) > 4) {
        const nextFacing: 1 | -1 = dx >= 0 ? 1 : -1;
        if (facingRef.current !== nextFacing) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
      }
    };

    const pickNextAction = () => {
      const b = getViewportBounds();
      const roll = Math.random();

      if (roll < 0.45) {
        targetRef.current = {
          x: randomRange(b.minX, b.maxX),
          y: randomRange(b.minY, b.maxY),
        };
        speedRef.current = randomRange(75, 115);
        setNextState("walk");
      } else if (roll < 0.72) {
        targetRef.current = {
          x: randomRange(b.minX, b.maxX),
          y: randomRange(b.minY, b.maxY),
        };
        speedRef.current = randomRange(175, 230);
        setNextState("run");
      } else if (roll < 0.88) {
        speedRef.current = 0;
        timerRef.current = randomRange(1.6, 3.4);
        setNextState("idle");
      } else {
        speedRef.current = 0;
        timerRef.current = randomRange(4.2, 7.5);
        setNextState("sleep");
      }
    };

    timerRef.current = 1.2;
    setNextState("idle");

    let rafId = 0;
    let lastTime = performance.now();

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.05);
      lastTime = now;

      const botCenterX = posRef.current.x + BOT_WIDTH / 2;
      const botCenterY = posRef.current.y + BOT_HEIGHT / 2;
      const mouseActive =
        mouseRef.current.activeAt > 0 &&
        now - mouseRef.current.activeAt < MOUSE_ACTIVE_MS;

      // Smooth eye tracking toward mouse (compensated for horizontal flip)
      if (eyesGroupRef.current) {
        if (
          mouseActive &&
          stateRef.current !== "sleep" &&
          stateRef.current !== "drag"
        ) {
          const mdx = mouseRef.current.x - botCenterX;
          const mdy = mouseRef.current.y - botCenterY;
          const mdist = Math.hypot(mdx, mdy) || 1;
          const localX = clamp((mdx / mdist) * 2.4 * facingRef.current, -2.4, 2.4);
          const localY = clamp((mdy / mdist) * 1.8, -1.8, 1.8);
          eyesGroupRef.current.style.transform = `translate(${localX.toFixed(2)}px, ${localY.toFixed(2)}px)`;
        } else if (stateRef.current === "walk" || stateRef.current === "run") {
          eyesGroupRef.current.style.transform = "translate(1.8px, 0px)";
        } else {
          eyesGroupRef.current.style.transform = "translate(0px, 0px)";
        }
      }

      // Pause autonomous movement while dragging or chatting
      if (dragRef.current.isDragging || chatOpenRef.current) {
        rafId = window.requestAnimationFrame(tick);
        return;
      }

      const current = stateRef.current;

      // Playful mouse interaction: walk toward cursor if nearby & active
      if (mouseActive && current !== "happy") {
        const mdx = mouseRef.current.x - botCenterX;
        const mdy = mouseRef.current.y - botCenterY;
        const mdist = Math.hypot(mdx, mdy);

        // Wake up if cursor gets very close while sleeping
        if (current === "sleep" && mdist < 90) {
          timerRef.current = 0.8;
          setNextState("idle");
        } else if (
          current !== "sleep" &&
          mdist > MOUSE_STOP_RADIUS &&
          mdist < MOUSE_NOTICE_RADIUS
        ) {
          const b = getViewportBounds();
          const chaseSpeed = mdist > 200 ? 185 : 110;
          const desiredState: BotState = mdist > 200 ? "run" : "walk";

          updateFacing(mdx);
          setNextState(desiredState);

          const step = Math.min(chaseSpeed * dt, mdist - MOUSE_STOP_RADIUS);
          posRef.current.x = clamp(
            posRef.current.x + (mdx / mdist) * step,
            b.minX,
            b.maxX
          );
          posRef.current.y = clamp(
            posRef.current.y + (mdy / mdist) * step,
            b.minY,
            b.maxY
          );
          targetRef.current = { ...posRef.current };
          timerRef.current = 1.4;

          applyTransform();
          rafId = window.requestAnimationFrame(tick);
          return;
        } else if (current !== "sleep" && mdist <= MOUSE_STOP_RADIUS) {
          // Politely stop near cursor and look at it without blocking clicks
          updateFacing(mdx);
          speedRef.current = 0;
          timerRef.current = 1.2;
          setNextState("idle");
          applyTransform();
          rafId = window.requestAnimationFrame(tick);
          return;
        }
      }

      // Standard autonomous roaming
      if (current === "walk" || current === "run") {
        const dx = targetRef.current.x - posRef.current.x;
        const dy = targetRef.current.y - posRef.current.y;
        const dist = Math.hypot(dx, dy);

        updateFacing(dx);

        const step = speedRef.current * dt;
        if (dist <= step + 2) {
          posRef.current.x = targetRef.current.x;
          posRef.current.y = targetRef.current.y;
          speedRef.current = 0;
          timerRef.current = randomRange(1.2, 2.8);
          setNextState("idle");
        } else {
          posRef.current.x += (dx / dist) * step;
          posRef.current.y += (dy / dist) * step;
        }
      } else {
        timerRef.current -= dt;
        if (timerRef.current <= 0) {
          pickNextAction();
        }
      }

      applyTransform();
      rafId = window.requestAnimationFrame(tick);
    };

    const handleResize = () => {
      const b = getViewportBounds();
      posRef.current.x = clamp(posRef.current.x, b.minX, b.maxX);
      posRef.current.y = clamp(posRef.current.y, b.minY, b.maxY);
      targetRef.current.x = clamp(targetRef.current.x, b.minX, b.maxX);
      targetRef.current.y = clamp(targetRef.current.y, b.minY, b.maxY);
      applyTransform();
    };

    window.addEventListener("resize", handleResize);
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.cancelAnimationFrame(rafId);
      window.removeEventListener("resize", handleResize);
    };
  }, [visible]);

  // Pointer drag-and-drop handlers on the bot
  const handleBotPointerDown = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (e.button !== 0) return;
    // Don't start drag when clicking the tiny hide button
    if ((e.target as HTMLElement).closest("[data-hide-bot='true']")) return;

    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      offsetX: e.clientX - posRef.current.x,
      offsetY: e.clientY - posRef.current.y,
      lastX: e.clientX,
      isDragging: false,
      justDragged: false,
    };

    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handleBotPointerMove = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;

    const movedDist = Math.hypot(
      e.clientX - dragRef.current.startX,
      e.clientY - dragRef.current.startY
    );

    if (!dragRef.current.isDragging && movedDist > DRAG_THRESHOLD) {
      dragRef.current.isDragging = true;
      stateRef.current = "drag";
      speedRef.current = 0;
      setBotState("drag");
    }

    if (dragRef.current.isDragging) {
      const b = getViewportBounds();
      const vx = e.clientX - dragRef.current.lastX;
      dragRef.current.lastX = e.clientX;

      posRef.current.x = clamp(
        e.clientX - dragRef.current.offsetX,
        b.minX,
        b.maxX
      );
      posRef.current.y = clamp(
        e.clientY - dragRef.current.offsetY,
        b.minY,
        b.maxY
      );
      targetRef.current = { ...posRef.current };

      if (Math.abs(vx) > 1.5) {
        const nextFacing: 1 | -1 = vx > 0 ? 1 : -1;
        if (facingRef.current !== nextFacing) {
          facingRef.current = nextFacing;
          setFacing(nextFacing);
        }
      }

      setDragTilt(clamp(vx * 1.4, -18, 18));
      applyTransform();
    }
  };

  const finishDrag = (e: React.PointerEvent<HTMLButtonElement>) => {
    if (dragRef.current.pointerId !== e.pointerId) return;

    if (e.currentTarget.hasPointerCapture(e.pointerId)) {
      e.currentTarget.releasePointerCapture(e.pointerId);
    }

    const wasDragging = dragRef.current.isDragging;
    dragRef.current.pointerId = null;
    dragRef.current.isDragging = false;
    setDragTilt(0);

    if (wasDragging) {
      dragRef.current.justDragged = true;
      targetRef.current = { ...posRef.current };
      stateRef.current = "happy";
      timerRef.current = 0.75;
      setBotState("happy");
      // Clear flag right after synthetic click event finishes
      window.setTimeout(() => {
        dragRef.current.justDragged = false;
      }, 0);
    }
  };

  const sendPrompt = (rawText: string) => {
    const clean = rawText.trim();
    if (!clean) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      sender: "user",
      text: clean,
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsTyping(true);

    window.clearTimeout(replyTimeoutRef.current);
    replyTimeoutRef.current = window.setTimeout(() => {
      const reply = generateBotReply(clean);
      const botMsg: ChatMessage = {
        id: `bot-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        sender: "bot",
        text: reply.text,
        actions: reply.actions,
      };
      setMessages((prev) => [...prev, botMsg]);
      if (reply.suggestions && reply.suggestions.length > 0) {
        setSuggestions(reply.suggestions);
      }
      setIsTyping(false);
    }, 240);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendPrompt(inputValue);
  };

  const handleResetChat = () => {
    window.clearTimeout(replyTimeoutRef.current);
    setIsTyping(false);
    setMessages([createWelcomeMessage()]);
    setSuggestions(INITIAL_SUGGESTIONS);
  };

  const handleActionClick = async (action: BotAction) => {
    if (action.type === "prompt") {
      sendPrompt(action.prompt);
      return;
    }

    if (action.type === "scroll") {
      const el = document.getElementById(action.targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
      return;
    }

    if (action.type === "copy") {
      try {
        await navigator.clipboard.writeText(action.value);
        setCopiedValue(action.value);
        window.setTimeout(() => {
          setCopiedValue((prev) => (prev === action.value ? null : prev));
        }, 2000);
      } catch {
        window.location.href = `mailto:${action.value}`;
      }
      return;
    }

    if (action.type === "link") {
      if (action.href.startsWith("mailto:")) {
        window.location.href = action.href;
      } else {
        window.open(action.href, "_blank", "noopener,noreferrer");
      }
    }
  };

  const handleBotClick = () => {
    // Ignore click immediately following a drag-and-drop
    if (dragRef.current.justDragged) return;

    stateRef.current = "happy";
    speedRef.current = 0;
    timerRef.current = 1.0;
    setBotState("happy");
    setChatOpen((prev) => !prev);
  };

  if (!visible) {
    return (
      <button
        type="button"
        onClick={() => toggleVisible(true)}
        aria-label="เรียกน้องบอทกลับมาวิ่งเล่นและแชท"
        title="เรียกน้องบอทกลับมา"
        className="fixed bottom-4 right-4 z-50 flex h-10 items-center gap-2 rounded-full border border-border bg-card/95 px-3.5 text-xs font-medium text-foreground shadow-md backdrop-blur-md transition-all hover:scale-105 hover:border-primary/60 hover:text-primary"
      >
        <Bot className="h-4 w-4 text-primary" />
        <span>คุยกับบอท</span>
      </button>
    );
  }

  const isDragging = botState === "drag";
  const isMoving =
    !chatOpen && !isDragging && (botState === "walk" || botState === "run");
  const isRunning = !chatOpen && !isDragging && botState === "run";
  const isSleeping = !chatOpen && !isDragging && botState === "sleep";
  const isHappy = !isDragging && (botState === "happy" || chatOpen);

  const bodyRotation = isDragging
    ? dragTilt * facing
    : isRunning
      ? 7
      : isMoving
        ? 2.5
        : 0;

  return (
    <div
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden"
      aria-hidden="false"
    >
      {/* Roaming & Draggable Minimal SVG Robot */}
      <button
        ref={botElRef}
        type="button"
        onClick={handleBotClick}
        onPointerDown={handleBotPointerDown}
        onPointerMove={handleBotPointerMove}
        onPointerUp={finishDrag}
        onPointerCancel={finishDrag}
        aria-label={
          chatOpen
            ? "ปิดหน้าต่างแชทน้องบอท"
            : "คลิกเพื่อคุย หรือลากวางน้องบอท"
        }
        aria-expanded={chatOpen}
        title="คลิกเพื่อคุย หรือลากวางย้ายที่ได้"
        className={[
          "group pointer-events-auto fixed left-0 top-0 touch-none select-none bg-transparent p-0 focus:outline-none",
          isDragging ? "cursor-grabbing" : "cursor-grab",
        ].join(" ")}
        style={{
          width: BOT_WIDTH,
          height: BOT_HEIGHT,
          willChange: "transform",
        }}
      >
        {/* Hover prompt pill */}
        {!chatOpen && !isDragging && (
          <span className="pointer-events-none absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full border border-border bg-card/95 px-2.5 py-0.5 text-[11px] font-medium text-foreground opacity-0 shadow-sm backdrop-blur-sm transition-opacity group-hover:opacity-100">
            คลิกคุย · ลากวางได้ 💬
          </span>
        )}

        {/* Subtle hide button on hover */}
        <span
          data-hide-bot="true"
          role="button"
          tabIndex={0}
          aria-label="ซ่อนน้องบอท"
          title="ซ่อนน้องบอท"
          onClick={(e) => {
            e.stopPropagation();
            toggleVisible(false);
          }}
          onKeyDown={(e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              e.stopPropagation();
              toggleVisible(false);
            }
          }}
          className="absolute -right-2 -top-2 flex h-5 w-5 cursor-pointer items-center justify-center rounded-full border border-border bg-card text-muted-foreground opacity-0 shadow-sm transition-opacity hover:border-primary hover:text-primary group-hover:opacity-100"
        >
          <X className="h-3 w-3" />
        </span>

        {/* Sleeping Zzz particles */}
        {isSleeping && (
          <div className="pointer-events-none absolute -right-1 -top-4 font-mono text-[10px] font-bold text-primary">
            <span className="webbot-zzz absolute left-0 top-0">z</span>
            <span className="webbot-zzz-delay absolute left-2 -top-1 text-[12px]">
              Z
            </span>
          </div>
        )}

        {/* Robot body wrapper */}
        <div
          className={[
            "h-full w-full transition-transform duration-200",
            botState === "happy" ? "webbot-hop" : "",
            isSleeping ? "translate-y-1.5" : "",
            isDragging ? "-translate-y-1.5 scale-110" : "",
          ].join(" ")}
        >
          <div
            className="h-full w-full transition-transform duration-100"
            style={{
              transform: `scaleX(${facing}) rotate(${bodyRotation}deg)`,
            }}
          >
            <svg
              viewBox="0 0 52 58"
              width={BOT_WIDTH}
              height={BOT_HEIGHT}
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
              className="overflow-visible drop-shadow-sm"
            >
              {/* Ground shadow */}
              <ellipse
                cx="26"
                cy="55"
                rx={
                  isDragging
                    ? "8"
                    : botState === "happy"
                      ? "10"
                      : isSleeping
                        ? "16"
                        : "14"
                }
                ry="2.6"
                className={[
                  "fill-foreground/15 transition-all duration-200",
                  isDragging ? "opacity-40" : "opacity-100",
                ].join(" ")}
              />

              {/* Legs */}
              <g
                className={
                  isDragging
                    ? "webbot-dangle-left"
                    : isRunning
                      ? "webbot-leg-left-fast"
                      : isMoving
                        ? "webbot-leg-left"
                        : ""
                }
                style={{ transformOrigin: "20px 44px" }}
              >
                <rect
                  x="17"
                  y={isSleeping ? "44" : "43"}
                  width="6"
                  height={isSleeping ? "5" : "9"}
                  rx="3"
                  className="fill-card stroke-foreground/85"
                  strokeWidth="2"
                />
              </g>
              <g
                className={
                  isDragging
                    ? "webbot-dangle-right"
                    : isRunning
                      ? "webbot-leg-right-fast"
                      : isMoving
                        ? "webbot-leg-right"
                        : ""
                }
                style={{ transformOrigin: "32px 44px" }}
              >
                <rect
                  x="29"
                  y={isSleeping ? "44" : "43"}
                  width="6"
                  height={isSleeping ? "5" : "9"}
                  rx="3"
                  className="fill-card stroke-foreground/85"
                  strokeWidth="2"
                />
              </g>

              {/* Torso + Head */}
              <g
                className={
                  isRunning
                    ? "webbot-bob-fast"
                    : isMoving
                      ? "webbot-bob"
                      : isSleeping
                        ? "webbot-breathe"
                        : ""
                }
              >
                {/* Antenna */}
                <line
                  x1="26"
                  y1="14"
                  x2="26"
                  y2="7"
                  className="stroke-foreground/80"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
                <circle
                  cx="26"
                  cy="5.5"
                  r="3"
                  className={[
                    "fill-primary stroke-foreground/80 transition-opacity",
                    isSleeping ? "animate-pulse opacity-65" : "opacity-100",
                  ].join(" ")}
                  strokeWidth="1.5"
                />

                {/* Side bolts */}
                <rect
                  x="6"
                  y="24"
                  width="4"
                  height="9"
                  rx="2"
                  className="fill-secondary stroke-foreground/80"
                  strokeWidth="1.8"
                />
                <rect
                  x="42"
                  y="24"
                  width="4"
                  height="9"
                  rx="2"
                  className="fill-secondary stroke-foreground/80"
                  strokeWidth="1.8"
                />

                {/* Main capsule body */}
                <rect
                  x="10"
                  y="14"
                  width="32"
                  height="31"
                  rx="11"
                  className="fill-card stroke-foreground/85"
                  strokeWidth="2"
                />

                {/* Visor screen */}
                <rect
                  x="14.5"
                  y="19.5"
                  width="23"
                  height="15"
                  rx="6"
                  className="fill-zinc-900 dark:fill-zinc-950"
                />

                {/* Eyes (tracked directly via ref for smooth 60fps mouse follow) */}
                <g
                  ref={eyesGroupRef}
                  style={{ transition: "transform 80ms ease-out" }}
                >
                  {isDragging ? (
                    <>
                      <circle
                        cx="21.3"
                        cy="27"
                        r="2.8"
                        className="stroke-primary"
                        strokeWidth="2"
                        fill="none"
                      />
                      <circle
                        cx="30.7"
                        cy="27"
                        r="2.8"
                        className="stroke-primary"
                        strokeWidth="2"
                        fill="none"
                      />
                    </>
                  ) : isSleeping ? (
                    <>
                      <path
                        d="M19 27.5 H23.5"
                        className="stroke-primary/80"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                      <path
                        d="M28.5 27.5 H33"
                        className="stroke-primary/80"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                      />
                    </>
                  ) : isHappy ? (
                    <>
                      <path
                        d="M19 28 Q21.2 24.5 23.5 28"
                        className="stroke-primary"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        fill="none"
                      />
                      <path
                        d="M28.5 28 Q30.8 24.5 33 28"
                        className="stroke-primary"
                        strokeWidth="2.3"
                        strokeLinecap="round"
                        fill="none"
                      />
                    </>
                  ) : isBlinking ? (
                    <>
                      <line
                        x1="19"
                        y1="27"
                        x2="23.5"
                        y2="27"
                        className="stroke-primary"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                      <line
                        x1="28.5"
                        y1="27"
                        x2="33"
                        y2="27"
                        className="stroke-primary"
                        strokeWidth="2"
                        strokeLinecap="round"
                      />
                    </>
                  ) : (
                    <>
                      <rect
                        x="19.2"
                        y="24.2"
                        width="4.2"
                        height="5.6"
                        rx="2.1"
                        className="fill-primary"
                      />
                      <rect
                        x="28.6"
                        y="24.2"
                        width="4.2"
                        height="5.6"
                        rx="2.1"
                        className="fill-primary"
                      />
                    </>
                  )}
                </g>

                {/* Chest status dot */}
                <circle
                  cx="26"
                  cy="39.5"
                  r="1.8"
                  className={
                    isRunning || isDragging
                      ? "fill-primary"
                      : isSleeping
                        ? "fill-muted-foreground/50"
                        : "fill-primary/75"
                  }
                />
              </g>
            </svg>
          </div>
        </div>
      </button>

      {/* Interactive Chat Panel */}
      {chatOpen && (
        <section
          role="dialog"
          aria-label="แชทกับน้องบอท Portfolio"
          className="pointer-events-auto fixed bottom-4 right-4 z-50 flex h-[min(540px,calc(100vh-5.5rem))] w-[calc(100vw-2rem)] max-w-[380px] flex-col overflow-hidden rounded-2xl border border-border bg-card/95 text-card-foreground shadow-2xl backdrop-blur-md"
        >
          {/* Header */}
          <div className="flex items-center justify-between border-b border-border bg-secondary/40 px-4 py-3">
            <div className="flex items-center gap-2.5">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-primary/15 text-primary">
                <Bot className="h-4 w-4" />
              </div>
              <div>
                <h2 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                  Portfolio Bot
                  <span className="inline-block h-2 w-2 rounded-full bg-primary" />
                </h2>
                <p className="text-[11px] text-muted-foreground">
                  ถามเรื่องโปรเจกต์ สกิล หรือติดต่อได้ทันที
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <button
                type="button"
                onClick={handleResetChat}
                aria-label="เริ่มแชทใหม่"
                title="เริ่มแชทใหม่"
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <RotateCcw className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => setChatOpen(false)}
                aria-label="ปิดหน้าต่างแชท"
                title="ปิดแชท (น้องจะกลับไปวิ่งเล่น)"
                className="flex h-7 w-7 items-center justify-center rounded-md text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3.5 text-xs sm:text-[13px]">
            {messages.map((msg) => {
              const isUser = msg.sender === "user";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <div
                    className={[
                      "max-w-[88%] rounded-2xl px-3.5 py-2.5",
                      isUser
                        ? "rounded-br-sm bg-primary text-primary-foreground"
                        : "rounded-bl-sm border border-border bg-secondary/50 text-foreground",
                    ].join(" ")}
                  >
                    {isUser ? (
                      <p className="whitespace-pre-wrap break-words leading-relaxed">
                        {msg.text}
                      </p>
                    ) : (
                      <FormattedText text={msg.text} />
                    )}
                  </div>

                  {/* Interactive Action Buttons inside Bot Reply */}
                  {!isUser && msg.actions && msg.actions.length > 0 && (
                    <div className="mt-2 flex max-w-[92%] flex-wrap gap-1.5">
                      {msg.actions.map((action, idx) => {
                        const isCopied =
                          action.type === "copy" &&
                          copiedValue === action.value;
                        return (
                          <button
                            key={`${msg.id}-act-${idx}`}
                            type="button"
                            onClick={() => handleActionClick(action)}
                            className="inline-flex items-center gap-1 rounded-lg border border-border bg-background/90 px-2.5 py-1 text-[11px] font-medium text-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-accent-foreground"
                          >
                            {action.type === "copy" &&
                              (isCopied ? (
                                <Check className="h-3 w-3 text-primary" />
                              ) : (
                                <Copy className="h-3 w-3 text-muted-foreground" />
                              ))}
                            {action.type === "link" && (
                              <ExternalLink className="h-3 w-3 text-muted-foreground" />
                            )}
                            {action.type === "scroll" && (
                              <ArrowDownRight className="h-3 w-3 text-muted-foreground" />
                            )}
                            {action.type === "prompt" && (
                              <Sparkles className="h-3 w-3 text-primary" />
                            )}
                            <span>
                              {isCopied ? "คัดลอกอีเมลแล้ว!" : action.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  )}
                </div>
              );
            })}

            {isTyping && (
              <div className="flex items-start">
                <div className="rounded-2xl rounded-bl-sm border border-border bg-secondary/50 px-3.5 py-2 text-muted-foreground">
                  <span className="inline-flex items-center gap-1">
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.2s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary [animation-delay:-0.1s]" />
                    <span className="h-1.5 w-1.5 animate-bounce rounded-full bg-primary" />
                  </span>
                </div>
              </div>
            )}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Reply Chips */}
          {suggestions.length > 0 && (
            <div className="flex flex-wrap gap-1.5 border-t border-border/60 bg-background/50 px-3.5 py-2">
              {suggestions.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => sendPrompt(chip)}
                  className="inline-flex items-center gap-1 rounded-full border border-border bg-card px-2.5 py-1 text-[11px] font-medium text-muted-foreground transition-colors hover:border-primary/60 hover:bg-accent hover:text-accent-foreground"
                >
                  <MessageCircle className="h-2.5 w-2.5 text-primary" />
                  {chip}
                </button>
              ))}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="flex items-center gap-2 border-t border-border bg-card px-3 py-2.5"
          >
            <input
              ref={inputRef}
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="พิมพ์ถามเรื่องโปรเจกต์ สกิล หรือติดต่อ..."
              className="flex-1 rounded-xl border border-input bg-background px-3 py-2 text-xs text-foreground placeholder:text-muted-foreground focus:border-primary focus:outline-none sm:text-[13px]"
            />
            <button
              type="submit"
              disabled={!inputValue.trim()}
              aria-label="ส่งข้อความ"
              className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-primary text-primary-foreground transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Send className="h-4 w-4" />
            </button>
          </form>
        </section>
      )}
    </div>
  );
};

export default WebBot;
