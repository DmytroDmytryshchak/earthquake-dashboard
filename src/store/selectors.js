export const selectTheme = (state) => state.theme
export const selectFilters = (state) => state.filters
export const selectFavorites = (state) => state.favorites
export const selectFavoritesCount = (state) => state.favorites.length
export const selectChartType = (state) => state.chartType

// actions
export const selectToggleTheme = (state) => state.toggleTheme
export const selectSetFilter = (state) => state.setFilter
export const selectResetFilters = (state) => state.resetFilters
export const selectToggleFavorite = (state) => state.toggleFavorite
export const selectSetChartType = (state) => state.setChartType