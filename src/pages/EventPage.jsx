import { Link as RouterLink, useParams } from 'react-router'
import { Box, Button } from '@mui/material'
import ArrowBackIcon from '@mui/icons-material/ArrowBack'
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
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Button component={RouterLink} to="/" startIcon={<ArrowBackIcon />}>
                    Back to dashboard
                </Button>
                {event && (
                    <FavoriteButton isFavorite={isFavorite} onToggle={() => toggleFavorite(id)} withLabel/>
                )}
            </Box>

            <AsyncContent isLoading={isLoading} error={null} isEmpty={false}>
                {event ? <EventDetails event={event} /> : <EventNotFound id={id} reason={error} />}
            </AsyncContent>
        </>
    )
}

export default EventPage