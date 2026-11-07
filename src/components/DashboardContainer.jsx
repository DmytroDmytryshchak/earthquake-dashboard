import { useForm, useWatch } from 'react-hook-form'
import AsyncContent from '../components/AsyncContent'
import Card from '../components/Card'
import DashboardContent from '../components/DashboardContent'
import FiltersForm from '../components/FiltersForm'
import { useDebounce } from '../hooks/useDebounce'
import { useEarthquakes } from '../hooks/useEarthquakes'
import { DEFAULT_FILTERS } from '../utils/filters'

function DashboardContainer() {
    const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS })

    const filters = useWatch({ control })
    const debouncedFilters = useDebounce(filters, 400)

    const { events, isLoading, error } = useEarthquakes(debouncedFilters)

    const handleReset = () => reset(DEFAULT_FILTERS)

    return (
        <main className="mx-auto max-w-5xl space-y-6">
            <Card title="Filters">
                <FiltersForm control={control} onReset={handleReset} />
            </Card>

            <AsyncContent isLoading={isLoading} error={error} isEmpty={events.length === 0}>
                <DashboardContent events={events} />
            </AsyncContent>
        </main>
    )
}

export default DashboardContainer