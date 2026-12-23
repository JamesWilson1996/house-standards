// Lilac & Sage motion helpers: dragging (brand book Motion pattern 1, Holding), a list's first rows in turn (pattern 2), waiting for an
// exit to finish, a toast's timer and a dialog growing from its row (pattern 3), a navigation's motion and the current-place
// marker (pattern 4), the installed app's launch handing over to the first page, chart lines, legends and amounts that move to new
// values (#120), paging a period by swiping (#126), the compact title (#123) and images fading in (#124).
// Durations come from the motion tokens, so reduced motion stops the slides with no extra code.

/** How long a touch press must last before a card with no handle lifts. */
export const LIFT_DELAY_MS = 350;
/** The buzz on lift, where the device supports vibration. */
export const LIFT_VIBRATION_MS = 15;
/** A finger that moves further than this before the lift delay is scrolling, so nothing lifts. */
export const MOVE_TOLERANCE_PX = 8;
/** Holding an item this close to a scroll container's edge scrolls it. */
export const EDGE_ZONE_PX = 48;
/** The most a container scrolls in one animation frame, reached at the very edge. */
export const MAX_SCROLL_STEP_PX = 16;
/**
 * The motion-wait token in ms: how long a navigation holds the current page for the next page's data before it moves on to
 * placeholders. For the router's defaultPendingMs, which can't read CSS. A test keeps it equal to tokens.json.
 */
export const MOTION_WAIT_MS = 400;

const SLIDE_DURATION_TOKEN = "--motion-base";
const SLIDE_EASING_TOKEN = "--ease-enter";
const MS_PER_SECOND = 1000;
const PRIMARY_BUTTON = 0;

// Token values are written in ms, but an app may override one in seconds.
const toMs = (value) => {
  const text = value.trim();
  const amount = parseFloat(text);
  if (!Number.isFinite(amount)) return 0;
  return text.endsWith("ms") ? amount : text.endsWith("s") ? amount * MS_PER_SECOND : amount;
};

const slideTiming = (el) => {
  const style = getComputedStyle(el);
  return {
    duration: toMs(style.getPropertyValue(SLIDE_DURATION_TOKEN)),
    easing: style.getPropertyValue(SLIDE_EASING_TOKEN).trim() || "ease",
  };
};

/**
 * Measures where elements are now, before the DOM changes.
 * Pass a list to measure its children, or any elements (such as the held item before it settles).
 */
export function capture(elements, exclude) {
  // An element isn't iterable; an array or a NodeList is.
  const all = Symbol.iterator in elements ? [...elements] : [...elements.children];
  const captured = new Map();
  for (const el of all) {
    if (el === exclude) continue;
    const { left, top } = el.getBoundingClientRect();
    captured.set(el, { x: left, y: top });
  }
  return captured;
}

/**
 * Slides each captured element from where it was to where it is now, over motion-base.
 * Call it after the DOM changed: straight after the change, or in a React layout effect.
 * Elements that left the page are skipped. Does nothing when motion-base is 0ms.
 */
export function slideFrom(captured) {
  const animations = [];
  let timing;
  for (const [el, before] of captured) {
    if (!el.isConnected) continue;
    timing ??= slideTiming(el);
    if (!timing.duration) return animations;
    const { left, top } = el.getBoundingClientRect();
    const dx = before.x - left;
    const dy = before.y - top;
    if (!dx && !dy) continue;
    animations.push(el.animate([{ translate: `${dx}px ${dy}px` }, { translate: "0 0" }], timing));
  }
  return animations;
}

/** Moves the drop slot with place() and slides every other item of the list to its new position. */
export function moveSlot(list, held, place) {
  const captured = capture(list, held);
  place();
  return slideFrom(captured);
}

/**
 * On release, settles the held item into the slot over motion-base.
 * drop() takes the item out of its lifted state and puts it where the slot was.
 */
export function settle(held, drop) {
  const captured = capture([held]);
  drop();
  return slideFrom(captured)[0] ?? null;
}

// Once a touch has lifted an item, its moves drag it: cancelling them keeps the browser from scrolling under the finger.
const holdPageStill = (el) => {
  const still = (e) => e.preventDefault();
  const release = () => {
    el.removeEventListener("touchmove", still);
    el.removeEventListener("touchend", release);
    el.removeEventListener("touchcancel", release);
  };
  el.addEventListener("touchmove", still, { passive: false });
  el.addEventListener("touchend", release);
  el.addEventListener("touchcancel", release);
  return release;
};

/**
 * Lifts a card with no handle, or a list row by its ls-drag-handle: a mouse lifts it at once; on touch it lifts after
 * LIFT_DELAY_MS with a short vibration, and moving first means the finger is scrolling, so nothing lifts. Once a touch has
 * lifted it, the page stays still until the finger is raised. Returns a function that removes it.
 */
export function pressToLift(card, lift) {
  let stopPress = () => {};
  let releasePage = () => {};
  const onDown = (down) => {
    if (down.pointerType === "mouse") {
      if (down.button === PRIMARY_BUTTON) lift(down);
      return;
    }
    stopPress();
    const stop = () => {
      clearTimeout(timer);
      card.removeEventListener("pointermove", onMove);
      card.removeEventListener("pointerup", stop);
      card.removeEventListener("pointercancel", stop);
      stopPress = () => {};
    };
    const onMove = (e) => {
      if (Math.hypot(e.clientX - down.clientX, e.clientY - down.clientY) > MOVE_TOLERANCE_PX) stop();
    };
    const timer = setTimeout(() => {
      stop();
      globalThis.navigator?.vibrate?.(LIFT_VIBRATION_MS);
      releasePage = holdPageStill(card);
      lift(down);
    }, LIFT_DELAY_MS);
    card.addEventListener("pointermove", onMove);
    card.addEventListener("pointerup", stop);
    card.addEventListener("pointercancel", stop);
    stopPress = stop;
  };
  card.addEventListener("pointerdown", onDown);
  return () => {
    stopPress();
    releasePage();
    card.removeEventListener("pointerdown", onDown);
  };
}

