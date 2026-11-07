export const DEFAULT_FILTERS = {
    search: '',
    minMagnitude: '2.5',
    days: '1',
    limit: '100',
}

export const PERIOD_OPTIONS = [
    { value: '1', label: 'Last 24 hours' },
    { value: '7', label: 'Last 7 days' },
    { value: '30', label: 'Last 30 days' },
]

export const LIMIT_OPTIONS = [
    { value: '50', label: '50 events' },
    { value: '100', label: '100 events' },
    { value: '200', label: '200 events' },
    { value: '500', label: '500 events' },
]