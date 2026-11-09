import { useTheme } from '../hooks/useTheme'

function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()

    return (
        <button
            onClick={toggleTheme}
            className="rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-sm text-slate-700 hover:bg-slate-100"
        >
            {theme === 'dark' ? '☀ Light' : '🌙 Dark'}
        </button>
    )
}

export default ThemeToggle