import {
  useState,
  useEffect,
  useLayoutEffect,
  useRef,
  useCallback,
} from "react";
import { createPortal } from "react-dom";
import { HelpCircle } from "lucide-react";
import { C, GR, IN } from "./shared.jsx";

// Interactive step-by-step UI tour: dims the screen, spotlights one element at
// a time and shows a small card next to it with "Back / Next".
//
// Mark an element with data-tour="name" and point a step at it:
//   { target: "name", title: "...", text: "..." }
// A step with no target (or whose element is not on screen) is shown as a
// centered card. A step with skipIfMissing: true is left out when its element
// is not on screen. Plain ASCII only in this file (Windows/PowerShell safe).

const PAD = 6; // space around the highlighted element
const GAP = 14; // space between the element and the card
const MARGIN = 12; // keep the card this far from the screen edge
const DIM = "rgba(7,24,38,0.78)";

const seenKey = (k) => `gv-tour-${k}`;
export function hasSeenTour(k) {
  try {
    return localStorage.getItem(seenKey(k)) === "1";
  } catch {
    return false;
  }
}
export function markTourSeen(k) {
  try {
    localStorage.setItem(seenKey(k), "1");
  } catch {
    /* storage blocked: the tour just shows again next time */
  }
}

// Open / close state for one tour. With auto: true the tour opens by itself the
// first time (once `ready` is true) and never again on that device.
export function useTour(
  tourKey,
  { auto = false, ready = true, delay = 900 } = {},
) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    if (!auto || !ready || hasSeenTour(tourKey)) return undefined;
    const t = setTimeout(() => setOpen(true), delay);
    return () => clearTimeout(t);
  }, [auto, ready, tourKey, delay]);
  return {
    open,
    start: () => setOpen(true),
    close: () => {
      markTourSeen(tourKey);
      setOpen(false);
    },
  };
}

// Round "?" button that replays a tour. Position it with the style prop.
export function TourButton({
  onClick,
  style,
  label = "How to use this app",
  iconColor = C.navy,
  ...rest
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      title={label}
      aria-label={label}
      {...rest}
      style={{
        position: "absolute",
        zIndex: 600,
        width: 38,
        height: 38,
        borderRadius: "50%",
        background: "rgba(255,255,255,0.95)",
        border: "none",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        boxShadow: "0 4px 16px rgba(0,0,0,0.2)",
        cursor: "pointer",
        ...style,
      }}
    >
      <HelpCircle size={18} color={iconColor} />
    </button>
  );
}

const clamp = (v, lo, hi) => Math.max(lo, Math.min(hi, v));
const find = (name) =>
  name ? document.querySelector(`[data-tour="${name}"]`) : null;
// Centers the element inside every ancestor that really scrolls (the bottom
// sheet, the admin tab bar). scrollIntoView() is not used: it also scrolls
// overflow:hidden containers and would push the whole app layout out of place.
function scrollToCenter(el) {
  let p = el.parentElement;
  while (p && p !== document.body) {
    const cs = getComputedStyle(p);
    const er = el.getBoundingClientRect();
    const pr = p.getBoundingClientRect();
    if (
      (cs.overflowY === "auto" || cs.overflowY === "scroll") &&
      p.scrollHeight > p.clientHeight + 1
    ) {
      p.scrollTop += er.top + er.height / 2 - (pr.top + pr.height / 2);
    }
    if (
      (cs.overflowX === "auto" || cs.overflowX === "scroll") &&
      p.scrollWidth > p.clientWidth + 1
    ) {
      p.scrollLeft += er.left + er.width / 2 - (pr.left + pr.width / 2);
    }
    p = p.parentElement;
  }
}

// On screen = exists and has a size (a wrapper around nothing does not count).
const isShown = (name) => {
  const el = find(name);
  if (!el) return false;
  const b = el.getBoundingClientRect();
  return b.width > 0 || b.height > 0;
};