const isPage = (scroller) => scroller === document.scrollingElement || scroller === document.documentElement;

// A bar this close to its sticky top is stuck there.
const STUCK_TOLERANCE_PX = 1;
// Bars that stay on screen over the page: the fixed tab bar along the bottom, and at the top a page's ls-topbar and
// the page header's tab row (a board's column tabs on a phone), which sticks at 0 or under the top bar (#152), and the bar under the
// tabs (#169).
const BOTTOM_BAR = ".ls-tabbar";
const TOP_BARS = [".ls-topbar", ".ls-page-header__tabs", ".ls-page-header__bar"];
// Docked on the tab bar on a phone: the quick add (#161) and running timers (#165). Elsewhere the first is part of the page and the
// second sits in a corner, so each counts only while it is fixed and runs across the screen.
const DOCKS = [".ls-quickadd--dock", ".ls-timerbar"];
const DOCK_MIN_SHARE = 0.75;
const isDocked = (el, rect) => getComputedStyle(el).position === "fixed" && rect.width >= innerWidth * DOCK_MIN_SHARE;

// Stuck when sticky and sitting at its own sticky top, so a tab row held under a 44px top bar counts as well.
const isStuck = (el, rect) => {
  const style = getComputedStyle(el);
  return style.position === "sticky" && Math.abs(rect.top - (parseFloat(style.top) || 0)) <= STUCK_TOLERANCE_PX;
};

// The part of the viewport the content shows in: below the stuck top bars, above the tab bar and what is docked on it, and inside any
// insets the app passes for bars of its own. Hidden bars measure 0px tall and are skipped.
const contentView = (insets = {}) => {
  let top = insets.top ?? 0;
  let bottom = innerHeight - (insets.bottom ?? 0);
  const bar = document.querySelector?.(BOTTOM_BAR)?.getBoundingClientRect();
  if (bar?.height && bar.top < bottom) bottom = bar.top;
  for (const selector of DOCKS) {
    const dock = document.querySelector?.(selector);
    const rect = dock?.getBoundingClientRect();
    if (rect?.height && rect.top < bottom && isDocked(dock, rect)) bottom = rect.top;
  }
  for (const selector of TOP_BARS) {
    for (const row of document.querySelectorAll?.(selector) ?? []) {
      const rect = row.getBoundingClientRect();
      if (rect.height && rect.bottom > top && isStuck(row, rect)) top = rect.bottom;
    }
  }
  return { left: 0, top, right: innerWidth, bottom };
};

// The part of the scroller on screen and not under a bar: the page's own rect is the whole document, and a tall
// column's bottom edge may be below the viewport or under the tab bar, where the pointer can't reach it.
const visibleEdges = (scroller, view) => {
  if (isPage(scroller)) return view;
  const rect = scroller.getBoundingClientRect();
  return {
    left: Math.max(rect.left, view.left),
    top: Math.max(rect.top, view.top),
    right: Math.min(rect.right, view.right),
    bottom: Math.min(rect.bottom, view.bottom),
  };
};

// Negative inside the start zone, positive inside the end zone, 0 elsewhere; deeper means faster.
const scrollStep = (position, start, end) => {
  const depth =
    position < start + EDGE_ZONE_PX ? position - (start + EDGE_ZONE_PX) : position > end - EDGE_ZONE_PX ? position - (end - EDGE_ZONE_PX) : 0;
  if (!depth) return 0;
  const speed = Math.min(1, Math.abs(depth) / EDGE_ZONE_PX);
  // At least 1px, since browsers round a fractional scroll step down to nothing.
  return Math.sign(depth) * Math.max(1, Math.round(speed * MAX_SCROLL_STEP_PX));
};

/**
 * Scrolls a container while a held item is within EDGE_ZONE_PX of its edge, on either axis, faster the nearer
 * the edge. For the page, pass document.scrollingElement. The edges are those of the part the content shows in:
 * the zones start above a fixed ls-tabbar and anything docked on it (a quick add, running timers), below a stuck page header tab row
 * and the bar under it, and inside `insets` (px from the top and bottom of the viewport) for any other bar the app keeps on screen. A pointer over a bar at the top scrolls
 * nothing up or down, since the hold is for the bar (dropping on a tab). Returns whether it scrolled.
 */
export function scrollNearEdge(scroller, pointer, insets) {
  const view = contentView(insets);
  const edges = visibleEdges(scroller, view);
  const dx = scrollStep(pointer.x, edges.left, edges.right);
  // Over a bar at the top (a stuck tab row) the hold belongs to the bar, such as dropping on a tab, so nothing scrolls up or down.
  const dy = pointer.y < view.top ? 0 : scrollStep(pointer.y, edges.top, edges.bottom);
  if (!dx && !dy) return false;
  const before = { left: scroller.scrollLeft, top: scroller.scrollTop };
  scroller.scrollLeft += dx;
  scroller.scrollTop += dy;
  return scroller.scrollLeft !== before.left || scroller.scrollTop !== before.top;
}

/**
 * While an item is lifted, runs scrollNearEdge on every animation frame with the pointer's last position, so the
 * containers keep scrolling while the pointer rests; onScroll places the slot again. `insets` is passed on to
 * scrollNearEdge. Returns a function that stops it.
 */
export function scrollWhileHeld(scrollers, pointer, onScroll, insets) {
  let frame = requestAnimationFrame(function tick() {
    const position = pointer();
    let scrolled = false;
    for (const scroller of scrollers) scrolled = scrollNearEdge(scroller, position, insets) || scrolled;
    if (scrolled) onScroll(position);
    frame = requestAnimationFrame(tick);
  });
  return () => cancelAnimationFrame(frame);
}

