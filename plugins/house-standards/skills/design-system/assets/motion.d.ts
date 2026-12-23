// Types for motion.js, the Lilac & Sage motion helpers (brand book Motion patterns 1 to 4).

export interface Point {
  x: number;
  y: number;
}

/** Where each element was when capture() ran, in viewport pixels. */
export type Captured = Map<HTMLElement, Point>;

export declare const LIFT_DELAY_MS: 350;
export declare const LIFT_VIBRATION_MS: 15;
export declare const MOVE_TOLERANCE_PX: 8;
export declare const EDGE_ZONE_PX: 48;
export declare const MAX_SCROLL_STEP_PX: 16;
/** The motion-wait token in ms, for the router's defaultPendingMs: how long a navigation waits for the next page's data. */
export declare const MOTION_WAIT_MS: 400;

/** Measures a list's children (minus `exclude`), or the given elements, before the DOM changes. */
export declare function capture(elements: HTMLElement | Iterable<HTMLElement>, exclude?: HTMLElement): Captured;

/** Slides captured elements from where they were to where they are now, over motion-base. Empty when it is 0ms. */
export declare function slideFrom(captured: Captured): Animation[];

/** Moves the drop slot with `place()` and slides the list's other items to their new positions. */
export declare function moveSlot(list: HTMLElement, held: HTMLElement, place: () => void): Animation[];

/** Settles the held item into the slot on release; `drop()` ends the lifted state and puts it in the slot's place. */
export declare function settle(held: HTMLElement, drop: () => void): Animation | null;

/** For a card or a row's ls-drag-handle. Mouse lifts at once; touch lifts after LIFT_DELAY_MS unless the finger moves first, then holds the page still until the finger is raised. Returns a cleanup function. */
export declare function pressToLift(el: HTMLElement, lift: (down: PointerEvent) => void): () => void;

/** Space a bar of the app's own covers at the top or bottom of the viewport, in px. */
export interface EdgeInsets {
  top?: number;
  bottom?: number;
}

/**
 * Scrolls `scroller` (document.scrollingElement for the page) while `pointer` is near its edge. The zones start above a fixed
 * ls-tabbar and anything docked on it (ls-quickadd--dock, ls-timerbar), below a stuck page header tab row or bar, and inside `insets`. Returns whether it scrolled.
 */
export declare function scrollNearEdge(scroller: Element, pointer: Point, insets?: EdgeInsets): boolean;

/** Runs scrollNearEdge on every animation frame with the pointer's last position; `onScroll` places the slot again. Returns a stop function. */
export declare function scrollWhileHeld(scrollers: Element[], pointer: () => Point, onScroll: (pointer: Point) => void, insets?: EdgeInsets): () => void;

/** Resolves once `el`'s exit animations (its ::backdrop included) have finished; call after close(), hidePopover() or adding ls-leave, then remove it. */
export declare function afterLeaving(el: Element): Promise<void>;

/** Where a page sits: its top-level place ("budget") and its depth (0 for the place's own pages and tabs, 1 one level down). */
export interface PagePlace {
  place: string;
  depth: number;
  /** A place's own page: its tab's place in the row, from 0, so tabs page the way they lie (#126). */
  tab?: number;
}

/** The view transition types the bundle animates between pages. */
export type NavigationMotion = "ls-switch" | "ls-tab" | "ls-step-next" | "ls-step-previous" | "ls-drill" | "ls-back";

/** The view transition type for a navigation, chosen by where it lands: another place fades through, deeper drills, shallower goes back, a sibling tab fades the panel. */
export declare function navigationMotion(from: PagePlace, to: PagePlace): NavigationMotion;
/** How long a toast stays, in ms: the motion-toast token. */
export declare const TOAST_MS: number;

/** Places a control's span.ls-marker on its current option (ls-segmented, ls-tabs), measured in the control's own coordinates. Slides over motion-base, starting two animation frames later; jumps at once the first time and when `animate` is false.
 * In a row that scrolls sideways it also brings the current option into view, with 24px of the next one showing (#177). */
export declare function placeMarker(marker: HTMLElement, current: Element | null, options?: { animate?: boolean }): void;

/** Calls `onTimeout` after TOAST_MS, holding the timer and the countdown line (ls-toast--held) while a mouse is over the toast or focus is inside. With `keep` it never times out (ls-toast--kept). Returns a stop function. */
export declare function toastTimer(toast: HTMLElement, onTimeout: () => void, options?: { keep?: boolean }): () => void;

/** The element that takes `control`'s place when `row` leaves: the same control on the next staying row, else the previous one, else `fallback`. */
export declare function nextInPlace(row: Element, control: Element | null, fallback?: HTMLElement | null): HTMLElement | null;

/** If focus is inside a leaving row, moves it to nextInPlace(row, focused, fallback). Call before the row goes inert. Returns the element focused. */
export declare function focusAfterLeaving(row: Element, fallback?: HTMLElement | null): HTMLElement | null;

/** Fades a list's first six rows in motion-stagger apart (ls-stagger) on its first render with data, and takes the class off once they land. */
export declare function staggerIn(list: Element): Promise<void>;

