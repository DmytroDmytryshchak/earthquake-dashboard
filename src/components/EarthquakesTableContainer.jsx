import { useState } from 'react'
import { useNavigate } from 'react-router'
import EarthquakesTable from './EarthquakesTable'
import { sortEvents } from '../utils/sortEvents'

function EarthquakesTableContainer({ events }) {
    const [sort, setSort] = useState({ key: 'time', direction: 'desc' })
    const navigate = useNavigate()

    const sortedEvents = sortEvents(events, sort.key, sort.direction)

    const handleSort = (key) => {
        setSort((prev) =>
            prev.key === key
                ? { key, direction: prev.direction === 'asc' ? 'desc' : 'asc' }
                : { key, direction: 'desc' }
        )
    }

    const handleRowClick = (id) => navigate(`/event/${id}`)

    return (
        <EarthquakesTable
            events={sortedEvents}
            sort={sort}
            onSort={handleSort}
            onRowClick={handleRowClick}
        />
    )
}

export default EarthquakesTableContainer