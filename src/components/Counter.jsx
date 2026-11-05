import { useState } from 'react'

function Counter({ label, initialValue = 0, step = 1, min = 0, max = 10 }) {
    const [value, setValue] = useState(initialValue)

    const increment = () => setValue((prev) => Math.min(max, prev + step))
    const decrement = () => setValue((prev) => Math.max(min, prev - step))
    const reset = () => setValue(initialValue)

    return (
        <div>
            <p className="text-sm text-slate-600">{label}</p>
            <div className="mt-3 flex items-center gap-3">
                <button
                    onClick={decrement}
                    disabled={value <= min}
                    className="h-9 w-9 rounded-lg bg-slate-100 text-lg font-bold hover:bg-slate-200 disabled:opacity-40"
                >
                    −
                </button>
                <span className="w-12 text-center text-2xl font-bold">{value}</span>
                <button
                    onClick={increment}
                    disabled={value >= max}
                    className="h-9 w-9 rounded-lg bg-slate-100 text-lg font-bold hover:bg-slate-200 disabled:opacity-40"
                >
                    +
                </button>
                <button
                    onClick={reset}
                    className="ml-2 rounded-lg px-3 py-1.5 text-sm text-slate-500 hover:bg-slate-100"
                >
                    Reset
                </button>
            </div>
        </div>
    )
}

export default Counter