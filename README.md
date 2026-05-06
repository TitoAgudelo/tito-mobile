# Tito Mobile

Mobile companion app for [tito.website](https://tito.website) — a portfolio for senior
software engineer **Tito Agudelo**. Built with **React Native (Expo) + TypeScript**.
The app mirrors the website's branding (deep dark theme, indigo→violet accent) and
adapts every section into a touch-first experience.

---

## 1. Setup

> Requires Node 20+ and the Expo Go app (or simulators) for the easiest run.

```bash
cd tito-mobile
npm install            # or pnpm / yarn / bun

npm run ios            # iOS simulator
npm run android        # Android emulator
npm start              # Choose target from the Expo dev menu
```

To run on a physical device, install **Expo Go** and scan the QR code printed by
`npm start`.

Type-check the project at any time:

```bash
npm run typecheck
```

### Configuration

The app talks to two backends:

| Concern                          | Base URL config                | File                          |
| -------------------------------- | ------------------------------ | ----------------------------- |
| Portfolio (projects, RAG, contact) | `expo.extra.apiBaseUrl`       | `src/services/api.ts`         |
| **Booking, donations, availability, agent, push** | `expo.extra.bookingsApiUrl` | `src/services/bookingsApi.ts` |
| Stripe publishable key           | `expo.extra.stripePublishableKey` | `App.tsx → StripeProvider` |

The bottom-tab bar is **monetization-led**: Home / **Hire** (services) /
**Assist** (AI booking assistant) / **Donate** / **More**. Stack-pushed
screens for the booking flow, donation flow, project detail, and the
"My bookings" device-local list.

For local development with `tito-backend` running on port 8000, defaults already
point to `http://localhost:8000`. Drop your Stripe `pk_test_…` into
`app.json → expo.extra.stripePublishableKey` to enable PaymentSheet.

All portfolio API calls fall back to bundled content so the app stays usable
offline. Booking calls require the backend to be reachable.

---

## 2. Folder Structure

```
tito-mobile/
├── App.tsx                  # Root component (gesture handler + safe area)
├── index.ts                 # Expo entry — registers App
├── app.json                 # Expo config (icons, splash, scheme, dark UI)
├── babel.config.js          # Reanimated plugin + @ → ./src alias
├── tsconfig.json            # Strict TS + path alias
└── src/
    ├── components/          # Reusable UI primitives
    │   ├── ScreenContainer.tsx
    │   ├── Button.tsx
    │   ├── Card.tsx
    │   ├── SectionLabel.tsx
    │   ├── GradientText.tsx
    │   ├── ProjectCard.tsx
    │   ├── SkillBadge.tsx
    │   ├── TimelineItem.tsx
    │   ├── StatTile.tsx
    │   ├── Loading.tsx
    │   └── ErrorView.tsx
    ├── screens/
    │   ├── HomeScreen.tsx           # Hero, stats, featured work
    │   ├── AboutScreen.tsx          # Bio, timeline, embedded tech stack
    │   ├── SkillsScreen.tsx         # Standalone skills screen (wire up if desired)
    │   ├── ProjectsScreen.tsx       # Searchable list with pull-to-refresh
    │   ├── ProjectDetailScreen.tsx  # Per-project deep dive
    │   ├── RagDemoScreen.tsx        # Chat UI for the website's /api/rag
    │   └── ContactScreen.tsx        # Validated form + alt links
    ├── navigation/
    │   ├── RootNavigator.tsx        # Stack: Tabs + ProjectDetail (with linking)
    │   ├── TabNavigator.tsx         # Bottom tabs (Home / About / Projects / RAG / Contact)
    │   └── types.ts
    ├── services/
    │   ├── api.ts                   # Fetch wrapper: timeout, JSON, typed ApiError
    │   ├── projects.ts              # Featured-work API (offline fallback)
    │   ├── contact.ts               # POST /contact
    │   └── rag.ts                   # POST /rag with graceful fallback
    ├── hooks/
    │   ├── useAsync.ts              # Generic abortable async hook
    │   ├── useProjects.ts           # useAsync(fetchProjects)
    │   └── useTheme.ts
    ├── store/
    │   ├── contactStore.ts          # zustand: form state + submit
    │   └── ragStore.ts              # zustand: chat history
    ├── theme/
    │   ├── colors.ts                # Ported 1:1 from globals.css
    │   ├── typography.ts            # Inter / Geist Mono mapped to system fonts
    │   ├── spacing.ts               # Spacing, radius, shadow scales
    │   └── index.ts
    ├── data/
    │   └── content.ts               # PROFILE, TIMELINE, SKILL_GROUPS, PROJECTS
    └── utils/
        ├── linking.ts               # Email / GitHub / LinkedIn / web browser
        └── validation.ts            # Contact-form validation
```

---

## 3. Mapping: Website → Mobile

| Website section / page          | Mobile destination                              |
| ------------------------------- | ----------------------------------------------- |
| Hero ("Hi, I'm Tito…")          | `HomeScreen` — hero, CTA buttons, stat tiles    |
| Featured Work strip             | `HomeScreen` (top 3) → `ProjectsScreen` (full)  |
| **About Me**                    | `AboutScreen` — bio + metrics card              |
| Career Timeline                 | `AboutScreen` — `TimelineItem` list             |
| **Skills / Tech Stack**         | `AboutScreen` (embedded) or `SkillsScreen`      |
| **Projects** detail             | `ProjectDetailScreen` (deep-link `/projects/:id`)|
| **RAG Demo** page               | `RagDemoScreen` — full chat UI                  |
| **Contact** form                | `ContactScreen` — validated form + alt links    |
| GitHub / LinkedIn / Email links | `utils/linking.ts` opens in-app browser/mail    |
| Glass card / gradient border    | `Card` + `GradientText` + `LinearGradient`      |
| Pill section labels             | `SectionLabel`                                  |
| `.btn-glow` primary CTA         | `Button variant="primary"` (LinearGradient)     |
| `.btn-outline`                  | `Button variant="outline"`                      |

The `SkillsScreen` is shipped as a separate screen so you can promote it into
the tab bar (or push it from About) without restructuring anything else.

---

## 4. API Integration

`src/services/api.ts` exposes a typed `request<T>` helper — fetch + abortable
timeout + JSON parsing + `ApiError`. Service modules build on top:

```ts
// fetchProjects → GET /projects, falls back to bundled content offline
const projects = await fetchProjects(signal);

// sendContactMessage → POST /contact
await sendContactMessage({ name, email, subject, message });

// askRag → POST /rag, falls back to a canned reply if unreachable
const { answer, sources } = await askRag(question);
```

If the website's `/api` shape differs, edit only the parsing in those three
service files — screens, hooks and stores stay untouched.

---

## 5. State Management

**Zustand** is used for cross-screen state:

- `contactStore` — form fields, `submit()`, `status`, `reset()`.
- `ragStore` — chat history, `ask()`, `clear()`.

Per-screen async work (`projects`, `project detail`) uses the local
`useAsync` hook so each screen stays fully cancellable on unmount.

---

## 6. Styling System

Everything ships through `src/theme`:

- `colors` — palette ported from the website's `globals.css` (`--color-bg`,
  `--color-accent`, etc.).
