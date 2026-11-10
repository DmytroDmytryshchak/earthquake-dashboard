import { useAppStore } from '../store/useAppStore'
import { selectTheme, selectToggleTheme } from '../store/selectors'

function ThemeToggle() {
    const theme = useAppStore(selectTheme)
    const toggleTheme = useAppStore(selectToggleTheme)

    return (
        <button onClick={toggleTheme}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
        >
            {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
        </button>
    )
}

export default ThemeToggle