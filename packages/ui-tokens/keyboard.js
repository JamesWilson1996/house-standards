// Lilac & Sage keyboard shortcuts (components.md, Keyboard): one listener at the app root asks shortcutFor() what a key press means,
// and the page runs its search, primary action or the shortcuts dialog. Every shortcut also has a visible control.

/** Each shortcut's key, by action. The ? dialog lists these. */
export const SHORTCUT_KEYS = Object.freeze({ search: "/", primary: "n", undo: "z", help: "?" });

// Typing in any of these must never trigger a shortcut.
const TYPING = 'input, textarea, select, [contenteditable]:not([contenteditable="false"])';
// A modal dialog owns the keyboard while it is open.
const DIALOG = "dialog";

/**
 * The action a keydown means ("search", "primary", "undo" or "help"), or null. It stays quiet while typing in a field, inside a dialog, with
 * Ctrl, Cmd or Alt held (the browser's and the system's shortcuts), on a key held down, and when something else handled the key.
 */
export function shortcutFor(event) {
  if (event.defaultPrevented || event.repeat || event.ctrlKey || event.metaKey || event.altKey) return null;
  const target = event.target;
  if (target?.closest?.(TYPING) || target?.closest?.(DIALOG)) return null;
  const match = Object.entries(SHORTCUT_KEYS).find(([, key]) => key === event.key);
  return match ? match[0] : null;
}

// The toast on screen, not one already leaving. A toast's Undo carries aria-keyshortcuts="z", which screen readers announce.
const TOAST_ACTION = ".ls-toast:not(.ls-toast--leaving) .ls-toast__action";
const KEYSHORTCUTS = "aria-keyshortcuts";

/**
 * Answers the undo shortcut (z) for the app's toast region (#129): runs the current toast's Undo, the action whose aria-keyshortcuts
 * names the key, and moves focus to any other action (View), which holds the toast. Returns "ran", "focused", or null when no toast on
 * screen has an action, so the key is left alone.
 */
export function toastShortcut(region) {
  const action = region.querySelector(TOAST_ACTION);
  if (!action) return null;
  const keys = (action.getAttribute(KEYSHORTCUTS) ?? "").toLowerCase().split(/\s+/);
  if (keys.includes(SHORTCUT_KEYS.undo)) {
    action.click();
    return "ran";
  }
  action.focus();
  return "focused";
}

// Fields where Enter can mean "next": single-line text the phone keyboard types into. Pickers (date, time, select) and choices
// (checkbox, radio) have their own Enter, and a textarea needs Enter for new lines.
const TEXT_TYPES = new Set(["text", "search", "email", "tel", "url", "number", "password"]);
const NEXT = "next";
const ENTER = "Enter";

const typedFields = (form) =>
  [...form.elements].filter((el) => el.tagName === "INPUT" && TEXT_TYPES.has(el.type) && !el.disabled && !el.readOnly && !el.hidden);

// What can change which fields Enter moves through: More options opening, a field turned off. Never enterkeyhint, which this sets.
const FIELD_CHANGES = { subtree: true, childList: true, attributes: true, attributeFilter: ["disabled", "readonly", "hidden", "type"] };

/**
 * Makes a phone keyboard's Enter move through a form's text fields (components.md, Form, #116): every field but the last shows Next and
 * moves focus on; the last shows `last` ("done", "go" or "send") and submits as usual. Enter that another handler took (a combobox
 * picking an option, a date field that can't read its day) or that finishes an IME composition is left alone. It listens on the window,
 * after every handler on the fields and React's own at its root, so it sees what they took (#171). Fields that appear or go later get
 * their hints by themselves. Returns a function that removes it.
 */
export function enterMovesOn(form, { last = "done" } = {}) {
  const setHints = () => typedFields(form).forEach((field, i, fields) => field.setAttribute("enterkeyhint", i === fields.length - 1 ? last : NEXT));
  setHints();
  const onKey = (event) => {
    if (event.key !== ENTER || event.defaultPrevented || event.isComposing || event.shiftKey || event.ctrlKey || event.metaKey || event.altKey) return;
    // Read again, since fields can appear and go (More options in a form).
    const current = typedFields(form);
    const at = current.indexOf(event.target);
    if (at < 0 || at === current.length - 1) return;
    event.preventDefault();
    current[at + 1].focus();
  };
  const view = form.ownerDocument?.defaultView;
  // An app on 1.15 passes a stand-in for its form to call the listener itself; that has no window and nothing to watch.
  if (!view) {
    form.addEventListener("keydown", onKey);
    return () => form.removeEventListener("keydown", onKey);
  }
  const watcher = new view.MutationObserver(setHints);
  watcher.observe(form, FIELD_CHANGES);
  view.addEventListener("keydown", onKey);
  return () => {
    watcher.disconnect();
    view.removeEventListener("keydown", onKey);
  };
}
