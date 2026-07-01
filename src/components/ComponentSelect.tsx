import type { ComponentOption } from '../types'

interface ComponentSelectProps {
  label: string
  options: ComponentOption[]
  selectedName: string
  customTdp: number
  onNameChange: (name: string, tdp: number | null) => void
  onTdpChange: (tdp: number) => void
  expertMode?: boolean
  hint?: string
}

const CUSTOM_SUFFIX = 'Другое (указать вручную)'

/**
 * Выпадающий список комплектующего с возможностью ручного ввода TDP.
 */
export function ComponentSelect({
  label,
  options,
  selectedName,
  customTdp,
  onNameChange,
  onTdpChange,
  expertMode = false,
  hint,
}: ComponentSelectProps) {
  const isCustom = selectedName === CUSTOM_SUFFIX || expertMode

  if (expertMode) {
    return (
      <div className="space-y-1">
        <label className="block text-sm font-medium text-slate-700">{label}</label>
        {hint && <p className="text-xs text-slate-500">{hint}</p>}
        <div className="flex items-center gap-2">
          <input
            type="number"
            min={0}
            max={999}
            value={customTdp}
            onChange={(e) => onTdpChange(Number(e.target.value))}
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <span className="shrink-0 text-sm text-slate-500">Вт</span>
        </div>
      </div>
    )
  }

  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      <select
        value={selectedName}
        onChange={(e) => {
          const name = e.target.value
          const option = options.find((o) => o.name === name)
          onNameChange(name, option?.tdp ?? null)
        }}
        className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      >
        {options.map((opt) => (
          <option key={opt.name} value={opt.name}>
            {opt.tdp !== null ? `${opt.name} — ${opt.tdp} Вт` : opt.name}
          </option>
        ))}
      </select>
      {isCustom && (
        <div className="flex items-center gap-2 pt-1">
          <input
            type="number"
            min={0}
            max={999}
            value={customTdp}
            onChange={(e) => onTdpChange(Number(e.target.value))}
            placeholder="Своё значение TDP"
            className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
          />
          <span className="shrink-0 text-sm text-slate-500">Вт</span>
        </div>
      )}
    </div>
  )
}
