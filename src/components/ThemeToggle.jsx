import { IconButton, Tooltip } from '@mui/material'
import DarkModeIcon from '@mui/icons-material/DarkMode'
import LightModeIcon from '@mui/icons-material/LightMode'
import { useAppStore } from '../store/useAppStore'
import { selectTheme, selectToggleTheme } from '../store/selectors'

function ThemeToggle() {
    const theme = useAppStore(selectTheme)
    const toggleTheme = useAppStore(selectToggleTheme)
    const isDark = theme === 'dark'

    return (
        <Tooltip title={isDark ? 'Switch to light theme' : 'Switch to dark theme'}>
            <IconButton onClick={toggleTheme} aria-label="Toggle theme">
                {isDark ? <LightModeIcon /> : <DarkModeIcon />}
            </IconButton>
        </Tooltip>
    )
}

export default ThemeToggle