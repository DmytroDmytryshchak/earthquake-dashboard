function SortableTh({ label, sortKey, sort, onSort }) {
    const isActive = sort.key === sortKey
    const arrow = isActive ? (sort.direction === 'asc' ? '▲' : '▼') : ''

    return (
        <th className="py-2 pr-4 font-medium">
            <button
                onClick={() => onSort(sortKey)}
                className="inline-flex items-center gap-1 hover:text-slate-900"
            >
                {label}
                <span className="w-3 text-xs">{arrow}</span>
            </button>
        </th>
    )
}

export default SortableTh