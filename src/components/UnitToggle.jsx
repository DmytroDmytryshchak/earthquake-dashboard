import { useState } from 'react'

const KM_TO_MILES = 0.621371

function UnitToggle({ depthKm }) {
    const [unit, setUnit] = useState('km')

    const buttonClass = (active) =>
        `rounded-lg px-4 py-1.5 text-sm font-medium ${
            active ? 'bg-slate-900 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
        }`

    return (
        <div>
            <p className="text-sm text-slate-600">Depth of the strongest event</p>
            <div className="mt-3 flex gap-2">
                <button onClick={() => setUnit('km')} className={buttonClass(unit === 'km')}>
                    Kilometers
                </button>
                <button onClick={() => setUnit('mi')} className={buttonClass(unit === 'mi')}>
                    Miles
                </button>
            </div>
            <p className="mt-4 text-3xl font-bold">
                {unit === 'km'
                    ? `${depthKm.toFixed(1)} km`
                    : `${(depthKm * KM_TO_MILES).toFixed(1)} mi`}
            </p>
        </div>
    )
}

export default UnitToggle