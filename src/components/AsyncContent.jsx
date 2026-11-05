function AsyncContent({ isLoading, error, isEmpty, children }) {
    if (isLoading) {
        return (
            <div className="flex items-center gap-3 py-10 text-slate-500">
                <span className="h-5 w-5 animate-spin rounded-full border-2 border-slate-300 border-t-slate-700" />
                Loading earthquakes...
            </div>
        )
    }

    if (error) {
        return (
            <p className="rounded-lg bg-red-50 p-4 text-sm text-red-700">
                Failed to load data: {error}
            </p>
        )
    }

    if (isEmpty) {
        return <p className="py-10 text-slate-500">No earthquakes found.</p>
    }

    return children
}

export default AsyncContent