// large = bigger text and buttons, for the touchscreen kiosk.
export default function Tour({ steps, open, onClose, large = false }) {
  const [list, setList] = useState([]);
  const [i, setI] = useState(0);
  const [rect, setRect] = useState(null);
  const [vp, setVp] = useState({ w: 360, h: 640 });
  const [tip, setTip] = useState({ w: 340, h: 170 });
  const tipRef = useRef(null);
  const listRef = useRef(list);
  listRef.current = list;

  // Work out which steps apply right now, every time the tour is opened.
  useEffect(() => {
    if (!open) return;
    const ok = steps.filter((s) => !(s.skipIfMissing && !isShown(s.target)));
    setList(ok.length ? ok : steps);
    setI(0);
  }, [open]); // eslint-disable-line react-hooks/exhaustive-deps

  const step = list[i];

  const measure = useCallback(() => {
    setVp((v) =>
      v.w === window.innerWidth && v.h === window.innerHeight
        ? v
        : { w: window.innerWidth, h: window.innerHeight },
    );
    const s = listRef.current[i];
    const el = s && find(s.target);
    if (!el) {
      setRect((r) => (r === null ? r : null));
      return;
    }
    const b = el.getBoundingClientRect();
    if (b.width === 0 && b.height === 0) {
      setRect((r) => (r === null ? r : null));
      return;
    }
    setRect((r) =>
      r &&
      Math.abs(r.top - b.top) < 0.5 &&
      Math.abs(r.left - b.left) < 0.5 &&
      Math.abs(r.width - b.width) < 0.5 &&
      Math.abs(r.height - b.height) < 0.5
        ? r
        : { top: b.top, left: b.left, width: b.width, height: b.height },
    );
  }, [i]);

  // On every step: run its before() hook, scroll the element into view, and
  // measure again after the scroll and any animation has settled.
  useEffect(() => {
    if (!open || !step) return undefined;
    if (step.before) step.before();
    const el = find(step.target);
    if (el) scrollToCenter(el);
    measure();
    const t1 = setTimeout(measure, 120);
    const t2 = setTimeout(measure, 450);
    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [open, i, list]); // eslint-disable-line react-hooks/exhaustive-deps

  // Keep the spotlight on the element if the layout moves (resize, scroll,
  // the bottom sheet sliding).
  useEffect(() => {
    if (!open) return undefined;
    const id = setInterval(measure, 400);
    window.addEventListener("resize", measure);
    window.addEventListener("scroll", measure, true);
    return () => {
      clearInterval(id);
      window.removeEventListener("resize", measure);
      window.removeEventListener("scroll", measure, true);
    };
  }, [open, measure]);

  const last = i >= list.length - 1;
  const finish = useCallback(() => onClose && onClose(), [onClose]);
  const next = useCallback(() => {
    if (last) finish();
    else setI((n) => n + 1);
  }, [last, finish]);
  const back = useCallback(() => setI((n) => Math.max(0, n - 1)), []);

  // Arrow keys and Escape. Enter is NOT used: the kiosk's NFC reader types
  // digits followed by Enter, which must never skip a step.
  useEffect(() => {
    if (!open) return undefined;
    const onKey = (e) => {
      if (e.key === "Escape") finish();
      else if (e.key === "ArrowRight") next();
      else if (e.key === "ArrowLeft") back();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open, finish, next, back]);

  // Measure the card so it can be placed above or below the element.
  useLayoutEffect(() => {
    const el = tipRef.current;
    if (!el) return;
    const w = el.offsetWidth;
    const h = el.offsetHeight;
    setTip((t) => (t.w === w && t.h === h ? t : { w, h }));
  });

  if (!open || !step) return null;

  const cardW = Math.min(large ? 480 : 340, vp.w - MARGIN * 2);
  let left = (vp.w - cardW) / 2;
  let top = (vp.h - tip.h) / 2;
  let arrow = null; // { x, side: "top" | "bottom" }

  if (rect) {
    const cx = rect.left + rect.width / 2;
    left = clamp(cx - cardW / 2, MARGIN, vp.w - cardW - MARGIN);
    const below = rect.top + rect.height + PAD + GAP;
    const spaceBelow = vp.h - below - MARGIN;
    const spaceAbove = rect.top - PAD - GAP - MARGIN;
    let place = step.placement;
    if (place !== "top" && place !== "bottom") {
      place =
        spaceBelow >= tip.h ? "bottom" : spaceAbove >= tip.h ? "top" : "center";
    }
    if (place === "bottom") {
      top = below;
      arrow = { x: clamp(cx - left, 22, cardW - 22), side: "top" };
    } else if (place === "top") {
      top = rect.top - PAD - GAP - tip.h;
      arrow = { x: clamp(cx - left, 22, cardW - 22), side: "bottom" };
    }
    top = clamp(top, MARGIN, Math.max(MARGIN, vp.h - tip.h - MARGIN));
  }

  const linkBtn = {
    background: "transparent",
    border: "none",
    color: "rgba(255,255,255,0.7)",
    fontFamily: IN,
    fontWeight: 600,
    fontSize: large ? 17 : 13.5,
    padding: "10px 8px",
    minHeight: large ? 56 : 44,
    cursor: "pointer",
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="App tour"
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9000,
        background: rect ? "transparent" : DIM,
      }}
    >
      {rect && (
        <div
          style={{
            position: "fixed",
            top: rect.top - PAD,
            left: rect.left - PAD,
            width: rect.width + PAD * 2,
            height: rect.height + PAD * 2,
            borderRadius: 14,
            boxShadow: `0 0 0 9999px ${DIM}, 0 0 0 3px ${C.yellow}`,
            transition: "top .25s, left .25s, width .25s, height .25s",
            pointerEvents: "none",
          }}
        />
      )}

      <div
        ref={tipRef}
        style={{
          position: "fixed",
          top,
          left,
          width: cardW,
          boxSizing: "border-box",
          background: C.navy,
          color: "#fff",
          borderRadius: 20,
          padding: "18px 18px 12px",
          boxShadow: "0 12px 40px rgba(0,0,0,0.5)",
          border: "1px solid rgba(255,255,255,0.12)",
          transition: "top .25s, left .25s",
        }}
      >
        {arrow && (
          <div
            style={{
              position: "absolute",
              left: arrow.x - 8,
              [arrow.side]: -8,
              width: 16,
              height: 16,
              background: C.navy,
              transform: "rotate(45deg)",
              borderRadius: 3,
            }}
          />
        )}
        <div
          style={{
            fontFamily: GR,
            fontWeight: 700,
            fontSize: large ? 26 : 18,
            lineHeight: 1.25,
            color: C.yellow,
            marginBottom: 6,
          }}
        >
          {step.title}
        </div>
        <div
          style={{
            fontFamily: IN,
            fontSize: large ? 19 : 14.5,
            lineHeight: 1.5,
            color: "rgba(255,255,255,0.92)",
          }}
        >
          {step.text}
        </div>
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            marginTop: 10,
          }}
        >
          <span
            style={{
              fontFamily: GR,
              fontWeight: 600,
              fontSize: large ? 16 : 13,
              color: "rgba(255,255,255,0.7)",
            }}
          >
            {i + 1}/{list.length}
          </span>
          <div style={{ display: "flex", alignItems: "center", gap: 2 }}>
            {!last && (
              <button type="button" onClick={finish} style={linkBtn}>
                Skip
              </button>
            )}
            {i > 0 && (
              <button type="button" onClick={back} style={linkBtn}>
                Back
              </button>
            )}
            <button
              type="button"
              onClick={next}
              style={{
                background: C.yellow,
                color: C.navy,
                border: "none",
                borderRadius: 12,
                padding: large ? "12px 28px" : "10px 20px",
                minHeight: large ? 56 : 44,
                marginLeft: 4,
                fontFamily: GR,
                fontWeight: 700,
                fontSize: large ? 19 : 14,
                cursor: "pointer",
              }}
            >
              {last ? "Done" : "Next"}
            </button>
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}
