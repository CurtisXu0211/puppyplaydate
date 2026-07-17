# Puppy Playdate Meetup 🐾

CS571: Building User Interfaces — Final Web Project
**Group:** Bonbon Yang, Curtis Xu

A React website that helps dog owners find and sign up for local dog social
events around Madison. Browse upcoming playdates, filter by dog size, read the
details, register your pup, comment/reply with other owners, and manage your
registrations on a personal "My Playdates" dashboard.

## Run it

Requires Node.js 18+.

```bash
npm install
npm run dev
```

Then open the URL Vite prints (usually http://localhost:5173).

Other scripts:

```bash
npm run build     # production build into dist/
npm run preview   # preview the production build
```

## How it's built

- **React 18 + Vite.** Initialized as a standard React app per the course
  guidance.
- **Mock backend via `localStorage`.** There is no server. Events and
  registrations are persisted in the browser through the `useLocalStorage`
  hook, so your changes survive a page refresh. Clear site data (or run
  `localStorage.clear()`) to reset to the seed events.

## Meeting the requirements

### At least 5 types of component, meaningfully used

| Component | Role |
|---|---|
| `NavBar` | Top navigation; shows live registration count, highlights active view |
| `SizeFilter` | Segmented control to filter events by dog size |
| `EventCard` | One event in the home grid |
| `Tag` | Reusable pill (accent / neutral / outline) used across views |
| `ProgressBar` | Capacity bar on the detail view |
| `CountdownBadge` | Live ticking timer to event start (via `useCountdown`) |
| `EventDetail` | Full event view; composes several of the above |
| `CommentThread` | Comments + nested replies with inline reply boxes |
| `RegisterForm` | Registration form with field validation |
| `Confirmation` | Post-registration success state |
| `Dashboard` | "My Playdates" list with view/cancel actions |
| `Home` (page) | Landing page composing `SizeFilter` + `EventCard` grid |

### The user can modify the site

- **Filter** events by dog size.
- **Register** for an event (validated form) — this decrements the event's open
  spots and adds the event to *My Playdates*.
- **Cancel** a registration — this frees the spot back up.
- **Post a comment** under any event.
- **Reply** to any comment.
- All of the above **persist across refreshes** via `localStorage`.

### Beyond the draft minimum

- Multiple views (home / detail / register / confirmation / dashboard) with a
  simple state-driven router.
- Form validation with per-field error messages.
- A live countdown timer (from the proposal's function list).
- Responsive grid (3 → 2 → 1 columns) and keyboard-visible focus states.

## Project structure

```
src/
  main.jsx              app entry
  App.jsx               shared state + view routing
  index.css             "Classical" design system (tokens + component classes)
  data/
    events.js           seed events + size-filter options
    utils.js            date / badge / capacity helpers
  hooks/
    useLocalStorage.js  persist state to localStorage (mock backend)
    useCountdown.js      live 1s countdown to a target datetime
  components/           NavBar, SizeFilter, EventCard, Tag, ProgressBar,
                        CountdownBadge, EventDetail, CommentThread,
                        RegisterForm, Confirmation, Dashboard
  pages/
    Home.jsx            landing page
```

## Notes

- This is a public repo: no API keys or Badger IDs are committed.
- `node_modules/` is not included in the submission — run `npm install` to fetch
  dependencies.
