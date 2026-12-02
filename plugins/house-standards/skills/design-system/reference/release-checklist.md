# Release checklist

What "finished" means for a change to a house frontend (#117). Walk it before a PR that changes UI is marked ready, and before a release. Each line says how to check it; report any line that fails, or that couldn't be checked and why.

| Check | How |
| --- | --- |
| A tap answers within 100ms on a mid-range Android | Chrome DevTools Performance panel with 4x CPU throttling, or a real mid-range phone over remote debugging: the pressed state and the result of a one-tap command show in the frame after the tap (`frontend.md`, one-tap commands update at once) |
| The app opens offline and shows last-known data | Installed app, DevTools Network set to Offline, reload: the shell and the last page's data show, with the offline notice, and no blank page |
| 200% zoom and 320px reflow (WCAG 1.4.4, 1.4.10) | Browser zoom at 200%, and a 320px-wide window: nothing clips or overlaps and nothing scrolls sideways except a table or board in its own scroller. Also at a 20px browser default text size |
| Both themes | A screenshot of each changed page in `light` and `dark` (Playwright's `colorScheme`), looked at side by side |
| Forced colours | Windows High Contrast, or Chrome's Rendering panel with `forced-colors: active`: every chosen, current, focused and progress state still shows |
| Reduced motion | Rendering panel with `prefers-reduced-motion: reduce`: nothing slides or scales, and every exit still finishes so elements leave |
| More contrast | Rendering panel with `prefers-contrast: more`: hairlines and muted text take the stronger tokens |
| Keyboard only, shortcuts included | Tab through each changed page without a mouse: the skip link, visible focus on every control, `/`, `n`, `z` and `?` doing what Keyboard says, Escape closing what it should, and focus landing on the `h1` after each navigation |
| A screen reader | NVDA (Windows) or TalkBack (Android) through the changed flow: names, states, live announcements (toasts, quick add) and the Move route for anything that drags |
| Long-press on the app's own chrome | On a phone, long-press the tab bar, sidebar, buttons and chips: nothing is selected, and the installed app opens no link menu (#114) |
| Swiping a period on a phone | On a phone, swipe a week or month sideways: the panel follows the finger and pages on, an up-and-down drag still scrolls, and the first and last periods resist and settle back (#126) |
| Wide and narrow layouts of a list page | At 1199px and 1200px wide, open a record: a dialog below, the split pane from 1200px, with the same URL; at 375px, scroll a page one level down until its top bar shows the title (#122, #123) |
| A link to one record opens it | From Today, tap one record in another module: a bill opens its dialog over its list with the list's URL and `?bill=`, a recipe opens its page, and closing or Back returns to Today. A link to several ("2 overdue") lands on the list with each row marked |
| Back unwinds a journey across modules | On a phone, go Today → a linked page in another module → one level down, then tap the page's back link at each step: it names and returns to the page before, as you left it, and the system Back agrees. Reload a page one level down in a new tab: its back link names its parent |
| Installed-app shortcuts open their pages | Long-press the installed app's icon and open each shortcut from the manifest |
| No console errors and no requests off the origin | DevTools Console and Network through the changed flow: no errors or warnings, and every request goes to the app's own origin (fonts included, #112) |
| Real-user INP and LCP within budget | The app's real-user metrics: INP at the 75th percentile under 200ms, LCP under 2.5s, over the last 7 days on phones |

The consumer PR template (`templates/consumer/.github/pull_request_template.md`, added by `adopt-house-standards`) links this file, so every UI PR answers it.
