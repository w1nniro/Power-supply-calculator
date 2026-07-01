import { FiZap, FiTrendingUp, FiShield, FiAlertTriangle } from 'react-icons/fi'
import type { PowerCalculation, Verdict } from '../types'

interface ResultCardProps {
  calculation: PowerCalculation
  verdict: Verdict
  psuWatts: number | null
}

const statusStyles = {
  good: {
    bg: 'bg-emerald-50 border-emerald-200',
    text: 'text-emerald-800',
    icon: FiShield,
    iconColor: 'text-emerald-500',
  },
  warning: {
    bg: 'bg-amber-50 border-amber-200',
    text: 'text-amber-800',
    icon: FiAlertTriangle,
    iconColor: 'text-amber-500',
  },
  danger: {
    bg: 'bg-red-50 border-red-200',
    text: 'text-red-800',
    icon: FiAlertTriangle,
    iconColor: 'text-red-500',
  },
  info: {
    bg: 'bg-blue-50 border-blue-200',
    text: 'text-blue-800',
    icon: FiZap,
    iconColor: 'text-blue-500',
  },
}

/**
 * Карточка с результатами расчёта и вердиктом.
 */
export function ResultCard({ calculation, verdict, psuWatts }: ResultCardProps) {
  const style = statusStyles[verdict.status]
  const Icon = style.icon

  return (
    <div className="space-y-4">
      {/* Метрики */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <MetricCard
          icon={FiZap}
          label="Типичное потребление"
          value={`${calculation.typical} Вт`}
          sub="Сумма TDP компонентов"
        />
        <MetricCard
          icon={FiTrendingUp}
          label="Пиковая нагрузка"
          value={`${calculation.peak} Вт`}
          sub="С учётом пиковых скачков"
        />
        <MetricCard
          icon={FiShield}
          label="Рекомендуемый БП"
          value={`${calculation.recommended} Вт`}
          sub="Пик + запас 20%"
          highlight
        />
      </div>

      {/* Вердикт */}
      <div className={`rounded-xl border p-4 ${style.bg}`}>
        <div className="flex items-start gap-3">
          <Icon className={`mt-0.5 h-5 w-5 shrink-0 ${style.iconColor}`} />
          <div>
            <h3 className={`font-semibold ${style.text}`}>{verdict.title}</h3>
            <p className={`mt-1 text-sm ${style.text} opacity-90`}>{verdict.message}</p>
            {psuWatts && calculation.wallDraw && (
              <p className={`mt-2 text-xs ${style.text} opacity-75`}>
                Потребление из розетки при пике: ~{calculation.wallDraw} Вт (с учётом КПД БП)
              </p>
            )}
          </div>
        </div>
      </div>

      {/* Разбивка */}
      <details className="rounded-xl border border-slate-200 bg-white p-4">
        <summary className="cursor-pointer text-sm font-medium text-slate-700">
          Разбивка по компонентам
        </summary>
        <ul className="mt-3 space-y-1 text-sm text-slate-600">
          <BreakdownItem label="Процессор" value={calculation.breakdown.cpu} />
          <BreakdownItem label="Видеокарта" value={calculation.breakdown.gpu} />
          <BreakdownItem label="Материнская плата" value={calculation.breakdown.motherboard} />
          <BreakdownItem label="Оперативная память" value={calculation.breakdown.ram} />
          <BreakdownItem label="Накопители" value={calculation.breakdown.storage} />
          <BreakdownItem label="Вентиляторы" value={calculation.breakdown.fans} />
          <BreakdownItem label="Помпы СЖО" value={calculation.breakdown.pumps} />
          <BreakdownItem label="PCIe-карты" value={calculation.breakdown.pcieCards} />
        </ul>
      </details>
    </div>
  )
}

function MetricCard({
  icon: Icon,
  label,
  value,
  sub,
  highlight = false,
}: {
  icon: typeof FiZap
  label: string
  value: string
  sub: string
  highlight?: boolean
}) {
  return (
    <div
      className={`rounded-xl border p-4 ${
        highlight ? 'border-blue-200 bg-blue-50' : 'border-slate-200 bg-white'
      }`}
    >
      <div className="flex items-center gap-2 text-slate-500">
        <Icon className="h-4 w-4" />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <p className={`mt-1 text-2xl font-bold ${highlight ? 'text-blue-600' : 'text-slate-900'}`}>
        {value}
      </p>
      <p className="text-xs text-slate-500">{sub}</p>
    </div>
  )
}

function BreakdownItem({ label, value }: { label: string; value: number }) {
  return (
    <li className="flex justify-between">
      <span>{label}</span>
      <span className="font-medium">{value} Вт</span>
    </li>
  )
}
