export function getMagnitudeDistribution(events) {
    const counts = new Map()

    events.forEach((event) => {
        const bin = Math.floor(event.mag)
        counts.set(bin, (counts.get(bin) ?? 0) + 1)
    })

    const bins = [...counts.keys()]
    const min = Math.min(...bins)
    const max = Math.max(...bins)

    return Array.from({ length: max - min + 1 }, (_, index) => {
        const start = min + index
        return { range: `${start}–${start + 1}`, count: counts.get(start) ?? 0 }
    })
}