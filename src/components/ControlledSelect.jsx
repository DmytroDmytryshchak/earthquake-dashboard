import { MenuItem, TextField } from '@mui/material'

function ControlledSelect({ label, value, onChange, options }) {
    return (
        <TextField select label={label} value={value} onChange={onChange} size="small">
            {options.map((option) => (
                <MenuItem key={option.value} value={option.value}>
                    {option.label}
                </MenuItem>
            ))}
        </TextField>
    )
}

export default ControlledSelect