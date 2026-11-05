import Card from './components/Card'
import KpiCard from './components/KpiCard'
import Counter from './components/Counter'
import UnitToggle from './components/UnitToggle'
import FilteredList from './components/FilteredList'
import { kpiData, earthquakes, CATEGORIES } from './data/mockEarthquake'

function App() {
  const strongestEvent = earthquakes.reduce((max, event) =>
      event.mag > max.mag ? event : max
  )

  return (
      <div className="min-h-screen bg-slate-50 p-6">
        <header className="mx-auto mb-6 max-w-5xl">
          <h1 className="text-2xl font-bold text-slate-900">Earthquake Dashboard</h1>
          <p className="text-sm text-slate-500">Mock data · USGS-like structure</p>
        </header>

        <main className="mx-auto max-w-5xl space-y-6">
          <div className="grid gap-4 sm:grid-cols-3">
            {kpiData.map((kpi) => (
                <KpiCard
                    key={kpi.id}
                    title={kpi.title}
                    value={kpi.value}
                    change={kpi.change}
                    trend={kpi.trend}
                />
            ))}
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <Card title="Alert threshold">
              <Counter label="Notify me for magnitude ≥" initialValue={5} min={0} max={10} />
            </Card>

            <Card title="Depth units">
              <UnitToggle depthKm={strongestEvent.depthKm} />
            </Card>
          </div>

          <Card title="Recent events">
            <FilteredList events={earthquakes} categories={CATEGORIES} />
          </Card>
        </main>
      </div>
  )
}

export default App