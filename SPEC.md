# Spec: Control Alt Life landing page and episode hub

Status: approved and implemented 2026-12-29

## Objective

Build a single-page, dark-only site in Greek for the podcast Control Alt Life. The audience is Greek-speaking software engineers.

A visitor should be able to:

1. Understand within one screen what the podcast is and who it is for.
2. Find an episode by text or category and load it into a player.
3. Meet the two hosts and see how their viewpoints differ.
4. Leave for Spotify, YouTube or Discord, or fill in the newsletter form.

Out of scope: real audio playback, a backend, a CMS, live RSS parsing, episode detail pages, a light theme, SSR, analytics and unit tests.

## Tech Stack

Already in the repository:

- Angular 22 (standalone components, signals, Reactive Forms), TypeScript 6
- Tailwind CSS 4, configured in CSS through `@theme` (there is no `tailwind.config.js`)

To add (approved):

- `@fontsource-variable/inter` and `@fontsource-variable/jetbrains-mono`, both OFL-1.1. Self-hosting avoids sending visitor IPs to Google Fonts.

Icons are inline SVG. No icon, animation or component library.

## Commands

```
Install: npm install
Dev:     npm start          (http://localhost:4200)
Build:   npm run build
Format:  npx prettier --write "src/**/*.{ts,html,css}"
```

## Project Structure

```
src/
  index.html                  lang="el", Greek title and meta description
  styles.css                  Tailwind import, @theme tokens, shared key/glass/grid utilities
  app/
    app.ts                    Page shell: composes the sections and the mini-player
    models/                   Episode, EpisodeCategory, Host, SocialLink interfaces
    data/                     episodes.ts, hosts.ts, topics.ts, links.ts (all editable content)
    services/
      player.service.ts       Active episode, playing state, position, speed
    components/
      kbd-logo/  icon/  player-controls/        shared
      navbar/  hero/  episodes/  topics/        sections
      hosts/  community/  footer/  mini-player/
```

`PlayerService` is the only shared state. Search and filter signals stay inside `episodes`, because nothing else reads them. `player-controls` is used by both the hero card and the mini-player.

## Design System

Source: the `ui-ux-pro-max` "Podcast Platform" profile (Dark Mode OLED with minimal Swiss layout and audio waveform accents), combined with its "Developer Mono" typography direction.

The brief overrides the profile in these places:

| Item | Profile | This project |
|---|---|---|
| Background | `#0F0F23` | `#0B0F19` |
| Accent | Orange `#F97316` | Emerald `#10B981`, cyan `#06B6D4` |
| Page pattern | Scroll-triggered storytelling | Conventional sections, because search and playback are the main tasks |
| Body font | Inter / IBM Plex Sans | Inter |

Plus Jakarta Sans is excluded: Google Fonts serves no Greek subset for it, so Greek copy would fall back to a system font. Inter and JetBrains Mono both include Greek.

Rules:

- Emerald marks primary actions and the playing state. Cyan marks focus, links and secondary highlights. Text on either accent is dark.
- Glass cards: translucent slate, 1px light border, backdrop blur. Blur is limited to cards, navbar and mini-player.
- JetBrains Mono for keys, tags, durations and episode numbers. Inter for headings and body.
- Key-style buttons have a visible lower edge. Hover moves the key down slightly; `:active` presses it fully. Touch devices get the press only.
- Motion lasts 150-300ms and is disabled under `prefers-reduced-motion`.
- The signature visual is a waveform used as the progress bar in the hero card.

## Functional Requirements

### Navbar
- Sticky. Shows the `[Ctrl] + [Alt] + [Life]` logo, four anchor links and the "Ακούστε στο Spotify" button.
- Below 768px the links collapse into a menu button with `aria-expanded`. Escape or choosing a link closes it.

### Hero
- Headline, the supplied tagline verbatim, the schedule line, and Spotify, YouTube and Discord buttons.
- The latest-episode card shows the most recent episode by date, with play/pause, seekable progress, elapsed and total time, and speeds 1x, 1.2x and 1.5x.

### Player
- Playback is simulated by a timer. Position advances by the elapsed time multiplied by the speed.
- There is one player. Hero card and mini-player always agree on episode, state, position and speed.
- When an episode ends, playback stops and position returns to 0.
- The mini-player appears once an episode is loaded, can be closed, and never covers the footer.
- The interface labels the player as a preview ("Προεπισκόπηση") so visitors do not expect sound.

