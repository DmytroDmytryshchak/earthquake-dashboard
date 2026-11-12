import { Box, Button, Typography } from '@mui/material'
import OpenInNewIcon from '@mui/icons-material/OpenInNew'
import Card from './Card'
import { formatTime } from '../utils/formatTime'

const dash = (value) => value ?? '—'

function EventDetails({ event }) {
    const rows = [
        { label: 'Category', value: event.category },
        { label: 'Depth', value: `${event.depthKm.toFixed(1)} km` },
        { label: 'Latitude', value: event.lat.toFixed(4) },
        { label: 'Longitude', value: event.lon.toFixed(4) },
        { label: 'Time', value: formatTime(event.time) },
        { label: 'Last updated', value: formatTime(event.updated) },
        { label: 'Magnitude type', value: dash(event.magType) },
        { label: 'Status', value: dash(event.status) },
        { label: 'Tsunami warning', value: event.tsunami ? 'Yes' : 'No' },
        { label: 'Felt reports', value: dash(event.felt) },
        { label: 'Significance', value: dash(event.significance) },
    ]

    return (
        <Card title="Event details">
            <Box sx={{ display: 'flex', flexWrap: 'wrap', alignItems: 'baseline', gap: 3 }}>
                <Typography variant="h2" component="p" fontWeight="bold">
                    {event.mag === null ? '—' : event.mag.toFixed(1)}
                </Typography>
                <div>
                    <Typography variant="caption" color="text.secondary" sx={{ textTransform: 'uppercase' }}>
                        Region
                    </Typography>
                    <Typography variant="h6" component="p">
                        {event.place}
                    </Typography>
                </div>
            </Box>

            <Box component="dl"
                sx={{
                    m: 0,
                    mt: 4,
                    display: 'grid',
                    columnGap: 4,
                    rowGap: 2,
                    gridTemplateColumns: { xs: '1fr', sm: 'repeat(2, 1fr)' },
                }}
            >
                {rows.map((row) => (
                    <div key={row.label}>
                        <Typography component="dt" variant="body2" color="text.secondary">
                            {row.label}
                        </Typography>
                        <Typography component="dd" fontWeight="medium" sx={{ m: 0 }}>
                            {row.value}
                        </Typography>
                    </div>
                ))}
            </Box>

            <Button href={event.url} target="_blank" rel="noreferrer" endIcon={<OpenInNewIcon />} sx={{ mt: 3 }}>
                Open on USGS
            </Button>
        </Card>
    )
}

export default EventDetails