/**
 * Resolves once an element's exit motion has finished: the animations and transitions running on it, its
 * descendants and its pseudo-elements (a dialog's ::backdrop). Call it right after the change that starts the exit
 * (close(), hidePopover(), adding ls-leave), then remove the element. Endless animations inside, such as a busy
 * button's spinner, are not waited for. Under reduced motion the exits are 0ms, so it resolves at once.
 */
export function afterLeaving(el) {
  return afterMotion(el);
}

// Resolves when the finite animations and transitions on an element and inside it have finished or been cancelled.
function afterMotion(el) {
  if (typeof el.getAnimations !== "function") return Promise.resolve();
  // Reading a style applies the new state, so its transitions exist before they are listed.
  void getComputedStyle(el).opacity;
  const running = el.getAnimations({ subtree: true }).filter((a) => a.effect?.getComputedTiming().endTime !== Infinity);
  return Promise.allSettled(running.map((a) => a.finished)).then(() => undefined);
}

/**
 * The view transition type for a navigation between two pages (brand book Motion pattern 4), chosen by where it lands,
 * never by where the link sits. A page is its top-level place ("budget") and its depth: 0 for the place's own pages and
 * tabs, 1 for a page one level down, and so on. A place's own page also gives its tab's place in the row (`tab`, from 0).
 * - Another place: "ls-switch" (fade through), whatever page it lands on and however deep, Back included.
 * - Deeper in the same place: "ls-drill". Shallower: "ls-back".
 * - Another of the place's own pages (its tabs): "ls-step-next" or "ls-step-previous" by the tabs' order, so the content pages
 *   the way the tabs lie (#126); "ls-tab" (a fade) when either page has no `tab`. Another page below them: "ls-switch".
 */
export function navigationMotion(from, to) {
  if (from.place !== to.place) return "ls-switch";
  if (to.depth > from.depth) return "ls-drill";
  if (to.depth < from.depth) return "ls-back";
  if (to.depth !== 0) return "ls-switch";
  const ordered = Number.isInteger(from.tab) && Number.isInteger(to.tab) && from.tab !== to.tab;
  return ordered ? stepMotion(Math.sign(to.tab - from.tab)) : "ls-tab";
}
/** How long a toast stays: the motion-toast token in ms, which its countdown line also uses. A test keeps it equal to tokens.json. */
export const TOAST_MS = 6000;

const MARKER_PLACED = "ls-marker--placed";
const TOAST_HELD = "ls-toast--held";
const TOAST_KEPT = "ls-toast--kept";
const STAGGER = "ls-stagger";
const ORIGIN_NAME = "ls-origin";
const ORIGIN_OPEN = "ls-origin";
const ORIGIN_CLOSE = "ls-origin-back";
const MOUSE = "mouse";

// A slide waits this many frames: none run while a view transition renders the new page, but a CSS transition's clock does (#148).
const MARKER_SLIDE_FRAMES = 2;
const pendingSlides = new WeakMap();

const afterFrames = (count, run) => {
  let frame = 0;
  const next = (left) => {
    frame = requestAnimationFrame(() => (left > 1 ? next(left - 1) : run()));
  };
  next(count);
  return () => cancelAnimationFrame(frame);
};

// Where the option sits in the control's own coordinates. A scaled ancestor (a popover growing in, #145) shrinks the rects,
// so they are divided by the control's scale; an absolute child of a scrolled tab row is placed in content coordinates (#148).
const markerBox = (box, current) => {
  const outer = box.getBoundingClientRect();
  const rect = current.getBoundingClientRect();
  const scaleX = box.offsetWidth ? outer.width / box.offsetWidth : 1;
  const scaleY = box.offsetHeight ? outer.height / box.offsetHeight : 1;
  const width = rect.width / (scaleX || 1);
  return {
    // Absolute positions start inside the control's border.
    x: (rect.left - outer.left) / (scaleX || 1) - box.clientLeft + box.scrollLeft,
    y: (rect.top - outer.top) / (scaleY || 1) - box.clientTop + box.scrollTop,
    width,
    height: rect.height / (scaleY || 1),
  };
};

const setMarker = (marker, { x, y, width, height }) => {
  marker.style.setProperty("--ls-marker-x", `${x}px`);
  marker.style.setProperty("--ls-marker-y", `${y}px`);
  marker.style.setProperty("--ls-marker-w", `${width}px`);
  marker.style.setProperty("--ls-marker-h", `${height}px`);
  marker.style.setProperty("--ls-marker-scale", String(width));
};

// How much of the neighbouring tab stays in view beside the current one, so the row shows it goes on.
const TAB_PEEK_PX = 24;

// Scrolls a tab row that is wider than its box so its current tab is in view (#177). It moves the row alone, never the page, which
// scrollIntoView would.
const revealOption = (box, { x, width }, animate) => {
  if (!(box.scrollWidth > box.clientWidth)) return;
  let left = box.scrollLeft;
  if (x + width + TAB_PEEK_PX > left + box.clientWidth) left = x + width + TAB_PEEK_PX - box.clientWidth;
  if (x - TAB_PEEK_PX < left) left = x - TAB_PEEK_PX;
  left = Math.max(0, Math.min(box.scrollWidth - box.clientWidth, left));
  if (left === box.scrollLeft) return;
  const still = !animate || globalThis.matchMedia?.(REDUCED_MOTION).matches;
  box.scrollTo({ left, behavior: still ? "instant" : "smooth" });
};

