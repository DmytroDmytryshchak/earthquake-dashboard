import { getCategory } from '../utils/magnitude'

const BASE_URL = 'https://earthquake.usgs.gov/fdsnws/event/1/query'
const DAY_MS = 24 * 60 * 60 * 1000

export function buildEarthquakesUrl({ minMagnitude, days, limit }) {
    const startTime = new Date(Date.now() - Number(days) * DAY_MS)
        .toISOString()
        .slice(0, 19)

    const params = new URLSearchParams({
        format: 'geojson',
        orderby: 'time',
        starttime: startTime,
        limit,
    })

    if (minMagnitude !== '') {
        params.set('minmagnitude', minMagnitude)
    }

    return `${BASE_URL}?${params}`
}

function normalizeFeature(feature) {
    const [lon, lat, depthKm] = feature.geometry.coordinates
    const { mag, place, time } = feature.properties

    return {
        id: feature.id,
        place: place ?? 'Unknown region',
        mag,
        depthKm,
        time,
        lat,
        lon,
        category: getCategory(mag),
    }
}

export function normalizeEarthquakes(geojson) {
    return geojson.features
        .filter((feature) => feature.properties.mag !== null)
        .map(normalizeFeature)
}