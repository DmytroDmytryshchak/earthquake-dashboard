import { Link, useParams } from 'react-router'
import AsyncContent from '../components/AsyncContent'
import EventDetails from '../components/EventDetails'
import EventNotFound from '../components/EventNotFound'
import FavoriteButton from '../components/FavoriteButton'
import { useEventDetails } from '../hooks/useEventDetails'
import { useAppStore } from '../store/useAppStore'
import { selectToggleFavorite } from '../store/selectors'

function EventPage() {
    const { id } = useParams()
    const { event, isLoading, error } = useEventDetails(id)
    const isFavorite = useAppStore((state) => state.favorites.includes(id))
    const toggleFavorite = useAppStore(selectToggleFavorite)

    return (
        <>
            <div className="flex items-center justify-between">
                <Link to="/" className="text-sm text-slate-600 hover:text-slate-900">
                    ← Back to dashboard
                </Link>
                {event && (
                    <FavoriteButton isFavorite={isFavorite} onToggle={() => toggleFavorite(id)} withLabel/>
                )}
            </div>

            <AsyncContent isLoading={isLoading} error={null} isEmpty={false}>
                {event ? <EventDetails event={event} /> : <EventNotFound id={id} reason={error} />}
            </AsyncContent>
        </>
    )
}

export default EventPage