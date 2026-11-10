function ControlledSelect({ label, value, onChange, options }) {
    return (
        <label className="flex flex-col gap-1 text-sm text-slate-600">
            <span>{label}</span>
            <select value={value} onChange={onChange}
                className="rounded-lg border border-slate-300 bg-white px-3 py-2 text-slate-900"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
        </label>
    )
}

export default ControlledSelect