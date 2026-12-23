// Types for keyboard.js, the Lilac & Sage keyboard shortcuts (components.md, Keyboard).

/** The actions a shortcut can mean. */
export type ShortcutAction = "search" | "primary" | "undo" | "help";

/** Each shortcut's key, by action: / for search, n for the page's primary action, z for the current toast's Undo, ? for the shortcuts dialog. */
export declare const SHORTCUT_KEYS: Readonly<Record<ShortcutAction, string>>;

/** The action a keydown means, or null while typing, inside a dialog, with Ctrl, Cmd or Alt held, on a repeat, or when already handled. */
export declare function shortcutFor(event: KeyboardEvent): ShortcutAction | null;

/** For the undo shortcut: runs the current toast's Undo (aria-keyshortcuts="z"), or focuses any other action. Null when no toast has an action. */
export declare function toastShortcut(region: ParentNode): "ran" | "focused" | null;

/**
 * Makes Enter move through a form's text fields: Next on every field but the last, which shows `last` and submits. It acts after every
 * other handler, React's included, and leaves alone an Enter one of them took with preventDefault. Fields that appear later are picked up.
 * Returns a cleanup.
 */
export declare function enterMovesOn(form: HTMLFormElement, options?: { last?: "done" | "go" | "send" }): () => void;
