import AsyncContent from '../components/AsyncContent'
import DashboardContent from '../components/DashboardContent'
import { useEarthquakes } from '../hooks/useEarthquakes'

function DashboardContainer() {
    const { events, isLoading, error } = useEarthquakes()

    return (
        <main className="mx-auto max-w-5xl space-y-6">
            <AsyncContent isLoading={isLoading} error={error} isEmpty={events.length === 0}>
                <DashboardContent events={events} />
            </AsyncContent>
        </main>
    )
}

export default DashboardContainer