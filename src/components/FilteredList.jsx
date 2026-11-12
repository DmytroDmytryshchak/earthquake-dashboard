import { useState } from 'react'
import {
    Chip,
    List,
    ListItem,
    ListItemText,
    MenuItem,
    TextField,
    Typography,
} from '@mui/material'

function FilteredList({ events, categories }) {
    const [selectedCategory, setSelectedCategory] = useState('all')

    const visibleEvents =
        selectedCategory === 'all' ? events : events.filter((event) => event.category === selectedCategory)

    return (
        <div>
            <TextField select size="small" label="Category" value={selectedCategory}
                onChange={(e) => setSelectedCategory(e.target.value)}
                sx={{ minWidth: 200 }}
            >
                <MenuItem value="all">All categories</MenuItem>
                {categories.map((category) => (
                    <MenuItem key={category} value={category}>
                        {category}
                    </MenuItem>
                ))}
            </TextField>

            <List sx={{ mt: 1, maxHeight: 288, overflowY: 'auto' }}>
                {visibleEvents.map((event) => (
                    <ListItem key={event.id} divider
                        secondaryAction={<Chip label={`M ${event.mag.toFixed(1)}`} size="small" />}
                    >
                        <ListItemText primary={event.place} secondary={event.category} />
                    </ListItem>
                ))}
            </List>

            {visibleEvents.length === 0 && (
                <Typography color="text.secondary" sx={{ mt: 2 }}>
                    No events in this category.
                </Typography>
            )}
        </div>
    )
}

export default FilteredList