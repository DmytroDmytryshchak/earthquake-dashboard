import { ToggleButton, ToggleButtonGroup } from '@mui/material'

function ChartTypeSwitch({ value, onChange, options }) {
    const handleChange = (_, nextValue) => {
        if (nextValue) onChange(nextValue)
    }

    return (
        <ToggleButtonGroup exclusive size="small" value={value} onChange={handleChange}>
            {options.map((option) => (
                <ToggleButton key={option.value} value={option.value}>
                    {option.label}
                </ToggleButton>
            ))}
        </ToggleButtonGroup>
    )
}

export default ChartTypeSwitch