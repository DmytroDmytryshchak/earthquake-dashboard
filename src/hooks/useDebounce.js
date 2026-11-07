import { useEffect, useState } from 'react'

export function useDebounce(value, delay = 400) {
    const [debounced, setDebounced] = useState(value)
    const key = JSON.stringify(value)

    useEffect(() => {
        const timerId = setTimeout(() => {
            setDebounced((prev) => (JSON.stringify(prev) === key ? prev : JSON.parse(key)))
        }, delay)

        return () => clearTimeout(timerId)
    }, [key, delay])

    return debounced
}