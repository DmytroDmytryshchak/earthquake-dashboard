import { useCallback, useMemo } from 'react'
import { useForm, useWatch } from 'react-hook-form'
import { FiltersContext } from './FiltersContext'
import { useDebounce } from '../hooks/useDebounce'
import { DEFAULT_FILTERS } from '../utils/filters'

export function FiltersProvider({ children }) {
    const { control, reset } = useForm({ defaultValues: DEFAULT_FILTERS })

    const filters = useWatch({ control })
    const debouncedFilters = useDebounce(filters, 400)

    const resetFilters = useCallback(() => reset(DEFAULT_FILTERS), [reset])

    const value = useMemo(
        () => ({ control, debouncedFilters, resetFilters }),
        [control, debouncedFilters, resetFilters]
    )

    return <FiltersContext.Provider value={value}>{children}</FiltersContext.Provider>
}