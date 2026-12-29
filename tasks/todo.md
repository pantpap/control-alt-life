# Tasks: Control Alt Life landing page

Every task also requires `npm run build` to pass and a visual check at 375px and 1440px.

## Phase 1: Foundation

- [x] **T1: Theme and page shell** (depends on: none)
  - Acceptance:
    - Inter and JetBrains Mono load from the site itself, and Greek text renders in both.
    - Theme tokens, grid background, and the glass, key-button and focus styles exist in `styles.css`.
    - The page has `lang="el"`, a Greek title and a description. The starter page, its spec file and the empty routes are gone.
  - Verify: no requests to Google Fonts in the network log.
  - Files: `package.json`, `src/index.html`, `src/styles.css`, `src/app/app.ts`, `app.html`, `app.config.ts`; delete `app.css`, `app.spec.ts`, `app.routes.ts`

- [x] **T2: Navbar** (depends on: T1)
  - Acceptance:
    - Logo, four anchor links and the Spotify button match the spec.
    - Below 768px a menu button opens the links. Escape and link selection close it.
  - Verify: operate the menu by keyboard only.
  - Files: `data/links.ts`, `components/icon/icon.ts`, `components/kbd-logo/kbd-logo.ts`, `components/navbar/navbar.ts`, `navbar.html`

## Phase 2: Player

- [x] **T3: Episode data and PlayerService** (depends on: T1)
  - Acceptance:
    - Six typed episodes exist, with invented content marked as placeholder.
    - The service supports load, toggle, seek, speed and close, and resets at the end of an episode.
  - Verify: type-checks in the build. Behaviour is checked through T4.
  - Files: `models/episode.ts`, `data/episodes.ts`, `services/player.service.ts`

- [x] **T4: Hero with featured player** (depends on: T2, T3)
  - Acceptance:
    - Headline, verbatim tagline, schedule and three platform buttons are visible.
    - Play, pause, seek and all three speeds work on the waveform player.
    - At 1.5x, 10 seconds of real time advances the position by 15 seconds, within 1 second.
  - Verify: time the 1.5x case in the browser. Seek with the arrow keys.
  - Files: `components/player-controls/player-controls.ts`, `player-controls.html`, `components/hero/hero.ts`, `hero.html`

- [x] **T5: Sticky mini-player** (depends on: T4)
  - Acceptance:
    - It appears after first play, stays in step with the hero card, and can be closed.
    - It does not cover the end of the page.
  - Verify: change state in each player and confirm that the other follows.
  - Files: `components/mini-player/mini-player.ts`, `mini-player.html`, `app.ts`, `app.html`

### Checkpoint A: Player
- [x] Hero and mini-player agree on episode, state, position and speed
- [x] No console errors

## Phase 3: Discovery

- [x] **T6: Episodes explorer** (depends on: T5)
  - Acceptance:
    - Search and category combine. "φυγη" finds the Comfort Zone episode, and every category has a result.
    - The result count is announced, and the empty state has a working reset button.
    - Clicking an episode plays it in the mini-player, and the active card is marked.
  - Verify: run each search and category case in the browser.
  - Files: `components/episodes/filter-episodes.ts`, `episodes.ts`, `episodes.html`, `app.ts`, `app.html`

- [x] **T7: Topics** (depends on: T1)
  - Acceptance: all eight core topics appear, and the navbar link reaches the section.
  - Verify: the heading is not hidden behind the navbar after following the link.
  - Files: `data/topics.ts`, `components/topics/topics.ts`, `topics.html`, `app.ts`, `app.html`

## Phase 4: People and community

- [x] **T8: Hosts** (depends on: T1)
  - Acceptance: two equal cards with the supplied dynamic line and contrasting viewpoints, marked as placeholder in the data file.
  - Verify: cards have equal height on desktop and stack on mobile.
  - Files: `models/host.ts`, `data/hosts.ts`, `components/hosts/hosts.ts`, `hosts.html`, `app.ts`, `app.html`

- [x] **T9: Community and newsletter** (depends on: T2)
  - Acceptance:
    - The Discord card shows the required title and no invented numbers.
    - Empty and malformed emails show distinct Greek errors linked to the field.
    - A valid email shows that sign-ups are not open and that nothing was stored.
  - Verify: submit all three cases by keyboard.
  - Files: `components/community/community.ts`, `community.html`, `app.ts`, `app.html`

- [x] **T10: Footer** (depends on: T2)
  - Acceptance: social links, an RSS badge marked "σύντομα" that is not a link, and copyright with the current year.
  - Verify: the footer is fully visible with the mini-player open.
  - Files: `components/footer/footer.ts`, `footer.html`, `app.ts`, `app.html`

### Checkpoint B: Full page
- [x] All sections are present and all four navbar links work

## Phase 5: Verification

- [x] **T11: Final verification** (depends on: T1 to T10)
  - Acceptance:
    - Every success criterion in `SPEC.md` is checked in a browser and ticked, or reported as failing.
    - The page works at 375, 768, 1024 and 1440px, by keyboard only, and with reduced motion.
    - The production bundle is under 500 kB with no budget warnings.
  - Verify: build output, browser console and screenshots.
  - Files: `SPEC.md`, plus fixes where needed
