import { Card, CardContent, Typography } from '@mui/material'

function KpiCard({ title, value, change, trend }) {
    const isUp = trend === 'up'
    const arrow = isUp ? '▲' : '▼'

    return (
        <Card variant="outlined">
            <CardContent>
                <Typography variant="body2" color="text.secondary">
                    {title}
                </Typography>
                <Typography variant="h4" component="p" fontWeight="bold" sx={{ mt: 1 }}>
                    {value}
                </Typography>
                {change && (
                    <Typography variant="body2" fontWeight="medium" color={isUp ? 'error.main' : 'success.main'} sx={{ mt: 0.5 }}>
                        {arrow} {change}
                    </Typography>
                )}
            </CardContent>
        </Card>
    )
}

export default KpiCard