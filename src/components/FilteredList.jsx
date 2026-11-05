import { useState } from 'react'

function FilteredList({ events, categories }) {
    const [selectedCategory, setSelectedCategory] = useState('all')

    const visibleEvents =
        selectedCategory === 'all' ? events
            : events.filter((event) => event.category === selectedCategory)

    return (
        <div>
            <select
                value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                className="rounded-lg border border-slate-300 px-3 py-1.5 text-sm"
            >
                <option value="all">All categories</option>
                {categories.map((category) => (
                    <option key={category} value={category}>
                        {category}
                    </option>
                ))}
            </select>

            <ul className="mt-4 max-h-72 divide-y divide-slate-100 overflow-y-auto">
                {visibleEvents.map((event) => (
                    <li key={event.id} className="flex items-center justify-between py-2.5">
                        <div>
                            <p className="text-sm font-medium text-slate-900">{event.place}</p>
                            <p className="text-xs text-slate-500">{event.category}</p>
                        </div>
                        <span className="rounded-md bg-slate-100 px-2 py-1 text-sm font-bold">
              M {event.mag.toFixed(1)}
            </span>
                    </li>
                ))}
            </ul>

            {visibleEvents.length === 0 && (
                <p className="mt-4 text-sm text-slate-500">No events in this category.</p>
            )}
        </div>
    )
}

export default FilteredList