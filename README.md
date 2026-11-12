# Earthquake Dashboard

An analytics dashboard for live earthquake data from the [USGS Earthquake Catalog](https://earthquake.usgs.gov/). It shows key metrics, a sortable events table, a magnitude distribution chart, and a drilldown page with depth, coordinates and region for every event.

The project was built step by step over six labs. Each lab lives in its own branch (`lab-1` ... `lab-6`) and was submitted as a pull request into the previous one, so the history shows how the app evolved from a few static widgets into a complete dashboard.

## Features

- **KPI cards:** number of events in the last 24 hours, maximum magnitude, average depth.
- **Events table:** time, place, magnitude, depth, category; sortable by four fields; click a row to open its details.
- **Magnitude distribution chart:** number of events per magnitude range, switchable between bars, line and area.
- **Drilldown:** `/event/:id` shows region, depth, coordinates, time, status, tsunami flag and more, with a link to the official USGS page.
- **Filters:** place search, minimum magnitude, period (24 h / 7 d / 30 d) and result limit, with a reset button.
- **Favorites:** star any event in the table or on its details page; the counter is shown in the header.
- **Light / dark theme**, persisted between sessions.
- **Loading, error and empty states** for every request, plus "event not found" and 404 pages.

## Tech stack

| Area | Tools |
|---|---|
| Framework | React, Vite (JavaScript) |
| Routing | React Router v7 |
| Global state | Zustand (with `persist` middleware) |
| UI library | Material UI (MUI) |
| Charts | Recharts |
| Data | USGS FDSN Event API (GeoJSON) |
| Tooling | ESLint, Conventional Commits |

## Getting started

```bash
npm install
npm run dev
```

Open `http://localhost:5173`. No API key is required.

## Data source

The app uses the public FDSN Event API:

```
https://earthquake.usgs.gov/fdsnws/event/1/query
```

Query parameters are built from the active filters in `src/api/earthquakeApi.js`:

```js
const params = new URLSearchParams({
  format: 'geojson',
  orderby: 'time',
  starttime: startTime,
  limit,
})
```

Place search is done on the client, because the API has no text search.

## Project structure

```
src/
├── api/          # URL builders and GeoJSON normalization
├── components/   # presentational and connected UI components
├── containers/   # data-aware containers
├── hooks/        # custom hooks (useFetch, useDebounce, useEarthquakes, ...)
├── pages/        # route pages (Home, Event, NotFound)
├── store/        # Zustand store and selectors
├── theme/        # MUI theme provider
└── utils/        # pure helpers (stats, sorting, chart data, filters)
```

---

# What was built in each lab

## Lab 1: Simple dashboard widgets

**Goal:** split the UI into components, pass data through props, manage local state with `useState`, handle events.

Four independent widgets were built on mock data that mimicked the USGS structure:

- **`KpiCard`**: a stateless, reusable presentational component. One component renders every KPI card from an array:

  ```jsx
  {kpiData.map((kpi) => (
    <KpiCard key={kpi.id} title={kpi.title} value={kpi.value}
             change={kpi.change} trend={kpi.trend} />
  ))}
  ```

- **`Counter`**: local `useState` with immutable functional updates and `+` / `-` / reset:

  ```jsx
  const increment = () => setValue((prev) => Math.min(max, prev + step))
  ```

- **`UnitToggle`**: switches depth between kilometers and miles using conditional rendering.
- **`FilteredList`**: a controlled `<select>` that filters a list without mutating the source array; list items use a stable `key={event.id}`.
- **`Card`**: a layout wrapper that demonstrates composition through `children`.

Data was kept in a separate `data/` module, and state lives only in the component that needs it.

## Lab 2: Fetching data, loading states and sorting

**Goal:** replace mock data with a real API using `useEffect`, handle loading / error / empty, add sorting.

- Data is loaded once on mount inside a `useEffect`, with an `AbortController` cleanup:

  ```js
  useEffect(() => {
    const controller = new AbortController()
    fetchEarthquakes(controller.signal)
      .then(setEvents)
      .catch((err) => { if (err.name !== 'AbortError') setError(err.message) })
      .finally(() => { if (!controller.signal.aborted) setIsLoading(false) })
    return () => controller.abort()
  }, [])
  ```

- **`AsyncContent`** renders the loading spinner, the error message or the empty state, and shows its `children` only when data is ready.
- The GeoJSON response is normalized into a simple shape (`id`, `place`, `mag`, `depthKm`, `time`, `lat`, `lon`, `category`).
- **Sorting** is derived state: the original array is never mutated, a copy is sorted:

  ```js
  return [...events].sort((a, b) => { /* compare by key and direction */ })
  ```

- **Container / presentational split:** `DashboardContainer` and `EarthquakesTableContainer` own data and state, `DashboardContent` and `EarthquakesTable` only render.
- KPI cards are now calculated from the real data (`utils/stats.js`).

## Lab 3: Controlled forms and custom hooks

**Goal:** build a controlled filter form and extract reusable logic into custom hooks.

- A filter form with four controlled fields (search, minimum magnitude, period, limit) and a **Reset filters** button.
- **`useDebounce`**: a generic hook that delays a changing value, so a request is not sent on every keystroke:

  ```js
  export function useDebounce(value, delay = 400) { /* setTimeout + clearTimeout cleanup */ }
  ```

- **`useFetch`**: a generic hook that takes a URL and returns `{ data, loading, error }`. It cancels outdated requests, so a slow old response can never overwrite a newer one.
- **`useEarthquakes`** composes the hooks: build URL, `useFetch`, normalize, filter by place.
- Data flow: `form fields -> debounce -> useEarthquakes -> table + KPI`.

## Lab 4: Routing, drilldown and Context

**Goal:** build a multi-page app, implement drilldown, remove prop drilling with React Context.

- Routes are declared with React Router v7:

  ```jsx
  <Route element={<Layout />}>
    <Route index element={<HomePage />} />
    <Route path="event/:id" element={<EventPage />} />
    <Route path="*" element={<NotFoundPage />} />
  </Route>
  ```

- **Drilldown:** clicking a table row calls `navigate('/event/' + id)`. The details page reads the id from the URL with `useParams` and loads the event by `eventid` through `useEventDetails`.
- **Details page:** region, depth, coordinates, time, status, tsunami warning, felt reports, significance, and a back link.
- **Unknown ids** show an "Event not found" message instead of crashing; unknown URLs show a 404 page.
- **`ThemeContext`** (light / dark) and **`FiltersContext`** were added with provider components. Filters live above the router, so they survive navigation to a details page and back.

## Lab 5: Global state with Zustand and charts

**Goal:** move global state into a state manager and add an interactive chart.

- A single Zustand store holds theme, filters, favorites and the chart type. Updates are immutable:

  ```js
  toggleFavorite: (id) =>
    set((state) => ({
      favorites: state.favorites.includes(id)
        ? state.favorites.filter((favoriteId) => favoriteId !== id)
        : [...state.favorites, id],
    }))
  ```

- Components read state through selectors (`store/selectors.js`) and change it only through store actions.
- The Context providers and `react-hook-form` were removed, so filter state is not duplicated anywhere. Inputs remain controlled (`value` + `onChange`).
- **Favorites** are available in the table, on the details page and in the header counter.
- **Chart:** `DistributionChart` is a reusable Recharts component driven by props (`type`, `xKey`, `yKey`). A switch toggles between bars, line and area, and the chosen type is stored in the store. The chart is built from the already filtered events, so it reacts to every filter.
- Theme, favorites and chart type are persisted in `localStorage` with the `persist` middleware.

## Lab 6: Design system (MUI migration)

**Goal:** rebuild the UI on top of a design system.

- The presentation layer was migrated from Tailwind CSS to **Material UI**. Logic (`store/`, `hooks/`, `api/`, `utils/`, routing) was not touched, which shows the benefit of separating presentational components from data.
- The MUI theme follows the theme mode stored in Zustand:

  ```jsx
  const theme = useMemo(
    () => createTheme({ palette: { mode }, shape: { borderRadius: 12 } }),
    [mode]
  )
  ```

- Buttons, text fields, selects, cards, table, chips, spinner and alerts all come from MUI, which makes the look consistent across the app.
- Chart colors are taken from the MUI theme, so the chart follows light and dark mode.

---

# Requirements coverage

| Requirement | Where it is implemented |
|---|---|
| KPI: events per day | `calculateKpis` in `src/utils/stats.js`, rendered by `KpiCard` |
| KPI: maximum magnitude | `calculateKpis` in `src/utils/stats.js` |
| Events table | `EarthquakesTable` and `EarthquakesTableContainer` (sorting, favorites, row click) |
| Chart: distribution by magnitude | `getMagnitudeDistribution` in `src/utils/chartData.js`, `DistributionChart`, `ChartCard` |
| Drilldown: event -> depth, coordinates, region | route `/event/:id`, `EventPage`, `EventDetails` |

# Conventions

- **Branches:** one branch per lab (`lab-1` ... `lab-6`), each merged through a pull request.
- **Commits:** [Conventional Commits](https://www.conventionalcommits.org/), for example `feat: add reusable KpiCard component`.
- **Architecture:** data logic lives in hooks, store and utils; components are presentational unless they are explicit containers.

# Use of AI

AI assistance was used as a learning and productivity tool while working on this project.

AI helped with:

- **Project structure:** proposing the folder layout (`api`, `hooks`, `store`, `containers`, `components`, `pages`, `utils`).
- **Step-by-step guidance:** breaking each lab into small steps and suggesting where to make commits.
- **Git workflow:** commit messages in the Conventional Commits style.
- **Debugging:** helping to diagnose errors or a Vite setup question.
- **Documentation:** helping in writing this README.

# Author

Dmytryshchak Dmytro | ZIPZ-24-1 | zipz241_ddi@student.ztu.edu.ua