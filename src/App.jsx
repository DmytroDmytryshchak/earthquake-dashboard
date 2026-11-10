import { Route, Routes } from 'react-router'
import Layout from './components/Layout'
import HomePage from './pages/HomePage'
import EventPage from './pages/EventPage'
import NotFoundPage from './pages/NotFoundPage'
import { useApplyTheme } from './hooks/useApplyTheme'

function App() {
    useApplyTheme()

    return (
        <Routes>
            <Route element={<Layout />}>
                <Route index element={<HomePage />} />
                <Route path="event/:id" element={<EventPage />} />
                <Route path="*" element={<NotFoundPage />} />
            </Route>
        </Routes>
    )
}

export default App