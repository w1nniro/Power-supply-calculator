import { FiTrash2, FiDownload, FiFolder } from 'react-icons/fi'
import { calculatePower, getVerdict } from '../utils/calculations'
import type { SavedBuild } from '../types'

interface SavedBuildsProps {
  builds: SavedBuild[]
  onLoad: (config: SavedBuild['config']) => void
  onDelete: (id: string) => void
}

/**
 * Список сохранённых сборок из LocalStorage.
 */
export function SavedBuilds({ builds, onLoad, onDelete }: SavedBuildsProps) {
  if (builds.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center rounded-xl border border-dashed border-slate-300 bg-white py-16 text-center">
        <FiFolder className="mb-3 h-10 w-10 text-slate-300" />
        <p className="text-sm font-medium text-slate-600">Сохранённых сборок пока нет</p>
        <p className="mt-1 text-xs text-slate-500">
          Настройте конфигурацию на вкладке «Калькулятор» и нажмите «Сохранить сборку»
        </p>
      </div>
    )
  }

  return (
    <div className="space-y-3">
      {builds.map((build) => {
        const calc = calculatePower(build.config)
        const verdict = getVerdict(build.config.psuWatts, calc.recommended, calc.peak)
        const date = new Date(build.savedAt).toLocaleString('ru-RU')

        const badgeColor =
          verdict.status === 'good'
            ? 'bg-emerald-100 text-emerald-700'
            : verdict.status === 'warning'
              ? 'bg-amber-100 text-amber-700'
              : verdict.status === 'danger'
                ? 'bg-red-100 text-red-700'
                : 'bg-blue-100 text-blue-700'

        return (
          <div
            key={build.id}
            className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-4 sm:flex-row sm:items-center sm:justify-between"
          >
            <div className="min-w-0 flex-1">
              <h3 className="truncate font-semibold text-slate-800">{build.name}</h3>
              <p className="mt-0.5 text-xs text-slate-500">{date}</p>
              <p className="mt-1 text-sm text-slate-600">
                {build.config.cpuName} + {build.config.gpuName}
              </p>
              <div className="mt-2 flex flex-wrap gap-2">
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  {calc.typical} Вт типично
                </span>
                <span className="rounded-full bg-slate-100 px-2 py-0.5 text-xs text-slate-600">
                  Рекомендуется {calc.recommended} Вт
                </span>
                <span className={`rounded-full px-2 py-0.5 text-xs ${badgeColor}`}>
                  {verdict.title}
                </span>
              </div>
            </div>
            <div className="flex shrink-0 gap-2">
              <button
                type="button"
                onClick={() => onLoad(build.config)}
                className="flex items-center gap-1.5 rounded-lg bg-blue-600 px-3 py-2 text-sm font-medium text-white hover:bg-blue-700"
              >
                <FiDownload className="h-4 w-4" />
                Загрузить
              </button>
              <button
                type="button"
                onClick={() => onDelete(build.id)}
                className="flex items-center gap-1.5 rounded-lg border border-red-200 px-3 py-2 text-sm font-medium text-red-600 hover:bg-red-50"
              >
                <FiTrash2 className="h-4 w-4" />
                Удалить
              </button>
            </div>
          </div>
        )
      })}
    </div>
  )
}