/** Opens a dialog by growing it from the tapped row over motion-travel. Falls back to `open` alone without view transition types or when the row is off screen. */
export declare function openFrom(origin: HTMLElement, open: () => void | Promise<void>, dialog: () => HTMLElement | null): Promise<void>;

/** Closes a dialog by shrinking it back into its row over motion-base. Falls back to `close` alone when the row has gone or is off screen. */
export declare function closeTo(origin: HTMLElement, close: () => void | Promise<void>, dialog: () => HTMLElement | null): Promise<void>;

/** The motion-flash token in ms: how long ls-flash marks a row, and how long a button shows ls-btn__done. */
export declare const MOTION_FLASH_MS: number;

/** The buzz, in ms, when an item is ticked or a list is finished. */
export declare const TICK_VIBRATION_MS: number;

/** Buzzes for TICK_VIBRATION_MS where supported, never under reduced motion. Returns whether it buzzed. */
export declare function vibrateTick(): boolean;

/** Applies a theme change as a crossfade over motion-base (view transition type ls-theme), or at once without view transition types. */
export declare function switchTheme(apply: () => void): Promise<void>;

/**
 * Hands the installed app's launch (ls-launch) over to the first page once it has rendered, after the mark's entrance: a fade through
 * (view transition type ls-launch), or a fade out without view transition types. Removes a launch that never showed at once.
 * Resolves once the layer has gone: true when it was on screen, so focus the page's h1; false when there was nothing to hand over.
 */
export declare function endLaunch(launch?: Element | null): Promise<boolean>;

/** When tooltips show:the first after motion-wait, the next at once while one is showing or just closed, and at once for focus. */
export interface TooltipTiming {
  enter(show: () => void): void;
  focus(show: () => void): void;
  leave(hide: () => void): void;
}

/** One shared timing for every tooltip in the app. */
export declare function tooltipTiming(): TooltipTiming;

/** What tapping the current place does: scroll to the top, go to its root, or nothing. */
export type Reselect = "top" | "root" | "none";

/** Where each top-level place was left, for the tab bar and sidebar. */
export interface PlaceMemory {
  leave(place: string, href: string, scrollY: number): void;
  target(place: string, root: string): { href: string; scrollY: number };
  reselect(href: string, root: string, scrollY: number): Reselect;
  forget(): void;
}

/** Remembers each place's last page and scroll for the session. */
export declare function placeMemory(): PlaceMemory;

/** Values a line chart draws: numbers, or arrays of them nested as the chart needs. */
export type LineValues = number | readonly LineValues[];

/**
 * Moves a line chart's values to new ones over motion-base (#120), calling `draw` each frame and with `to` last. A change of shape,
 * or reduced motion, draws `to` at once. Returns a function that stops it where it is.
 */
export declare function moveLine<T extends LineValues>(from: T, to: T, draw: (values: T) => void, el?: Element): () => void;

/** Calls `onPick` with the legend key's data-series on hover, focus or a press (aria-pressed), and null when none (#120). Returns a cleanup. */
export declare function pickFromLegend(legend: Element, onPick: (series: string | null) => void): () => void;

/** Rolls an ls-amount from the value on screen to `text`, dropping any old value still fading (#120). Resolves once the old one has gone. */
export declare function rollAmount(amount: Element, text: string): Promise<void>;

/** A sideways drag this far pages the period when let go. */
export declare const SWIPE_STEP_PX: number;
/** A flick pages from this far, at FLICK_PX_PER_MS or faster. */
export declare const FLICK_MIN_PX: number;
export declare const FLICK_PX_PER_MS: number;
/** View transition types for another period. */
export declare const STEP_NEXT: "ls-step-next";
export declare const STEP_PREVIOUS: "ls-step-previous";

/** 1 for the next period, -1 for the previous one. */
export type StepDirection = 1 | -1;

/** The view transition type for stepping a period by its buttons, so they page the same way as a swipe (#126). */
export declare function stepMotion(direction: StepDirection): typeof STEP_NEXT | typeof STEP_PREVIOUS;

/**
 * Pages a period's panel by swiping (#126): it follows the finger sideways, then `step` runs inside a view transition that carries
 * on from there, or the panel settles back. Vertical drags stay the page's scroll; a mouse never swipes. Returns a cleanup.
 */
export declare function swipeToStep(
  panel: HTMLElement,
  options: { canStep(direction: StepDirection): boolean; step(direction: StepDirection): void | Promise<void> },
): () => void;

/** Scrolls shorter than this neither hide nor show the floating primary. */
export declare const STEP_ASIDE_JITTER_PX: 8;

/** Moves a phone's floating primary out of the way while the page scrolls down and back on the way up, at the end and on focus. Returns a cleanup. */
export declare function stepAside(button: HTMLElement): () => void;

/** Where a list page shows the open record beside the list (ls-split) rather than in a dialog (#122). */
export declare const SPLIT_QUERY: "(min-width: 1200px)";

/** Shows the page title in its ls-topbar once the large title has scrolled under the bar (#123). Returns a cleanup. */
export declare function compactTitle(bar: HTMLElement, title: Element): () => void;

/** Fades an ls-media image in once decoded, shows a cached one at once, and shows the failed state on error (#124). Returns a cleanup. */
export declare function revealImage(img: HTMLImageElement): () => void;
