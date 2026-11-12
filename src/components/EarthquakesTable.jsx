import {
    Chip,
    Table,
    TableBody,
    TableCell,
    TableContainer,
    TableHead,
    TableRow,
} from '@mui/material'
import SortableTh from './SortableTh'
import FavoriteButton from './FavoriteButton'
import { formatTime } from '../utils/formatTime'

const CATEGORY_COLORS = {
    Minor: 'default',
    Light: 'info',
    Moderate: 'warning',
    Strong: 'error',
}

function EarthquakesTable({ events, sort, onSort, onRowClick, favorites, onToggleFavorite }) {
    return (
        <TableContainer sx={{ maxHeight: 384 }}>
            <Table stickyHeader size="small">
                <TableHead>
                    <TableRow>
                        <TableCell sx={{ width: 48 }} aria-label="Favorite" />
                        <SortableTh label="Time" sortKey="time" sort={sort} onSort={onSort} />
                        <SortableTh label="Place" sortKey="place" sort={sort} onSort={onSort} />
                        <SortableTh label="Magnitude" sortKey="mag" sort={sort} onSort={onSort} />
                        <SortableTh label="Depth (km)" sortKey="depthKm" sort={sort} onSort={onSort} />
                        <TableCell>Category</TableCell>
                    </TableRow>
                </TableHead>
                <TableBody>
                    {events.map((event) => (
                        <TableRow key={event.id} hover tabIndex={0} onClick={() => onRowClick(event.id)}
                            onKeyDown={(e) =>
                                e.target === e.currentTarget && e.key === 'Enter' && onRowClick(event.id)
                            }
                            sx={{ cursor: 'pointer' }}
                        >
                            <TableCell onClick={(e) => e.stopPropagation()}>
                                <FavoriteButton
                                    isFavorite={favorites.includes(event.id)}
                                    onToggle={() => onToggleFavorite(event.id)}
                                />
                            </TableCell>
                            <TableCell sx={{ whiteSpace: 'nowrap' }}>{formatTime(event.time)}</TableCell>
                            <TableCell>{event.place}</TableCell>
                            <TableCell sx={{ fontWeight: 'bold' }}>{event.mag.toFixed(1)}</TableCell>
                            <TableCell>{event.depthKm.toFixed(1)}</TableCell>
                            <TableCell>
                                <Chip label={event.category} size="small" color={CATEGORY_COLORS[event.category] ?? 'default'}
                                    variant="outlined"
                                />
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </TableContainer>
    )
}

export default EarthquakesTable