- `typography` — semantic scales (display / h1–h3 / body / caption / monoLabel).
  Inter and Geist Mono are mapped to `System` and `Menlo` so the app runs with
  zero font assets; load custom fonts via `expo-font` if you want exact parity.
- `spacing`, `radius`, `shadow` — design tokens.

All components consume tokens via `StyleSheet.create({ ... })` — no global CSS,
no Tailwind, fully predictable on both platforms.

---

## 7. Mobile-Specific Improvements Over the Website

1. **Native bottom-tab navigation** with a blur background on iOS — much better
   than a single-page scroll on a 6" screen.
2. **Pull-to-refresh** on the projects list.
3. **Search filter** on the projects list (the website lists 5 — a search isn't
   strictly necessary but pays off if/when this grows).
4. **Haptic feedback** on every primary action (`Haptics.selectionAsync`).
5. **In-app browser** (`expo-web-browser`) preserves session and theme color
   instead of kicking the user out to Safari/Chrome.
6. **Direct mail/social links** that respect platform conventions.
7. **Offline-first content** — if the API is unreachable, the user still sees
   bundled featured work, profile and timeline.
8. **Deep linking** (`titomobile://projects/<id>` and the matching universal
   link) so a "Share" CTA can open straight to the project.
9. **Form validation** with field-level errors — better than HTML5 form behavior
   on mobile.
10. **`KeyboardAvoidingView`** on Contact and RAG so the input isn't covered.

---

## 8. Performance & Accessibility

- `React.memo` on heavy list components (`ProjectCard`, `Button`, `Card`,
  `ScreenContainer`).
- `useCallback` / `useMemo` for navigation handlers and filter computations.
- Lists are short (≤10) so `ScrollView` is correct here; swap to `FlashList` if
  the project catalog grows past ~30 items.
- `useAsync` cancels in-flight requests on dependency change and unmount.
- All interactive elements have `accessibilityLabel` and `accessibilityRole`.
- `accessibilityState={{ busy, disabled }}` on loading buttons.
- Status bar locked to `light` and system UI background to `#0A0A0F` to avoid
  flash-of-white on cold start.
- Honors `prefers-reduced-motion` on web (Reanimated handles native).

---

## 9. Assumptions

- The website's API at `https://tito.website/api` may not expose
  `/projects`, `/contact`, `/rag` exactly as wired here — every service
  degrades gracefully and the app stays fully usable. Update the three
  service modules to match your real endpoints.
- Inter / Geist Mono are mapped to system fonts to keep the cold-start
  fast and the bundle small. To match pixel-perfect, install
  `@expo-google-fonts/inter` + `@expo-google-fonts/geist-mono` and load
  them in `App.tsx`.
- Project URLs default to `tito.website` since the website doesn't expose
  per-project external links in the public content; replace per-project
  in `src/data/content.ts` when available.

---

## 10. Next Steps

- Add `expo-notifications` if you want re-engagement (e.g. "Tito just
  shipped a new project").
- Wire `expo-share` on the project detail screen for a native share sheet.
- Add a Detox or Maestro smoke flow for the contact form.
- Run `expo doctor` and follow the version-matching suggestions before
  submitting to the stores.
