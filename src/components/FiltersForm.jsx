import ControlledSelect from './ControlledSelect'
import { useAppStore } from '../store/useAppStore'
import { selectFilters, selectSetFilter, selectResetFilters } from '../store/selectors'
import { PERIOD_OPTIONS, LIMIT_OPTIONS } from '../utils/filters'

const inputClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900'

function FiltersForm() {
    const filters = useAppStore(selectFilters)
    const setFilter = useAppStore(selectSetFilter)
    const resetFilters = useAppStore(selectResetFilters)

    const handleChange = (name) => (event) => setFilter(name, event.target.value)

    return (
        <form onSubmit={(event) => event.preventDefault()}
            className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
            <label className="flex flex-col gap-1 text-sm text-slate-600">
                <span>Search place</span>
                <input type="search" value={filters.search} onChange={handleChange('search')} placeholder="e.g. Japan" className={inputClass}/>
            </label>

            <label className="flex flex-col gap-1 text-sm text-slate-600">
                <span>Min magnitude</span>
                <input type="number" min="0" max="10" step="0.1" value={filters.minMagnitude} onChange={handleChange('minMagnitude')} className={inputClass}/>
            </label>

            <ControlledSelect label="Period" value={filters.days} onChange={handleChange('days')} options={PERIOD_OPTIONS}/>
            <ControlledSelect label="Limit" value={filters.limit} onChange={handleChange('limit')} options={LIMIT_OPTIONS}/>

            <button type="button" onClick={resetFilters}
                className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700"
            >
                Reset filters
            </button>
        </form>
    )
}

export default FiltersForm