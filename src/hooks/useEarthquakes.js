import { useMemo } from 'react'
import { useFetch } from './useFetch'
import { buildEarthquakesUrl, normalizeEarthquakes } from '../api/earthquakeApi'
import { filterByPlace } from '../utils/filterEvents'

export function useEarthquakes({ search, minMagnitude, days, limit }) {
    const url = useMemo(
        () => buildEarthquakesUrl({ minMagnitude, days, limit }),
        [minMagnitude, days, limit]
    )

    const { data, loading, error } = useFetch(url)

    const allEvents = useMemo(() => (data ? normalizeEarthquakes(data) : []), [data])
    const events = useMemo(() => filterByPlace(allEvents, search), [allEvents, search])

    return { events, isLoading: loading, error }
}