/**
 * Places a control's span.ls-marker on its current option: the fill in ls-segmented, the underline in ls-tabs. It slides there over
 * motion-base, except the first time and when `animate` is false (on resize, or when fonts load), when it jumps. A slide starts two
 * animation frames later, so one asked for during a view transition plays once the new page is drawn. Measures in the control's own
 * coordinates, so a scaled ancestor and a scrolled tab row don't move it. A tab row wider than the screen scrolls sideways until its
 * current tab is in view (#177), smoothly when the marker slides; the page doesn't move.
 */
export function placeMarker(marker, current, { animate = true } = {}) {
  const box = marker.parentElement;
  if (!box || !current) return;
  pendingSlides.get(marker)?.();
  pendingSlides.delete(marker);
  const jump = !animate || !marker.classList.contains(MARKER_PLACED);
  if (!jump) {
    pendingSlides.set(marker, afterFrames(MARKER_SLIDE_FRAMES, () => {
      pendingSlides.delete(marker);
      if (current.isConnected === false) return;
      const at = markerBox(box, current);
      setMarker(marker, at);
      revealOption(box, at, true);
    }));
    return;
  }
  marker.style.transition = "none";
  const at = markerBox(box, current);
  setMarker(marker, at);
  marker.classList.add(MARKER_PLACED);
  // Applies the jump before the transition comes back.
  void marker.offsetWidth;
  marker.style.transition = "";
  revealOption(box, at, false);
}

/**
 * Ends a toast after TOAST_MS by calling `onTimeout`. While a mouse is over it or focus is inside, the timer and the countdown line
 * hold (ls-toast--held), then run on with the time left. A finger doesn't hold it, since a touch has no hover to end.
 * With `keep` (the person's "Keep messages until I close them" setting, #129) it never times out and shows no countdown (ls-toast--kept).
 * Returns a function that stops the timer, for a toast that is replaced or dismissed.
 */
export function toastTimer(toast, onTimeout, { keep = false } = {}) {
  if (keep) {
    toast.classList.add(TOAST_KEPT);
    return () => {};
  }
  let left = TOAST_MS;
  let started = 0;
  let timer = 0;
  let stopped = false;
  let pointer = false;
  let focus = false;
  const run = () => {
    started = Date.now();
    timer = setTimeout(() => { stop(); onTimeout(); }, left);
  };
  const sync = () => {
    if (stopped) return;
    const held = pointer || focus;
    toast.classList.toggle(TOAST_HELD, held);
    if (held && timer) {
      clearTimeout(timer);
      timer = 0;
      left -= Date.now() - started;
    } else if (!held && !timer) {
      run();
    }
  };
  const listeners = {
    pointerenter: (e) => { if (e.pointerType === MOUSE) { pointer = true; sync(); } },
    pointerleave: (e) => { if (e.pointerType === MOUSE) { pointer = false; sync(); } },
    focusin: () => { focus = true; sync(); },
    focusout: (e) => { focus = toast.contains(e.relatedTarget); sync(); },
  };
  function stop() {
    stopped = true;
    clearTimeout(timer);
    timer = 0;
    for (const [type, listener] of Object.entries(listeners)) toast.removeEventListener(type, listener);
  }
  for (const [type, listener] of Object.entries(listeners)) toast.addEventListener(type, listener);
  run();
  return stop;
}

/**
 * Fades a list's first rows in turn on its first render with data (ls-stagger): six rows, motion-stagger apart. Resolves once they
 * have landed and takes the class off, so a re-sort, a refetch or a new row never replays it.
 */
export function staggerIn(list) {
  list.classList.add(STAGGER);
  return afterMotion(list).then(() => list.classList.remove(STAGGER));
}

let originTransition = null;

// The bundle picks each transition's motion by its type, so a browser without types gets the change with no transition.
const hasTransitionTypes = () =>
  typeof document.startViewTransition === "function" && "types" in (globalThis.ViewTransition?.prototype ?? {});

// Growing needs view transition types (for the bundle's ls-origin rules) and a row the user can see.
const canGrowFrom = (origin) => {
  if (!hasTransitionTypes()) return false;
  if (!origin?.isConnected) return false;
  const { top, right, bottom, left } = origin.getBoundingClientRect();
  return bottom > 0 && right > 0 && top < innerHeight && left < innerWidth;
};

const nameOrigin = (el, named) => {
  if (el) el.style.viewTransitionName = named ? ORIGIN_NAME : "";
};

// Names `from` in the old state and `to()` in the new one, so the browser morphs one into the other.
function growBetween(type, from, to, change) {
  originTransition?.skipTransition();
  nameOrigin(from, true);
  const transition = document.startViewTransition({
    types: [type],
    update: async () => {
      nameOrigin(from, false);
      await change();
      nameOrigin(to(), true);
    },
  });
  originTransition = transition;
  transition.finished.catch(() => {}).finally(() => {
    // A newer transition may already be using the name, so only the latest one clears it.
    if (originTransition !== transition) return;
    nameOrigin(to(), false);
    originTransition = null;
  });
  return transition.updateCallbackDone;
}

/**
 * Opens a dialog by growing it out of the row or card that was tapped, over motion-travel. `open` shows the dialog (showModal, or a
 * state change that has rendered it by the time it returns or resolves) and `dialog` returns its element. Where the browser lacks view
 * transition types or the row is off screen, it only calls `open`, and the dialog rises as usual. Resolves once the dialog is open.
 */
export function openFrom(origin, open, dialog) {
  if (!canGrowFrom(origin)) return Promise.resolve(open()).then(() => undefined);
  return growBetween(ORIGIN_OPEN, origin, dialog, open);
}

/**
 * Closes a dialog by shrinking it back into the row it came from, over motion-base. If the row has gone or is off screen, it only calls
 * `close`, and the dialog leaves its usual way.
 */
