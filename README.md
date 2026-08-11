# IR-LAMS WebApp (Angular)

A restyled, modular rebuild of the IR-LAMS login screen and the post-login
role dashboard, set up as a complete Angular (NgModule-based) project with
routing, a route guard, and HTTP interceptors wired up end to end.

## Run it

```bash
npm install
npm start        # ng serve, then open http://localhost:4200
```

Demo credentials (no backend required, see "Mock backend" below):

```
Login ID : admin
Password : Admin@123
```

Captcha is generated client-side — type whatever 6-character code is shown
in the canvas image. On success you land on `/dashboard`, which renders the
header, secondary nav, zone map panel, summary cards and chart described
below.

## Project structure

```
src/app/
├── app.module.ts              NgModule root: declarations, imports, interceptor providers
├── app-routing.module.ts      Route table (login, guarded dashboard, fallback)
├── app.component.*            Shell with <router-outlet>
├── core/
│   ├── guards/auth.guard.ts        CanActivate route guard → redirects to /login
│   ├── interceptors/
│   │   ├── auth.interceptor.ts     Attaches Bearer token to outgoing API calls
│   │   └── error.interceptor.ts    Catches 401/403, clears session, redirects
│   ├── services/
│   │   ├── auth.service.ts           Login/logout/session state (BehaviorSubject)
│   │   ├── captcha.service.ts        Generates + verifies the captcha code
│   │   └── dashboard-data.service.ts Mock data for the dashboard (summary, zones, nav menus)
│   └── models/
│       ├── user.model.ts             LoginRequest / AuthResponse / AuthenticatedUser
│       └── dashboard.model.ts        Dashboard-facing data shapes
└── features/
    ├── login/                 Redesigned login screen
    └── dashboard/
        ├── dashboard.component.*       Page composition (grid layout + FAB)
        └── components/
            ├── app-header/            Indigo brand bar — logo, title, icon menus (notifications, settings, profile/logout)
            ├── top-nav/               White secondary bar — Reports/Profile/Admin Masters/etc. dropdowns + Map HRMS ID
            ├── nav-dropdown/          Reusable text+icon dropdown used by top-nav
            ├── icon-menu/             Reusable icon-only dropdown (with badge) used by app-header
            ├── stat-card/             Themed summary tile (Land Holding / Vacant Plots / Encroached Land)
            ├── india-zone-map/        "Indian Railways" panel — illustrative zone map + production units strip
            └── land-asset-chart/      Hand-rolled SVG grouped bar chart (no chart library dependency)
```

## How the pieces fit together

- **Routing** (`app-routing.module.ts`) sends `/` → `/login`, protects
  `/dashboard` with `AuthGuard`, and falls back unknown paths to `/login`.
- **AuthGuard** checks `AuthService.isAuthenticated()`. If there's no token,
  it redirects to `/login?returnUrl=...` so the user lands back where they
  were headed after signing in.
- **AuthInterceptor** is registered as a multi-provider in `app.module.ts`
  via `HTTP_INTERCEPTORS`. It attaches `Authorization: Bearer <token>` to any
  request aimed at `environment.apiBaseUrl`, skipping the login call itself.
- **ErrorInterceptor** watches every response; on a 401/403 it logs the user
  out and bounces them to `/login` with a `sessionExpired` flag the login
  page reads to show a notice.
- **CaptchaService** draws a 6-character code; `LoginComponent` renders it on
  a `<canvas>` with jitter/noise/scratch lines and verifies the typed value
  client-side before calling `AuthService.login()`.
- **DashboardDataService** stands in for the reporting API: summary totals,
  the per-zone chart breakdown, production units, and the nav menu config
  all come from here. Swap each getter for an `HttpClient` call once a real
  endpoint exists — nothing downstream needs to change.
- **The India zone map is illustrative**, not a real GIS boundary dataset —
  a single silhouette path with decorative divider lines and positioned text
  labels. Swap the `<svg>` body in `india-zone-map.component.html` for a
  real map layer (e.g. a GeoJSON-driven library) when that data is available.
- **The bar chart is hand-rolled SVG**, computed in
  `land-asset-chart.component.ts` from the `data` input — no charting
  library dependency. Swap it for ngx-charts/Chart.js if you'd rather not
  maintain the scale math yourself.

## Wiring up a real backend

`AuthService.attemptLogin()` currently returns a mocked response so the app
runs without a server. Swap it for:

```ts
return this.http.post<AuthResponse>(`${environment.apiBaseUrl}/auth/login`, request);
```

(inject `HttpClient` in the constructor) once your IR-LAMS API is available.
Everything else — the guard, both interceptors, the captcha flow — needs no
changes.

## Notes

- Built with Angular 17 (`@angular/cli ^17.3`), NgModule-style (no standalone
  components), matching the project shape you asked for.
- No external icon/UI library — all icons in the login screen are inline SVG
  so the project has zero extra runtime dependencies beyond Angular itself.
