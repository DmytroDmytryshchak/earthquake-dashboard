import Card from './Card'
import { formatTime } from '../utils/formatTime'

const dash = (value) => value ?? '—'

function EventDetails({ event }) {
    const rows = [
        { label: 'Category', value: event.category },
        { label: 'Depth', value: `${event.depthKm.toFixed(1)} km` },
        { label: 'Latitude', value: event.lat.toFixed(4) },
        { label: 'Longitude', value: event.lon.toFixed(4) },
        { label: 'Time', value: formatTime(event.time) },
        { label: 'Last updated', value: formatTime(event.updated) },
        { label: 'Magnitude type', value: dash(event.magType) },
        { label: 'Status', value: dash(event.status) },
        { label: 'Tsunami warning', value: event.tsunami ? 'Yes' : 'No' },
        { label: 'Felt reports', value: dash(event.felt) },
        { label: 'Significance', value: dash(event.significance) },
    ]

    return (
        <Card title="Event details">
            <div className="flex flex-wrap items-baseline gap-4">
                <p className="text-5xl font-bold text-slate-900">
                    {event.mag === null ? '—' : event.mag.toFixed(1)}
                </p>
                <div>
                    <p className="text-xs uppercase text-slate-500">Region</p>
                    <p className="text-lg text-slate-900">{event.place}</p>
                </div>
            </div>

            <dl className="mt-6 grid gap-x-8 gap-y-4 sm:grid-cols-2">
                {rows.map((row) => (
                    <div key={row.label}>
                        <dt className="text-sm text-slate-500">{row.label}</dt>
                        <dd className="font-medium text-slate-900">{row.value}</dd>
                    </div>
                ))}
            </dl>

            <a href={event.url} target="_blank" rel="noreferrer" className="mt-6 inline-block text-sm text-blue-600 hover:underline">
                Open on USGS ↗
            </a>
        </Card>
    )
}

export default EventDetails