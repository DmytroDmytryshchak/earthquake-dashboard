import { useAppStore } from '../store/useAppStore'
import { selectFilters } from '../store/selectors'
import { useDebounce } from './useDebounce'

export function useDebouncedFilters(delay = 400) {
    const filters = useAppStore(selectFilters)
    return useDebounce(filters, delay)
}