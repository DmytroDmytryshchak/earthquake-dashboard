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

export function buildEventUrl(id) {
    const params = new URLSearchParams({ format: 'geojson', eventid: id })
    return `${BASE_URL}?${params}`
}

export function normalizeEventDetails(feature) {
    const [lon, lat, depthKm] = feature.geometry.coordinates
    const props = feature.properties

    return {
        id: feature.id,
        place: props.place ?? 'Unknown region',
        mag: props.mag,
        magType: props.magType,
        category: props.mag === null ? 'Unknown' : getCategory(props.mag),
        depthKm,
        lat,
        lon,
        time: props.time,
        updated: props.updated,
        status: props.status,
        tsunami: props.tsunami === 1,
        felt: props.felt,
        significance: props.sig,
        url: props.url,
    }
}