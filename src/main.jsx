import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router'
import '@fontsource/roboto/400.css'
import '@fontsource/roboto/500.css'
import '@fontsource/roboto/700.css'
import App from './App.jsx'
import { AppThemeProvider } from './theme/AppThemeProvider'

createRoot(document.getElementById('root')).render(
    <StrictMode>
        <BrowserRouter>
            <AppThemeProvider>
                <App />
            </AppThemeProvider>
        </BrowserRouter>
    </StrictMode>,
)