export function filterByPlace(events, search) {
    const query = search.trim().toLowerCase()
    if (!query) return events

    return events.filter((event) => event.place.toLowerCase().includes(query))
}