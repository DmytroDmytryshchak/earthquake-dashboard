import { Button, IconButton } from '@mui/material'
import StarIcon from '@mui/icons-material/Star'
import StarBorderIcon from '@mui/icons-material/StarBorder'

function FavoriteButton({ isFavorite, onToggle, withLabel = false }) {
    const icon = isFavorite ? <StarIcon /> : <StarBorderIcon />
    const label = isFavorite ? 'Remove from favorites' : 'Add to favorites'

    if (withLabel) {
        return (
            <Button onClick={onToggle} aria-pressed={isFavorite} color="warning" variant={isFavorite ? 'contained' : 'outlined'}
                startIcon={icon}
            >
                {isFavorite ? 'In favorites' : 'Add to favorites'}
            </Button>
        )
    }

    return (
        <IconButton onClick={onToggle} aria-pressed={isFavorite} aria-label={label} color={isFavorite ? 'warning' : 'default'}
            size="small"
        >
            {icon}
        </IconButton>
    )
}

export default FavoriteButton