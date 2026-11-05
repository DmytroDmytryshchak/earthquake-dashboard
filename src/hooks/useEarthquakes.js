import { useEffect, useState } from 'react'
import { fetchEarthquakes } from '../api/earthquakeApi'

export function useEarthquakes() {
    const [events, setEvents] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        const controller = new AbortController()

        fetchEarthquakes(controller.signal)
            .then(setEvents)
            .catch((err) => {
                if (err.name !== 'AbortError') setError(err.message)
            })
            .finally(() => {
                if (!controller.signal.aborted) setIsLoading(false)
            })

        return () => controller.abort()
    }, [])

    return { events, isLoading, error }
}