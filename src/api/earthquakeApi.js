import { getCategory } from '../utils/magnitude'

const USGS_URL = 'https://earthquake.usgs.gov/earthquakes/feed/v1.0/summary/2.5_day.geojson'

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

export async function fetchEarthquakes(signal) {
    const response = await fetch(USGS_URL, { signal })

    if (!response.ok) {
        throw new Error(`USGS request failed with status ${response.status}`)
    }

    const data = await response.json()

    return data.features.filter((feature) => feature.properties.mag !== null).map(normalizeFeature)
}