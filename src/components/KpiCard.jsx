function KpiCard({ title, value, change, trend }) {
    const isUp = trend === 'up'
    const changeColor = isUp ? 'text-red-600' : 'text-green-600'
    const arrow = isUp ? '▲' : '▼'

    return (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">{title}</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{value}</p>
            <p className={`mt-1 text-sm font-medium ${changeColor}`}>
                {arrow} {change}
            </p>
        </div>
    )
}

export default KpiCard