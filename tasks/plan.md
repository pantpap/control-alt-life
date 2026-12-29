# Implementation Plan: Control Alt Life landing page

Status: approved and implemented 2026-12-29. Spec: [`SPEC.md`](../SPEC.md). Task details: [`todo.md`](todo.md).

## Overview

Replace the Angular starter page with the single-page site described in the spec. The player comes first because it carries the most risk and three sections depend on it. Each task leaves the site building and viewable.

## Dependency Graph

```
T1 Theme and shell
 ├── T2 Navbar (icons, logo, links)
 │    ├── T3 Episode data and PlayerService
 │    │    └── T4 Hero and player controls
 │    │         ├── T5 Mini-player
 │    │         └── T6 Episodes explorer
 │    ├── T9  Community
 │    └── T10 Footer
 ├── T7 Topics
 └── T8 Hosts
T11 Final verification (after all)
```

T7 to T10 are independent of each other. They will still be built in sequence, because each one edits `app.html`.

## Architecture Decisions

- **One `PlayerService` with signals.** It holds the active episode, playing state, position and speed as private writable signals, exposed read-only. The hero and mini-player render from it, so they cannot disagree.
- **The hero card shows the player's active episode, starting with the latest.** Once another episode is loaded, the card shows that one and its label changes from "Τελευταίο επεισόδιο" to "Παίζει τώρα". This satisfies the spec rule that both players always agree.
- **"Loaded" is separate from "active".** The latest episode is active from the start, but the mini-player appears only after the visitor plays or selects something. Closing it pauses playback and hides it.
- **Clock deltas, not tick counts.** The timer adds the measured elapsed time multiplied by speed, so browser throttling in background tabs does not cause drift.
- **Native range input for seeking.** It sits over the waveform and gives keyboard and touch support without custom handling.
- **Waveform bars are generated from the episode id.** The shape stays stable for each episode and needs no audio or image files.
- **Pure `filterEpisodes` function.** It normalizes text with NFD, strips accents, lowercases, and treats final "ς" as "σ".
- **Plain anchor links with CSS `scroll-margin-top`.** The site has one page, so the empty `app.routes.ts` and `provideRouter` are removed. The `@angular/router` package stays installed.

## Phases

1. **Foundation:** T1, T2
2. **Player:** T3, T4, T5, then checkpoint A
3. **Discovery:** T6, T7
4. **People and community:** T8, T9, T10, then checkpoint B
5. **Verification:** T11

## Risks and Mitigations

| Risk | Impact | Mitigation |
|---|---|---|
| Hero and mini-player drift apart | High | Single service. Checked at checkpoint A before other sections are built |
| Glass blur makes scrolling slow on phones | Medium | Limit blur to cards, navbar and mini-player. Fall back to a solid background if scrolling stutters |
| Mini-player covers the footer or a focused control | Medium | Add bottom padding to the page and `scroll-padding-bottom` while it is visible |
| Long Greek words break the layout at 375px | Medium | Check each section at 375px within its own task |
| Placeholder content goes live | Medium | Comment markers in `data/`, listed in the final report |
| Visitors expect sound | Low | "Προεπισκόπηση" label beside the controls |

## Open Questions

None blocking.
