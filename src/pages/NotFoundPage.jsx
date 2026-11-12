import { Link as RouterLink } from 'react-router'
import { Button, Typography } from '@mui/material'
import Card from '../components/Card'

function NotFoundPage() {
    return (
        <Card title="404">
            <Typography sx={{ mb: 2 }}>This page does not exist.</Typography>
            <Button component={RouterLink} to="/" variant="contained">
                Back to dashboard
            </Button>
        </Card>
    )
}

export default NotFoundPage