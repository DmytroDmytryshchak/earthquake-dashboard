const DAY_MS = 24 * 60 * 60 * 1000

export function calculateKpis(events) {
    if (events.length === 0) return []

    const dayAgo = Date.now() - DAY_MS
    const count24h = events.filter((event) => event.time >= dayAgo).length
    const maxMag = Math.max(...events.map((event) => event.mag))
    const avgDepth =
        events.reduce((sum, event) => sum + event.depthKm, 0) / events.length

    return [
        { id: 'count24h', title: 'Events (24h)', value: String(count24h) },
        { id: 'maxMag', title: 'Max magnitude', value: maxMag.toFixed(1) },
        { id: 'avgDepth', title: 'Avg depth (km)', value: avgDepth.toFixed(1) },
    ]
}

export function findStrongestEvent(events) {
    return events.reduce((max, event) => (event.mag > max.mag ? event : max))
}