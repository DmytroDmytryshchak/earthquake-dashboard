import { useMemo } from 'react'
import { useFetch } from './useFetch'
import { buildEventUrl, normalizeEventDetails } from '../api/earthquakeApi'

export function useEventDetails(id) {
    const { data, loading, error } = useFetch(buildEventUrl(id))

    const event = useMemo(() => (data ? normalizeEventDetails(data) : null), [data])

    return { event, isLoading: loading, error }
}