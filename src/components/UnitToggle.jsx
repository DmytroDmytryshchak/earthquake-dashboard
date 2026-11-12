import { useState } from 'react'
import { ToggleButton, ToggleButtonGroup, Typography } from '@mui/material'

const KM_TO_MILES = 0.621371

function UnitToggle({ depthKm }) {
    const [unit, setUnit] = useState('km')

    const handleChange = (_, nextUnit) => {
        if (nextUnit) setUnit(nextUnit)
    }

    return (
        <div>
            <Typography variant="body2" color="text.secondary">
                Depth of the strongest event
            </Typography>
            <ToggleButtonGroup exclusive size="small" value={unit} onChange={handleChange} sx={{ mt: 1.5 }}>
                <ToggleButton value="km">Kilometers</ToggleButton>
                <ToggleButton value="mi">Miles</ToggleButton>
            </ToggleButtonGroup>
            <Typography variant="h4" component="p" fontWeight="bold" sx={{ mt: 2 }}>
                {unit === 'km' ? `${depthKm.toFixed(1)} km` : `${(depthKm * KM_TO_MILES).toFixed(1)} mi`}
            </Typography>
        </div>
    )
}

export default UnitToggle