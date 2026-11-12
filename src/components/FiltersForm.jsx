import { Box, Button, TextField } from '@mui/material'
import ControlledSelect from './ControlledSelect'
import { useAppStore } from '../store/useAppStore'
import { selectFilters, selectSetFilter, selectResetFilters } from '../store/selectors'
import { PERIOD_OPTIONS, LIMIT_OPTIONS } from '../utils/filters'

function FiltersForm() {
    const filters = useAppStore(selectFilters)
    const setFilter = useAppStore(selectSetFilter)
    const resetFilters = useAppStore(selectResetFilters)

    const handleChange = (name) => (event) => setFilter(name, event.target.value)

    return (
        <Box component="form" onSubmit={(event) => event.preventDefault()} sx={{
                display: 'grid',
                gap: 2,
                alignItems: 'center',
                gridTemplateColumns: {
                    xs: '1fr',
                    sm: 'repeat(2, 1fr)',
                    lg: 'repeat(5, 1fr)',
                },
            }}
        >
            <TextField label="Search place" type="search" size="small" value={filters.search} onChange={handleChange('search')}
                       placeholder="e.g. Japan"/>

            <TextField label="Min magnitude" type="number" size="small" value={filters.minMagnitude} onChange={handleChange('minMagnitude')}
                       slotProps={{ htmlInput: { min: 0, max: 10, step: 0.1 } }}/>

            <ControlledSelect label="Period" value={filters.days} onChange={handleChange('days')} options={PERIOD_OPTIONS}/>

            <ControlledSelect label="Limit" value={filters.limit} onChange={handleChange('limit')} options={LIMIT_OPTIONS}/>

            <Button variant="contained" onClick={resetFilters}>
                Reset filters
            </Button>
        </Box>
    )
}

export default FiltersForm