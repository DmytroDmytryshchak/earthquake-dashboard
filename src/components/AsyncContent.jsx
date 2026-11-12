import { Alert, CircularProgress, Stack, Typography } from '@mui/material'

function AsyncContent({ isLoading, error, isEmpty, children }) {
    if (isLoading) {
        return (
            <Stack direction="row" spacing={2} alignItems="center" sx={{ py: 5 }}>
                <CircularProgress size={22} />
                <Typography color="text.secondary">Loading earthquakes...</Typography>
            </Stack>
        )
    }

    if (error) {
        return <Alert severity="error">Failed to load data: {error}</Alert>
    }

    if (isEmpty) {
        return (
            <Typography color="text.secondary" sx={{ py: 5 }}>
                No earthquakes found.
            </Typography>
        )
    }

    return children
}

export default AsyncContent