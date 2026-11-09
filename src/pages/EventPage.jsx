import { Link, useParams } from 'react-router'
import AsyncContent from '../components/AsyncContent'
import EventDetails from '../components/EventDetails'
import EventNotFound from '../components/EventNotFound'
import { useEventDetails } from '../hooks/useEventDetails'

function EventPage() {
    const { id } = useParams()
    const { event, isLoading, error } = useEventDetails(id)

    return (
        <>
            <Link to="/" className="inline-block text-sm text-slate-600 hover:text-slate-900">
                ← Back to dashboard
            </Link>

            <AsyncContent isLoading={isLoading} error={null} isEmpty={false}>
                {event ? <EventDetails event={event} /> : <EventNotFound id={id} reason={error} />}
            </AsyncContent>
        </>
    )
}

export default EventPage