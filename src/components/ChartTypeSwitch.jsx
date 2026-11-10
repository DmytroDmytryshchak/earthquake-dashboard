function ChartTypeSwitch({ value, onChange, options }) {
    return (
        <div className="flex gap-2">
            {options.map((option) => (
                <button
                    key={option.value}
                    type="button"
                    onClick={() => onChange(option.value)}
                    aria-pressed={value === option.value}
                    className={`rounded-lg px-4 py-1.5 text-sm font-medium ${
                        value === option.value
                            ? 'bg-slate-900 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                    }`}
                >
                    {option.label}
                </button>
            ))}
        </div>
    )
}

export default ChartTypeSwitch