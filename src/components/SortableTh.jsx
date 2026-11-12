import { TableCell, TableSortLabel } from '@mui/material'

function SortableTh({ label, sortKey, sort, onSort }) {
    const isActive = sort.key === sortKey

    return (
        <TableCell sortDirection={isActive ? sort.direction : false}>
            <TableSortLabel active={isActive} direction={isActive ? sort.direction : 'desc'} onClick={() => onSort(sortKey)}>
                {label}
            </TableSortLabel>
        </TableCell>
    )
}

export default SortableTh