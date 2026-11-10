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
        <div className="space-y-6">
            <Card title="Filters">
                <FiltersForm />
            </Card>

            <AsyncContent isLoading={isLoading} error={error} isEmpty={events.length === 0}>
                <DashboardContent events={events} />
            </AsyncContent>
        </div>
    )
}

export default DashboardContainer