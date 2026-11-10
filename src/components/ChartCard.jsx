import { useMemo } from 'react'
import ChartTypeSwitch from './ChartTypeSwitch.jsx'
import DistributionChart from './DistributionChart'
import { useAppStore } from '../store/useAppStore'
import { selectChartType, selectSetChartType } from '../store/selectors'
import { getMagnitudeDistribution } from '../utils/chartData'
import { CHART_TYPE_OPTIONS } from '../utils/chartTypes'

function ChartCard({ events }) {
    const chartType = useAppStore(selectChartType)
    const setChartType = useAppStore(selectSetChartType)

    const data = useMemo(() => getMagnitudeDistribution(events), [events])

    return (
        <div className="space-y-4">
            <ChartTypeSwitch
                value={chartType}
                onChange={setChartType}
                options={CHART_TYPE_OPTIONS}
            />
            <p className="text-sm text-slate-500">Number of events per magnitude range</p>
            <DistributionChart data={data} type={chartType} xKey="range" yKey="count" />
        </div>
    )
}

export default ChartCard