### Episodes explorer
- Search covers title, description, tags and guest. It ignores case and Greek accents, so "φυγη" finds "Φυγή".
- Category pills: Όλα, Καριέρα, AI & Tech, Burnout & Ψυχολογία, Freelancing. Search and category combine.
- The result count is announced through a live region. Zero results show a message and a reset button.
- Clicking an episode loads it and starts simulated playback.

### Topics ("Θεματολογία")
- Shows the eight core topics. The brief lists this navbar link but no matching section, so this section is added.

### Hosts
- Two equal cards for Κυριάκος and Θοδωρής with the supplied dynamic line, monogram avatars and contrasting viewpoints.

### Community and newsletter
- Discord card titled "Μπες στη συζήτηση στο Discord". No invented member or online counts.
- Newsletter form: one required, validated email field. Errors appear beside the field after blur or submit.
- There is no backend. A valid submit shows a message that sign-ups are not open yet and that the email was not stored.

### Footer
- Social links, RSS badge, copyright with the current year.

## Seed Content

Six episodes. Three titles come from the brief:

1. Οι δεσποτικοί experts, asset ή το μεγαλύτερο bottleneck;
2. Comfort Zone: Φυγή ή Παγίδα;
3. Ctrl + Alt + Escape από τον κλασικό μισθό (ft. Παντελής Παπασάββας)

The other three titles, and all descriptions, dates, durations, episode numbers and host viewpoints, are placeholders written for this build. They are marked as such in `data/` and must be replaced before launch. Durations stay within 25-45 minutes and dates are two weeks apart.

## Code Style

Prettier as configured: single quotes, 100 columns. Signal APIs (`input()`, `output()`, `computed()`), `inject()`, and `@if` / `@for`. OnPush is the default in Angular 22, so it is not set explicitly. No `any`, no NgModules, no `effect()` for derived state.

```ts
@Component({
  selector: 'app-episodes',
  templateUrl: './episodes.html',
})
export class Episodes {
  private readonly player = inject(PlayerService);

  protected readonly query = signal('');
  protected readonly category = signal<CategoryFilter>('all');
  protected readonly results = computed(() =>
    filterEpisodes(EPISODES, this.query(), this.category()),
  );

  protected play(episode: Episode): void {
    this.player.select(episode);
  }
}
```

Identifiers and comments are in English. Visible copy and `aria-label` text are in Greek.

## Testing Strategy

No unit tests, as requested. The scaffold's `app.spec.ts` asserts on the starter page and will be deleted with it. Verification is:

- `npm run build` passes with no errors or budget warnings.
- A manual browser pass of every success criterion at 375, 768, 1024 and 1440px.
- A keyboard-only pass, and a console check for errors.

## Boundaries

- Always: build before calling a task done, keep content in `data/`, use theme tokens instead of raw hex in templates, open external links with `rel="noopener noreferrer"`.
- Ask first: adding any dependency beyond the two fonts, changing `angular.json` budgets, connecting a newsletter provider, committing or pushing.
- Never: invent audience statistics, reviews or quotes presented as real; imply that an email was stored; commit secrets.

## Success Criteria

- [x] All six sections and the mini-player render with Greek copy and correct Greek glyphs in both fonts.
- [x] All four navbar links scroll to their section without the navbar covering the heading.
- [x] Play, pause, seek and speed changes in the hero card show immediately in the mini-player, and the reverse.
- [x] At 1.5x, 10 seconds of real time advances the position by 15 seconds, within 1 second.
- [x] Searching "φυγη" returns the Comfort Zone episode; each category returns at least one episode.
- [x] An empty or malformed email shows a Greek error; a valid one shows the "not open yet" message.
- [x] No horizontal scrolling at 375px. Touch targets are at least 44x44px.
- [x] Every control works by keyboard with visible focus. Text contrast is at least 4.5:1.
- [x] The production build succeeds with the initial bundle under 500 kB, and the console shows no errors.

## Decisions

1. Links: the generic `spotify.com`, `youtube.com` and `discord.gg` domains are used for now, defined only in `data/links.ts`.
2. RSS: no feed URL was supplied, so the badge is shown as "σύντομα" and is not a link.
3. Fonts: both self-hosted font packages are approved.
