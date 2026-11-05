export function sortEvents(events, key, direction) {
    const factor = direction === 'asc' ? 1 : -1

    return [...events].sort((a, b) => {
        const first = a[key]
        const second = b[key]

        if (typeof first === 'string') {
            return first.localeCompare(second) * factor
        }
        return (first - second) * factor
    })
}