export function closeTo(origin, close, dialog) {
  const el = dialog();
  if (!el || !canGrowFrom(origin)) return Promise.resolve(close()).then(() => undefined);
  return growBetween(ORIGIN_CLOSE, el, () => (origin.isConnected ? origin : null), close);
}
// Controls a person can be on in a row, in the row's order: the "same control" on the next row is the one at the same place.
const FOCUSABLE = 'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex]:not([tabindex="-1"])';
const LEAVING_ROW = ".ls-list__row--leaving, .ls-leave, [inert]";

const stayingRow = (row) => row && !row.matches?.(LEAVING_ROW);
const sameControlIn = (row, at) => {
  const controls = [...row.querySelectorAll(FOCUSABLE)];
  return controls[Math.min(at, controls.length - 1)] ?? null;
};

/**
 * The element that takes `control`'s place when `row` leaves its list (#128): the same control on the next row that stays, else on the
 * previous one, else `fallback` (the list's heading or its quick add). For a dialog whose opener is in a row that a command removes,
 * keep this before the row goes and focus it once the dialog has closed; with no fallback, pass the page's h1.
 */
export function nextInPlace(row, control, fallback = null) {
  const at = Math.max(0, [...row.querySelectorAll(FOCUSABLE)].indexOf(control));
  for (const step of ["nextElementSibling", "previousElementSibling"]) {
    let other = row[step];
    while (other && !stayingRow(other)) other = other[step];
    const target = other && sameControlIn(other, at);
    if (target) return target;
  }
  return fallback;
}

/**
 * Moves focus off a row that is leaving (ticked and folding, removed, or moved to another column), if focus is inside it (#128). Call it
 * before the row goes inert or leaves, since focus on an inert element falls to body. Returns the element focused, or null.
 */
export function focusAfterLeaving(row, fallback = null) {
  const active = document.activeElement;
  if (!active || active === row || !row.contains(active)) return null;
  const target = nextInPlace(row, active, fallback);
  target?.focus();
  return target ?? null;
}

/** The motion-flash token in ms: how long ls-flash marks a row, and how long a button says it's done. A test keeps it equal to tokens.json. */
export const MOTION_FLASH_MS = 1200;
/** The buzz when an item is ticked or a list is finished, where the device supports vibration. */
export const TICK_VIBRATION_MS = 10;

const THEME_TYPE = "ls-theme";
const REDUCED_MOTION = "(prefers-reduced-motion: reduce)";

/**
 * Buzzes for TICK_VIBRATION_MS when an item is ticked or the done state appears. Never under reduced motion, and never for a change
 * from the other person. Returns whether it buzzed.
 */
export function vibrateTick() {
  if (globalThis.matchMedia?.(REDUCED_MOTION).matches) return false;
  return globalThis.navigator?.vibrate?.(TICK_VIBRATION_MS) ?? false;
}

/**
 * Applies a theme change as a crossfade over motion-base (view transition type ls-theme). `apply` sets the theme, such as
 * data-theme on the root. Without view transition types it just applies it. Resolves once the new theme is in place.
 */
export function switchTheme(apply) {
  if (!hasTransitionTypes()) {
    apply();
    return Promise.resolve();
  }
  const transition = document.startViewTransition({ update: apply, types: [THEME_TYPE] });
  // A second change straight after skips this one; that is expected, not an error.
  transition.ready.catch(() => {});
  transition.finished.catch(() => {});
  return transition.updateCallbackDone.catch(() => {});
}

const LAUNCH = ".ls-launch";
const LAUNCH_TYPE = "ls-launch";
const LAUNCH_LEAVING = "ls-launch--leaving";
const HIDDEN = "none";
const ending = new WeakMap();

// The launch reached the screen once the page has painted, or once its entrance has started running.
const launchShown = (launch) =>
  (globalThis.performance?.getEntriesByType?.("paint")?.length ?? 0) > 0 ||
  (launch.getAnimations?.({ subtree: true }) ?? []).some((a) => (a.currentTime ?? 0) > 0);

/**
 * Hands the installed app's launch (ls-launch, #146) over to the first page. Call it once, when the first page has rendered with its data
 * or with its placeholders after motion-wait, and from the app's error boundary. It waits for the mark's entrance to finish, so the mark
 * never cuts off half grown, then fades through to the page (view transition type ls-launch), or fades the layer out where the browser
 * has no view transition types. A launch that never reached the screen (a browser tab, or a page ready before the first paint) goes at
 * once. Resolves once the layer has gone from the page: true when it was on screen and handed over, so move focus to the page's h1;
 * false when there was nothing to hand over, where the browser's own start is right.
 */
export function endLaunch(launch = document.querySelector(LAUNCH)) {
  if (!launch?.isConnected) return Promise.resolve(false);
  if (ending.has(launch)) return ending.get(launch);
  const remove = () => launch.remove();
  let done;
  if (getComputedStyle(launch).display === HIDDEN || !launchShown(launch)) {
    remove();
    done = Promise.resolve(false);
  } else {
    done = afterMotion(launch).then(() => {
      if (hasTransitionTypes()) {
        const transition = document.startViewTransition({ update: remove, types: [LAUNCH_TYPE] });
        // A navigation straight after skips the fade; that is expected, not an error.
        transition.ready.catch(() => {});
        transition.finished.catch(() => {});
        return transition.updateCallbackDone.catch(() => {}).then(() => true);
      }
      launch.classList.add(LAUNCH_LEAVING);
      return afterMotion(launch).then(remove).then(() => true);
    });
  }
  ending.set(launch, done);
  return done;
}

/**
 * When tooltips show (brand book Motion pattern 3): the first after the pointer rests on its control for motion-wait, so sweeping
 * across a toolbar shows none; the next at once while one is showing or within motion-wait of one closing; and at once for keyboard
 * focus. Make one for the app and call enter, focus and leave from every tooltip's control.
 */
