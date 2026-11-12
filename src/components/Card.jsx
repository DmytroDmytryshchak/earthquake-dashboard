import { Card as MuiCard, CardContent, Typography } from '@mui/material'

function Card({ title, children }) {
    return (
        <MuiCard variant="outlined">
            <CardContent>
                <Typography variant="overline" component="h2" color="text.secondary" sx={{ display: 'block', mb: 2 }}>
                    {title}
                </Typography>
                {children}
            </CardContent>
        </MuiCard>
    )
}

export default Card