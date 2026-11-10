import { Link } from 'react-router'
import Card from './Card'

function EventNotFound({ id, reason }) {
    return (
        <Card title="Event not found">
            <p className="text-slate-700">
                We could not find an earthquake with id <code className="font-bold">{id}</code>.
            </p>
            {reason && <p className="mt-2 text-sm text-slate-500">{reason}</p>}
            <Link to="/" className="mt-4 inline-block text-sm text-blue-600 hover:underline">
                ← Back to dashboard
            </Link>
        </Card>
    )
}

export default EventNotFound