export function tooltipTiming() {
  let timer = 0;
  let open = false;
  let closedAt = -Infinity;
  const showNow = (show) => {
    clearTimeout(timer);
    open = true;
    show();
  };
  return {
    enter(show) {
      clearTimeout(timer);
      if (open || Date.now() - closedAt < MOTION_WAIT_MS) showNow(show);
      else timer = setTimeout(() => showNow(show), MOTION_WAIT_MS);
    },
    focus: showNow,
    leave(hide) {
      clearTimeout(timer);
      if (!open) return;
      open = false;
      closedAt = Date.now();
      hide();
    },
  };
}
/**
 * Where each top-level place was left, for the tab bar and sidebar (brand book Motion pattern 4, #115). Call `leave(place, href, scrollY)`
 * as a navigation leaves a place, link each place's item to `target(place, root).href`, and restore `scrollY` once its page has rendered.
 * `reselect(href, root, scrollY)` says what tapping the current place does: scroll to the top, then go to the place's root.
 * It lives for the tab's session, in memory; `forget()` on sign-out.
 */
export function placeMemory() {
  const left = new Map();
  return {
    leave(place, href, scrollY) {
      left.set(place, { href, scrollY });
    },
    target(place, root) {
      return left.get(place) ?? { href: root, scrollY: 0 };
    },
    reselect(href, root, scrollY) {
      if (scrollY > 0) return "top";
      return href === root ? "none" : "root";
    },
    forget() {
      left.clear();
    },
  };
}

// ---------- Charts and amounts (#120) ----------

const AMOUNT_OLD = "ls-amount__old";
const AMOUNT_NEW = "ls-amount__new";
const CUBIC_BEZIER = /cubic-bezier\(([^)]+)\)/;
// Halving this many times finds a cubic-bezier's progress to well under a pixel.
const BEZIER_STEPS = 20;

// A CSS cubic-bezier as a function of time, so a line moves on the same curve as a bar's transition.
const bezier = (x1, y1, x2, y2) => {
  const along = (a, b, t) => 3 * a * t * (1 - t) ** 2 + 3 * b * t * t * (1 - t) + t ** 3;
  return (x) => {
    if (x <= 0) return 0;
    if (x >= 1) return 1;
    let low = 0;
    let high = 1;
    let t = x;
    for (let i = 0; i < BEZIER_STEPS; i++) {
      t = (low + high) / 2;
      if (along(x1, x2, t) < x) low = t;
      else high = t;
    }
    return along(y1, y2, t);
  };
};
const easeOutCubic = (t) => 1 - (1 - t) ** 3;
const curveOf = (easing) => {
  const match = CUBIC_BEZIER.exec(easing);
  if (!match) return easeOutCubic;
  const [x1, y1, x2, y2] = match[1].split(",").map(Number);
  return bezier(x1, y1, x2, y2);
};
const between = (from, to, t) => (Array.isArray(to) ? to.map((value, i) => between(from[i], value, t)) : from + (to - from) * t);
const sameShape = (a, b) =>
  Array.isArray(b) ? Array.isArray(a) && a.length === b.length && b.every((value, i) => sameShape(a[i], value)) : typeof a === "number" && typeof b === "number";

/**
 * Moves a line chart's values from `from` to `to` over motion-base on ease-enter (#120), after a command or a change of period while
 * the chart stays on the page: `draw` gets the values in between on each animation frame, and `to` itself last. Values are numbers or
 * arrays of them, nested as the chart needs (a series of [x, y] points, or several series). A point added or gone changes the shape, so
 * `to` draws at once, as it does under reduced motion. Returns a function that stops it where it is: pass the values last drawn as the
 * next `from`, so a change mid-move carries on from there.
 */
export function moveLine(from, to, draw, el = document.documentElement) {
  const { duration, easing } = slideTiming(el);
  if (!duration || !sameShape(from, to)) {
    draw(to);
    return () => {};
  }
  const curve = curveOf(easing);
  let frame = 0;
  let start = null;
  const tick = (now) => {
    start ??= now;
    const t = Math.min(1, (now - start) / duration);
    draw(t === 1 ? to : between(from, to, curve(t)));
    if (t < 1) frame = requestAnimationFrame(tick);
  };
  frame = requestAnimationFrame(tick);
  return () => cancelAnimationFrame(frame);
}

/**
 * Picks out one series from a chart's legend (#120). Each key is a button with data-series. Hovering a key with a mouse, or focusing
 * it, calls `onPick` with its series; leaving calls it with the pressed key's series, or null. A tap or click presses the key
 * (aria-pressed), so on a phone the pick stays until the key is tapped again. The app fades every other series with ls-chart__faded.
 * Returns a cleanup.
 */
export function pickFromLegend(legend, onPick) {
  let pressed = null;
  let shown = null;
  const show = (series) => {
    if (series === shown) return;
    shown = series;
    onPick(series);
  };
  const keyOf = (target) => target?.closest?.("[data-series]") ?? null;
  const rest = () => show(pressed?.dataset.series ?? null);
  const listeners = {
    pointerover: (e) => {
      const key = keyOf(e.target);
      if (e.pointerType === MOUSE && key) show(key.dataset.series);
    },
    pointerout: (e) => {
      if (e.pointerType === MOUSE && keyOf(e.target) && keyOf(e.relatedTarget) !== keyOf(e.target)) rest();
    },
    focusin: (e) => {
      const key = keyOf(e.target);
      if (key) show(key.dataset.series);
    },
    focusout: (e) => {
      if (!keyOf(e.relatedTarget)) rest();
    },
    click: (e) => {
      const key = keyOf(e.target);
      if (!key) return;
      pressed?.setAttribute("aria-pressed", "false");
      pressed = pressed === key ? null : key;
      pressed?.setAttribute("aria-pressed", "true");
      rest();
    },
  };
  for (const [type, listener] of Object.entries(listeners)) legend.addEventListener(type, listener);
  return () => {
    for (const [type, listener] of Object.entries(listeners)) legend.removeEventListener(type, listener);
  };
}

