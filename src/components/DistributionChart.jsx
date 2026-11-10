import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    Line,
    LineChart,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from 'recharts'

const COLOR = '#3b82f6'

const CHART_COMPONENTS = {
    bar: BarChart,
    line: LineChart,
    area: AreaChart,
}

function renderSeries(type, yKey) {
    switch (type) {
        case 'line':
            return <Line type="monotone" dataKey={yKey} stroke={COLOR} strokeWidth={2} />
        case 'area':
            return (
                <Area type="monotone" dataKey={yKey} stroke={COLOR} fill={COLOR} fillOpacity={0.25}/>
            )
        default:
            return <Bar dataKey={yKey} fill={COLOR} radius={[4, 4, 0, 0]} />
    }
}

function DistributionChart({ data, type, xKey, yKey, height = 288 }) {
    const Chart = CHART_COMPONENTS[type] ?? BarChart

    return (
        <ResponsiveContainer width="100%" height={height}>
            <Chart data={data}>
                <CartesianGrid stroke="var(--color-slate-200)" strokeDasharray="3 3" />
                <XAxis dataKey={xKey} tick={{ fill: 'var(--color-slate-500)', fontSize: 12 }} />
                <YAxis allowDecimals={false} tick={{ fill: 'var(--color-slate-500)', fontSize: 12 }}
                />
                <Tooltip
                    contentStyle={{
                        backgroundColor: 'var(--color-white)',
                        border: '1px solid var(--color-slate-200)',
                        borderRadius: 8,
                    }}
                    labelStyle={{ color: 'var(--color-slate-900)' }}
                />
                {renderSeries(type, yKey)}
            </Chart>
        </ResponsiveContainer>
    )
}

export default DistributionChart