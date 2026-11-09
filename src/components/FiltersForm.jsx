import { Controller } from 'react-hook-form'
import ControlledSelect from './ControlledSelect'
import { useFilters } from '../hooks/useFilters'
import { PERIOD_OPTIONS, LIMIT_OPTIONS } from '../utils/filters'

const inputClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900'

function FiltersForm() {
    const { control, resetFilters } = useFilters()

    return (
        <form onSubmit={(event) => event.preventDefault()}
            className="grid items-end gap-4 sm:grid-cols-2 lg:grid-cols-5"
        >
            <Controller name="search" control={control} render={({ field }) => (
                    <label className="flex flex-col gap-1 text-sm text-slate-600">
                        <span>Search place</span>
                        <input{...field} type="search" placeholder="e.g. Japan" className={inputClass}/>
                    </label>
                )}
            />

            <Controller name="minMagnitude" control={control} render={({ field }) => (
                    <label className="flex flex-col gap-1 text-sm text-slate-600">
                        <span>Min magnitude</span>
                        <input{...field} type="number" min="0" max="10" step="0.1" className={inputClass}/>
                    </label>
                )}
            />

            <ControlledSelect control={control} name="days" label="Period" options={PERIOD_OPTIONS} />
            <ControlledSelect control={control} name="limit" label="Limit" options={LIMIT_OPTIONS} />

            <button type="button" onClick={resetFilters} className="rounded-lg bg-slate-900 px-4 py-2 text-sm font-medium text-white hover:bg-slate-700">
                Reset filters
            </button>
        </form>
    )
}

export default FiltersForm