/**
 * Rolls an ls-amount to new text after a command, for code outside React (the Amount component in components.md does the same): the
 * value on screen becomes ls-amount__old, hidden from screen readers, and goes once it has faded. It rolls from the value shown now,
 * never from the text of an old value still fading, and a newer change drops that one at once, so quick changes never pile up side by
 * side (#120). The same text again changes nothing.
 */
export function rollAmount(amount, text) {
  for (const old of amount.querySelectorAll(`.${AMOUNT_OLD}`)) old.remove();
  const shown = amount.querySelector(`.${AMOUNT_NEW}`)?.textContent ?? amount.textContent;
  if (shown === text) return Promise.resolve();
  const old = document.createElement("span");
  old.className = AMOUNT_OLD;
  old.setAttribute("aria-hidden", "true");
  old.textContent = shown;
  const next = document.createElement("span");
  next.className = AMOUNT_NEW;
  next.textContent = text;
  amount.replaceChildren(old, next);
  return afterLeaving(old).then(() => old.remove());
}

// ---------- Paging by swiping: periods, a page's tabs, a phone board's columns (#126) ----------

/** A sideways drag this far pages to the next or previous tab, column or period when it is let go. */
export const SWIPE_STEP_PX = 56;
/** A quicker flick pages from this far, when the finger leaves at FLICK_PX_PER_MS or faster. */
export const FLICK_MIN_PX = 24;
export const FLICK_PX_PER_MS = 0.5;
/** At the first or last period the panel follows the finger at a quarter of its distance. */
const EDGE_RESISTANCE = 4;
/** The view transition types for the next or previous tab, column or period: the new one comes in from the right (next) or the left (previous). */
export const STEP_NEXT = "ls-step-next";
export const STEP_PREVIOUS = "ls-step-previous";
const SWIPE_FROM = "--ls-swipe-from";
const NEXT = 1;
const PREVIOUS = -1;

/** The view transition type for a step by a tab, a column tab or a stepper's buttons, so they page the same way as a swipe. */
export const stepMotion = (direction) => (direction > 0 ? STEP_NEXT : STEP_PREVIOUS);
// A swipe that starts on these is theirs: typing, a slider, a drag handle.
const SWIPE_IGNORES = "input, textarea, select, [contenteditable], .ls-drag-handle";
const SIDEWAYS_SCROLL = ["auto", "scroll"];
// A swipe that starts inside something that scrolls sideways (a wide table, a tab row, the filter chips) scrolls it instead.
const startsInSideScroller = (target, panel) => {
  for (let el = target; el && el !== panel; el = el.parentElement) {
    if (el.scrollWidth > el.clientWidth && SIDEWAYS_SCROLL.includes(getComputedStyle(el).overflowX)) return true;
  }
  return false;
};

/**
 * Pages an ls-tab-panel by swiping (#126): a page's tabs, a phone board's columns, or a stepper's periods. A drag that starts
 * sideways moves the panel with the finger; one that starts up or down is the page's scroll and is left alone, since the panel has
 * touch-action: pan-y. Let go past SWIPE_STEP_PX, or with a flick, and `step(direction)` runs inside a view transition of type
 * STEP_NEXT or STEP_PREVIOUS that starts from where the finger left the panel, so the old content slides out as the new slides in.
 * Short of that, or at an end (`canStep(direction)` false, where the panel follows at a quarter of the finger), it settles back over
 * motion-base. A swipe that starts in a field, on a drag handle or inside something that scrolls sideways is left to it, and one under
 * way stops when a card lifts. `step` renders the new content, without a view transition of its own, and may return a promise.
 * Direction is 1 for next and -1 for previous. A mouse never swipes. Returns a cleanup.
 */
export function swipeToStep(panel, { canStep, step }) {
  let down = null;
  let axis = null;
  let dx = 0;
  let last = null;
  let speed = 0;
  const root = document.documentElement;
  const directionOf = (distance) => (distance < 0 ? NEXT : PREVIOUS);

  const settleBack = () => {
    const { duration, easing } = slideTiming(panel);
    panel.style.transition = duration ? `translate ${duration}ms ${easing}` : "";
    panel.style.translate = "";
  };
  const page = (direction, from) => {
    const change = () => {
      panel.style.transition = "none";
      panel.style.translate = "";
      return step(direction);
    };
    if (!hasTransitionTypes()) {
      change();
      return;
    }
    root.style.setProperty(SWIPE_FROM, `${from}px`);
    const transition = document.startViewTransition({ update: change, types: [stepMotion(direction)] });
    // A skipped transition (a resize, another navigation) rejects ready; the period has still changed.
    transition.ready?.catch(() => {});
    transition.finished.catch(() => {}).finally(() => root.style.removeProperty(SWIPE_FROM));
  };
  const finish = (lifted) => {
    if (!down) return;
    down = null;
    if (axis !== "x") return;
    const direction = directionOf(dx);
    const far = Math.abs(dx) >= SWIPE_STEP_PX;
    const flick = Math.abs(dx) >= FLICK_MIN_PX && Math.abs(speed) >= FLICK_PX_PER_MS && Math.sign(speed) === Math.sign(dx);
    if (lifted && (far || flick) && canStep(direction)) page(direction, dx);
    else settleBack();
  };
  const listeners = {
    pointerdown: (e) => {
      if (e.pointerType === MOUSE || e.button !== PRIMARY_BUTTON || down) return;
      if (e.target?.closest?.(SWIPE_IGNORES) || startsInSideScroller(e.target, panel)) return;
      down = { id: e.pointerId, x: e.clientX, y: e.clientY };
      axis = null;
      dx = 0;
      speed = 0;
      last = { x: e.clientX, at: Date.now() };
    },
    pointermove: (e) => {
      if (!down || e.pointerId !== down.id) return;
      const mx = e.clientX - down.x;
      const my = e.clientY - down.y;
      if (!axis && Math.hypot(mx, my) > MOVE_TOLERANCE_PX) {
        axis = Math.abs(mx) > Math.abs(my) ? "x" : "y";
        if (axis === "x") {
          panel.setPointerCapture?.(e.pointerId);
          panel.style.transition = "none";
        }
      }
      if (axis !== "x") return;
      // A card held for dragging takes over the finger.
      if (panel.querySelector?.(".ls-lifted")) {
        dx = 0;
        finish(false);
        return;
      }
      const now = Date.now();
      if (now > last.at) speed = (e.clientX - last.x) / (now - last.at);
      last = { x: e.clientX, at: now };
      dx = mx;
      panel.style.translate = `${canStep(directionOf(dx)) ? dx : dx / EDGE_RESISTANCE}px 0`;
    },
    pointerup: (e) => {
      if (down && e.pointerId === down.id) finish(true);
    },
    pointercancel: (e) => {
      if (down && e.pointerId === down.id) finish(false);
    },
  };
  for (const [type, listener] of Object.entries(listeners)) panel.addEventListener(type, listener);
  return () => {
    for (const [type, listener] of Object.entries(listeners)) panel.removeEventListener(type, listener);
  };
}

