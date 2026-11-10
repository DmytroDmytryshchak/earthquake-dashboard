import Card from './Card'
import KpiCard from './KpiCard'
import Counter from './Counter'
import UnitToggle from './UnitToggle'
import FilteredList from './FilteredList'
import ChartCard from './ChartCard'
import EarthquakesTableContainer from './EarthquakesTableContainer'
import { calculateKpis, findStrongestEvent } from '../utils/stats'
import { CATEGORIES } from '../utils/magnitude'

function DashboardContent({ events }) {
    const kpis = calculateKpis(events)
    const strongestEvent = findStrongestEvent(events)

    return (
        <>
            <div className="grid gap-4 sm:grid-cols-3">
                {kpis.map((kpi) => (
                    <KpiCard key={kpi.id} title={kpi.title} value={kpi.value} change={kpi.change} trend={kpi.trend}/>
                ))}
            </div>

            <Card title="Magnitude distribution">
                <ChartCard events={events} />
            </Card>

            <div className="grid gap-6 md:grid-cols-2">
                <Card title="Alert threshold">
                    <Counter label="Notify me for magnitude ≥" initialValue={5} min={0} max={10} />
                </Card>

                <Card title="Depth units">
                    <UnitToggle depthKm={strongestEvent.depthKm} />
                </Card>
            </div>

            <Card title="Quick filter">
                <FilteredList events={events} categories={CATEGORIES} />
            </Card>

            <Card title="All events">
                <EarthquakesTableContainer events={events} />
            </Card>
        </>
    )
}

export default DashboardContent