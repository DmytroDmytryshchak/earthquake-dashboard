import { Link as RouterLink } from 'react-router'
import { Alert, Button, Typography } from '@mui/material'
import Card from './Card'

function EventNotFound({ id, reason }) {
    return (
        <Card title="Event not found">
            <Typography sx={{ mb: 2 }}>
                We could not find an earthquake with id <strong>{id}</strong>.
            </Typography>
            {reason && (
                <Alert severity="warning" sx={{ mb: 2 }}>
                    {reason}
                </Alert>
            )}
            <Button component={RouterLink} to="/" variant="contained">
                Back to dashboard
            </Button>
        </Card>
    )
}

export default EventNotFound