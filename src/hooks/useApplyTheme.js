import { useEffect } from 'react'
import { useAppStore } from '../store/useAppStore'
import { selectTheme } from '../store/selectors'

export function useApplyTheme() {
    const theme = useAppStore(selectTheme)

    useEffect(() => {
        document.documentElement.classList.toggle('dark', theme === 'dark')
    }, [theme])
}