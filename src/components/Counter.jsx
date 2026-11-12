import { useState } from 'react'
import { Button, Stack, Typography } from '@mui/material'

function Counter({ label, initialValue = 0, step = 1, min = 0, max = 10 }) {
    const [value, setValue] = useState(initialValue)

    const increment = () => setValue((prev) => Math.min(max, prev + step))
    const decrement = () => setValue((prev) => Math.max(min, prev - step))
    const reset = () => setValue(initialValue)

    return (
        <div>
            <Typography variant="body2" color="text.secondary">
                {label}
            </Typography>
            <Stack direction="row" spacing={1.5} alignItems="center" sx={{ mt: 1.5 }}>
                <Button variant="outlined" onClick={decrement} disabled={value <= min} sx={{ minWidth: 40 }}>
                    −
                </Button>
                <Typography variant="h5" component="span" sx={{ minWidth: 48, textAlign: 'center' }}>
                    {value}
                </Typography>
                <Button variant="outlined" onClick={increment} disabled={value >= max} sx={{ minWidth: 40 }}>
                    +
                </Button>
                <Button onClick={reset}>Reset</Button>
            </Stack>
        </div>
    )
}

export default Counter