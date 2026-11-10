import SortableTh from './SortableTh'
import FavoriteButton from './FavoriteButton'
import { formatTime } from '../utils/formatTime'

function EarthquakesTable({ events, sort, onSort, onRowClick, favorites, onToggleFavorite }) {
    return (
        <div className="max-h-96 overflow-auto">
            <table className="w-full text-left text-sm">
                <thead className="sticky top-0 bg-white">
                <tr className="border-b border-slate-200 text-slate-500">
                    <th className="w-10 py-2" aria-label="Favorite" />
                    <SortableTh label="Time" sortKey="time" sort={sort} onSort={onSort} />
                    <SortableTh label="Place" sortKey="place" sort={sort} onSort={onSort} />
                    <SortableTh label="Magnitude" sortKey="mag" sort={sort} onSort={onSort} />
                    <SortableTh label="Depth (km)" sortKey="depthKm" sort={sort} onSort={onSort} />
                    <th className="py-2 font-medium">Category</th>
                </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                {events.map((event) => (
                    <tr
                        key={event.id}
                        tabIndex={0}
                        onClick={() => onRowClick(event.id)}
                        onKeyDown={(e) =>
                            e.target === e.currentTarget && e.key === 'Enter' && onRowClick(event.id)
                        }
                        className="cursor-pointer hover:bg-slate-50"
                    >
                        <td className="py-2 pr-2" onClick={(e) => e.stopPropagation()}>
                            <FavoriteButton
                                isFavorite={favorites.includes(event.id)}
                                onToggle={() => onToggleFavorite(event.id)}
                            />
                        </td>
                        <td className="whitespace-nowrap py-2 pr-4 text-slate-600">
                            {formatTime(event.time)}
                        </td>
                        <td className="py-2 pr-4 text-slate-900">{event.place}</td>
                        <td className="py-2 pr-4 font-bold">{event.mag.toFixed(1)}</td>
                        <td className="py-2 pr-4">{event.depthKm.toFixed(1)}</td>
                        <td className="py-2 text-slate-600">{event.category}</td>
                    </tr>
                ))}
                </tbody>
            </table>
        </div>
    )
}

export default EarthquakesTable