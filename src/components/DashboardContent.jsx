import { Box, Stack } from '@mui/material'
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
        <Stack spacing={3}>
            <Box
                sx={{
                    display: 'grid',
                    gap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(3, 1fr)' },
                }}
            >
                {kpis.map((kpi) => (
                    <KpiCard key={kpi.id} title={kpi.title} value={kpi.value} change={kpi.change} trend={kpi.trend}/>
                ))}
            </Box>

            <Card title="Magnitude distribution">
                <ChartCard events={events} />
            </Card>

            <Box
                sx={{
                    display: 'grid',
                    gap: 3,
                    gridTemplateColumns: { xs: '1fr', md: 'repeat(2, 1fr)' },
                }}
            >
                <Card title="Alert threshold">
                    <Counter label="Notify me for magnitude ≥" initialValue={5} min={0} max={10} />
                </Card>

                <Card title="Depth units">
                    <UnitToggle depthKm={strongestEvent.depthKm} />
                </Card>
            </Box>

            <Card title="Quick filter">
                <FilteredList events={events} categories={CATEGORIES} />
            </Card>

            <Card title="All events">
                <EarthquakesTableContainer events={events} />
            </Card>
        </Stack>
    )
}

export default DashboardContent