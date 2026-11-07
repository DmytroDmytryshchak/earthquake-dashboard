import DashboardContainer from './components/DashboardContainer'

function App() {
    return (
        <div className="min-h-screen bg-slate-50 p-6">
            <header className="mx-auto mb-6 max-w-5xl">
                <h1 className="text-2xl font-bold text-slate-900">Earthquake Dashboard</h1>
                <p className="text-sm text-slate-500">Live data · USGS earthquake catalog</p>
            </header>

            <DashboardContainer />
        </div>
    )
}

export default App