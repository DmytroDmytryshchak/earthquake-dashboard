import { useTheme } from '@mui/material/styles'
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

const CHART_COMPONENTS = {
    bar: BarChart,
    line: LineChart,
    area: AreaChart,
}

function renderSeries(type, yKey, color) {
    switch (type) {
        case 'line':
            return <Line type="monotone" dataKey={yKey} stroke={color} strokeWidth={2} />
        case 'area':
            return (
                <Area type="monotone" dataKey={yKey} stroke={color} fill={color} fillOpacity={0.25} />
            )
        default:
            return <Bar dataKey={yKey} fill={color} radius={[4, 4, 0, 0]} />
    }
}

function DistributionChart({ data, type, xKey, yKey, height = 288 }) {
    const theme = useTheme()
    const Chart = CHART_COMPONENTS[type] ?? BarChart
    const tick = { fill: theme.palette.text.secondary, fontSize: 12 }

    return (
        <ResponsiveContainer width="100%" height={height}>
            <Chart data={data}>
                <CartesianGrid stroke={theme.palette.divider} strokeDasharray="3 3" />
                <XAxis dataKey={xKey} tick={tick} />
                <YAxis allowDecimals={false} tick={tick} />
                <Tooltip
                    contentStyle={{
                        backgroundColor: theme.palette.background.paper,
                        border: `1px solid ${theme.palette.divider}`,
                        borderRadius: theme.shape.borderRadius,
                    }}
                    labelStyle={{ color: theme.palette.text.primary }}
                />
                {renderSeries(type, yKey, theme.palette.primary.main)}
            </Chart>
        </ResponsiveContainer>
    )
}

export default DistributionChart