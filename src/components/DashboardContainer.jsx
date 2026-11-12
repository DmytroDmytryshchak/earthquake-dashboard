import { Stack } from '@mui/material'
import AsyncContent from '../components/AsyncContent'
import Card from '../components/Card'
import DashboardContent from '../components/DashboardContent'
import FiltersForm from '../components/FiltersForm'
import { useDebouncedFilters } from '../hooks/useDebouncedFilters'
import { useEarthquakes } from '../hooks/useEarthquakes'

function DashboardContainer() {
    const debouncedFilters = useDebouncedFilters()
    const { events, isLoading, error } = useEarthquakes(debouncedFilters)

    return (
        <Stack spacing={3}>
            <Card title="Filters">
                <FiltersForm />
            </Card>

            <AsyncContent isLoading={isLoading} error={error} isEmpty={events.length === 0}>
                <DashboardContent events={events} />
            </AsyncContent>
        </Stack>
    )
}

export default DashboardContainer