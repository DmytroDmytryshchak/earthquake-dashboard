import { useState } from 'react'
import { useNavigate } from 'react-router'
import EarthquakesTable from './EarthquakesTable'
import { useAppStore } from '../store/useAppStore'
import { selectFavorites, selectToggleFavorite } from '../store/selectors'
import { sortEvents } from '../utils/sortEvents'

function EarthquakesTableContainer({ events }) {
    const [sort, setSort] = useState({ key: 'time', direction: 'desc' })
    const navigate = useNavigate()
    const favorites = useAppStore(selectFavorites)
    const toggleFavorite = useAppStore(selectToggleFavorite)

    const sortedEvents = sortEvents(events, sort.key, sort.direction)

    const handleSort = (key) => {
        setSort((prev) =>
            prev.key === key ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' } : { key, direction: 'desc' }
        )
    }

    const handleRowClick = (id) => navigate(`/event/${id}`)

    return (
        <EarthquakesTable
            events={sortedEvents}
            sort={sort}
            onSort={handleSort}
            onRowClick={handleRowClick}
            favorites={favorites}
            onToggleFavorite={toggleFavorite}
        />
    )
}

export default EarthquakesTableContainer