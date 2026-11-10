import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import { DEFAULT_FILTERS } from '../utils/filters'

export const useAppStore = create(
    persist(
        (set) => ({
            theme: 'light',
            toggleTheme: () =>
                set((state) => ({ theme: state.theme === 'light' ? 'dark' : 'light' })),

            filters: DEFAULT_FILTERS,
            setFilter: (name, value) =>
                set((state) => ({ filters: { ...state.filters, [name]: value } })),
            resetFilters: () => set({ filters: DEFAULT_FILTERS }),

            favorites: [],
            toggleFavorite: (id) =>
                set((state) => ({
                    favorites: state.favorites.includes(id) ? state.favorites.filter((favoriteId) => favoriteId !== id) : [...state.favorites, id],
                })),

            chartType: 'bar',
            setChartType: (chartType) => set({ chartType }),
        }),
        {
            name: 'earthquake-dashboard',
            partialize: (state) => ({
                theme: state.theme,
                favorites: state.favorites,
                chartType: state.chartType,
            }),
        }
    )
)