// ---------- The floating primary steps aside (#156) ----------

const PRIMARY_AWAY = "ls-page-header__primary--away";
/** Scrolls shorter than this neither hide nor show the floating primary, so a finger resting on the glass doesn't flicker it. */
export const STEP_ASIDE_JITTER_PX = 8;
// Within this of the bottom counts as the end of the page, where the shell's bottom padding already clears the button.
const PAGE_END_PX = 1;

/**
 * Moves a phone's floating primary (ls-page-header__primary) down out of the way while the page scrolls down, so it never sits on a
 * row's own action, and brings it back on any scroll up, at the end of the page and whenever it has focus. The bundle does the move
 * (ls-page-header__primary--away) and fades instead under reduced motion. Returns a cleanup that leaves the button shown.
 */
export function stepAside(button) {
  const scroller = document.scrollingElement ?? document.documentElement;
  let last = scroller.scrollTop;
  const show = () => button.classList.remove(PRIMARY_AWAY);
  const onScroll = () => {
    const now = scroller.scrollTop;
    const atEnd = scroller.scrollHeight - innerHeight - now <= PAGE_END_PX;
    if (atEnd || button.contains(document.activeElement)) {
      last = now;
      show();
      return;
    }
    if (Math.abs(now - last) < STEP_ASIDE_JITTER_PX) return;
    button.classList.toggle(PRIMARY_AWAY, now > last);
    last = now;
  };
  document.addEventListener("scroll", onScroll, { passive: true });
  button.addEventListener("focus", show);
  return () => {
    document.removeEventListener("scroll", onScroll);
    button.removeEventListener("focus", show);
    show();
  };
}

// ---------- Compact title, images and the split view (#123, #124, #122) ----------

const TOPBAR_TITLED = "ls-topbar--titled";
const MEDIA = ".ls-media";
const MEDIA_LOADED = "ls-media--loaded";
const MEDIA_CACHED = "ls-media--cached";
const MEDIA_FAILED = "ls-media--failed";

/** Where a list page shows the open record in a pane beside the list (ls-split) rather than a dialog. The bundle uses the same width. */
export const SPLIT_QUERY = "(min-width: 1200px)";

/**
 * Shows the page's title in its ls-topbar on a phone once the large title has scrolled up under the bar (#123): the bar takes
 * ls-topbar--titled, and its title rises 8px as it fades in over motion-quick. Scrolling back down hides it again. Returns a cleanup.
 */
export function compactTitle(bar, title) {
  if (typeof IntersectionObserver !== "function") return () => {};
  const height = bar.offsetHeight;
  const observer = new IntersectionObserver(
    ([entry]) => {
      const top = entry.rootBounds?.top ?? height;
      bar.classList.toggle(TOPBAR_TITLED, !entry.isIntersecting && entry.boundingClientRect.bottom <= top);
    },
    { rootMargin: `-${height}px 0px 0px 0px` },
  );
  observer.observe(title);
  return () => observer.disconnect();
}

/**
 * Fades an ls-media image in over motion-base once it has loaded and decoded (#124), over the placeholder in the photo's main colour.
 * An image the browser already has shows at once with no fade (ls-media--cached), and one that fails shows the failed state, never a
 * broken-image glyph. Returns a cleanup.
 */
export function revealImage(img) {
  const media = img.closest?.(MEDIA) ?? img.parentElement;
  let live = true;
  const loaded = (cached) => {
    media.classList.remove(MEDIA_FAILED);
    media.classList.toggle(MEDIA_CACHED, cached);
    media.classList.add(MEDIA_LOADED);
  };
  const failed = () => {
    media.classList.remove(MEDIA_LOADED, MEDIA_CACHED);
    media.classList.add(MEDIA_FAILED);
  };
  if (img.complete && img.getAttribute("src")) {
    if (img.naturalWidth) loaded(true);
    else failed();
  }
  const onLoad = () => {
    const show = () => {
      if (live && !media.classList.contains(MEDIA_LOADED)) loaded(false);
    };
    Promise.resolve(typeof img.decode === "function" ? img.decode() : undefined).then(show, show);
  };
  const onError = () => {
    if (live) failed();
  };
  img.addEventListener("load", onLoad);
  img.addEventListener("error", onError);
  return () => {
    live = false;
    img.removeEventListener("load", onLoad);
    img.removeEventListener("error", onError);
  };
}
