import { useMemo } from 'react'
import { ThemeProvider, createTheme } from '@mui/material/styles'
import CssBaseline from '@mui/material/CssBaseline'
import { useAppStore } from '../store/useAppStore'
import { selectTheme } from '../store/selectors'

export function AppThemeProvider({ children }) {
    const mode = useAppStore(selectTheme)

    const theme = useMemo(
        () =>
            createTheme({
                palette: { mode },
                shape: { borderRadius: 12 },
            }),
        [mode]
    )

    return (
        <ThemeProvider theme={theme}>
            <CssBaseline />
            {children}
        </ThemeProvider>
    )
}