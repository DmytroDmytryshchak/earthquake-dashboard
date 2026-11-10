import { Link, Outlet } from 'react-router'
import ThemeToggle from './ThemeToggle'
import { useAppStore } from '../store/useAppStore'
import { selectFavoritesCount } from '../store/selectors'

function Layout() {
    const favoritesCount = useAppStore(selectFavoritesCount)

    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <header className="mx-auto mb-6 flex max-w-5xl items-start justify-between gap-4">
                <div>
                    <h1 className="text-2xl font-bold text-slate-900">
                        <Link to="/">Earthquake Dashboard</Link>
                    </h1>
                    <p className="text-sm text-slate-500">Live data · USGS earthquake catalog</p>
                </div>
                <div className="flex items-center gap-3">
                    <span className="text-sm text-slate-600">★ Favorites: {favoritesCount}</span>
                    <ThemeToggle />
                </div>
            </header>

            <main className="mx-auto max-w-5xl space-y-6">
                <Outlet />
            </main>
        </div>
    )
}

export default Layout