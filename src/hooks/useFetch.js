import { useEffect, useState } from 'react'

export function useFetch(url) {
    const [result, setResult] = useState({ url: null, data: null, error: null })

    useEffect(() => {
        if (!url) return

        const controller = new AbortController()

        fetch(url, { signal: controller.signal })
            .then((response) => {
                if (!response.ok) {
                    throw new Error(`Request failed with status ${response.status}`)
                }
                return response.status === 204 ? null : response.json()
            })
            .then((data) => setResult({ url, data, error: null }))
            .catch((err) => {
                if (err.name !== 'AbortError') {
                    setResult({ url, data: null, error: err.message })
                }
            })

        return () => controller.abort()
    }, [url])

    const loading = Boolean(url) && result.url !== url

    return {
        data: loading ? null : result.data,
        loading,
        error: loading ? null : result.error,
    }
}