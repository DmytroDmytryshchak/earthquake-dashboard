import { useContext } from 'react'
import { FiltersContext } from '../context/FiltersContext'

export function useFilters() {
    const context = useContext(FiltersContext)

    if (context === null) {
        throw new Error('useFilters must be used inside FiltersProvider')
    }

    return context
}