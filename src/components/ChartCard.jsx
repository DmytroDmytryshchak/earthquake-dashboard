import { useMemo } from 'react'
import { Stack, Typography } from '@mui/material'
import ChartTypeSwitch from './ChartTypeSwitch'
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
        <Stack spacing={2} alignItems="flex-start">
            <ChartTypeSwitch value={chartType} onChange={setChartType} options={CHART_TYPE_OPTIONS}/>
            <Typography variant="body2" color="text.secondary">
                Number of events per magnitude range
            </Typography>
            <div style={{ width: '100%' }}>
                <DistributionChart data={data} type={chartType} xKey="range" yKey="count" />
            </div>
        </Stack>
    )
}

export default ChartCard