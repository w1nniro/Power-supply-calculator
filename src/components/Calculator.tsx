import { useCallback, useEffect, useState } from 'react'
import { useSearchParams } from 'react-router-dom'
import {
  FiSave,
  FiShare2,
  FiSettings,
  FiCheck,
  FiHardDrive,
  FiWind,
  FiCpu,
  FiMonitor,
} from 'react-icons/fi'
import { ComponentSelect } from './ComponentSelect'
import { ResultCard } from './ResultCard'
import { componentsData, PSU_EFFICIENCY } from '../data/components'
import { calculatePower, getVerdict } from '../utils/calculations'
import { configToSearchParams, searchParamsToConfig } from '../utils/urlConfig'
import type { BuildConfig, SavedBuild } from '../types'

interface CalculatorProps {
  onSave: (build: SavedBuild) => void
}

/**
 * Основной калькулятор блока питания.
 */
export function Calculator({ onSave }: CalculatorProps) {
  const [searchParams, setSearchParams] = useSearchParams()
  const [config, setConfig] = useState<BuildConfig>(() =>
    searchParamsToConfig(searchParams),
  )
  const [saveName, setSaveName] = useState('Сборка 1')
  const [showSaveInput, setShowSaveInput] = useState(false)
  const [copied, setCopied] = useState(false)

  const paramsString = searchParams.toString()

  // Загрузка конфигурации из URL (шаринг, сохранённые сборки)
  useEffect(() => {
    setConfig(searchParamsToConfig(searchParams))
    // eslint-disable-next-line react-hooks/exhaustive-deps -- только при смене URL
  }, [paramsString])

  // Запись конфигурации в URL для шаринга
  useEffect(() => {
    const next = configToSearchParams(config).toString()
    if (next !== paramsString) {
      setSearchParams(configToSearchParams(config), { replace: true })
    }
  }, [config, paramsString, setSearchParams])

  const calculation = calculatePower(config)
  const verdict = getVerdict(config.psuWatts, calculation.recommended, calculation.peak)

  const update = useCallback(<K extends keyof BuildConfig>(key: K, value: BuildConfig[K]) => {
    setConfig((prev) => ({ ...prev, [key]: value }))
  }, [])

  const handleShare = async () => {
    const url = window.location.href
    try {
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // Fallback для старых браузеров
      const input = document.createElement('input')
      input.value = url
      document.body.appendChild(input)
      input.select()
      document.execCommand('copy')
      document.body.removeChild(input)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  const handleSave = () => {
    const build: SavedBuild = {
      id: crypto.randomUUID(),
      name: saveName.trim() || 'Без названия',
      config: { ...config },
      savedAt: new Date().toISOString(),
    }
    onSave(build)
    setShowSaveInput(false)
    setSaveName(`Сборка ${Date.now() % 1000}`)
  }

  return (
    <div className="space-y-6">
      {/* Режим эксперта */}
      <div className="flex items-center justify-between rounded-xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2">
          <FiSettings className="h-4 w-4 text-slate-500" />
          <span className="text-sm font-medium text-slate-700">Режим «Эксперт»</span>
          <span className="hidden text-xs text-slate-500 sm:inline">
            — ручной ввод TDP для всех компонентов
          </span>
        </div>
        <button
          type="button"
          role="switch"
          aria-checked={config.expertMode}
          onClick={() => update('expertMode', !config.expertMode)}
          className={`relative h-6 w-11 rounded-full transition-colors ${
            config.expertMode ? 'bg-blue-600' : 'bg-slate-300'
          }`}
        >
          <span
            className={`absolute top-0.5 left-0.5 h-5 w-5 rounded-full bg-white shadow transition-transform ${
              config.expertMode ? 'translate-x-5' : ''
            }`}
          />
        </button>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* Левая колонка — компоненты */}
        <div className="space-y-4">
          <Section title="Процессор" icon={FiCpu}>
            <ComponentSelect
              label="Модель CPU"
              options={componentsData.cpus}
              selectedName={config.cpuName}
              customTdp={config.cpuTdp}
              expertMode={config.expertMode}
              onNameChange={(name, tdp) => {
                update('cpuName', name)
                if (tdp !== null) update('cpuTdp', tdp)
              }}
              onTdpChange={(tdp) => update('cpuTdp', tdp)}
            />
          </Section>

          <Section title="Видеокарта" icon={FiMonitor}>
            <ComponentSelect
              label="Модель GPU"
              options={componentsData.gpus}
              selectedName={config.gpuName}
              customTdp={config.gpuTdp}
              expertMode={config.expertMode}
              onNameChange={(name, tdp) => {
                update('gpuName', name)
                if (tdp !== null) update('gpuTdp', tdp)
              }}
              onTdpChange={(tdp) => update('gpuTdp', tdp)}
            />
          </Section>

          <Section title="Материнская плата">
            <ComponentSelect
              label="Класс платы"
              options={componentsData.motherboards}
              selectedName={config.motherboardName}
              customTdp={config.motherboardTdp}
              expertMode={config.expertMode}
              hint="Типичное потребление: 30–50 Вт"
              onNameChange={(name, tdp) => {
                update('motherboardName', name)
                if (tdp !== null) update('motherboardTdp', tdp)
              }}
              onTdpChange={(tdp) => update('motherboardTdp', tdp)}
            />
          </Section>

          <Section title="Оперативная память">
            <NumberInput
              label="Количество модулей ОЗУ"
              value={config.ramModules}
              min={1}
              max={8}
              hint={`≈ ${componentsData.ramPerModule} Вт на модуль`}
              onChange={(v) => update('ramModules', v)}
            />
          </Section>

          <Section title="Накопители" icon={FiHardDrive}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <NumberInput
                label="HDD"
                value={config.hdd}
                min={0}
                max={10}
                hint={`≈ ${componentsData.storage.hdd} Вт`}
                onChange={(v) => update('hdd', v)}
              />
              <NumberInput
                label="SSD"
                value={config.ssd}
                min={0}
                max={10}
                hint={`≈ ${componentsData.storage.ssd} Вт`}
                onChange={(v) => update('ssd', v)}
              />
              <NumberInput
                label="NVMe"
                value={config.nvme}
                min={0}
                max={10}
                hint={`≈ ${componentsData.storage.nvme} Вт`}
                onChange={(v) => update('nvme', v)}
              />
            </div>
          </Section>

          <Section title="Охлаждение и доп. устройства" icon={FiWind}>
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
              <NumberInput
                label="Вентиляторы"
                value={config.fans}
                min={0}
                max={20}
                hint={`≈ ${componentsData.fan} Вт`}
                onChange={(v) => update('fans', v)}
              />
              <NumberInput
                label="Помпы СЖО"
                value={config.pumps}
                min={0}
                max={4}
                hint={`≈ ${componentsData.pump} Вт`}
                onChange={(v) => update('pumps', v)}
              />
              <NumberInput
                label="PCIe-карты"
                value={config.pcieCards}
                min={0}
                max={5}
                hint={`≈ ${componentsData.pcieCard} Вт`}
                onChange={(v) => update('pcieCards', v)}
              />
            </div>
          </Section>
        </div>

        {/* Правая колонка — БП и результат */}
        <div className="space-y-4">
          <Section title="Ваш блок питания">
            <div className="space-y-3">
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Мощность БП (Вт)
                </label>
                <p className="text-xs text-slate-500">
                  Оставьте пустым, если БП ещё не выбран
                </p>
                <input
                  type="number"
                  min={0}
                  max={2000}
                  value={config.psuWatts ?? ''}
                  placeholder="Не указано"
                  onChange={(e) => {
                    const raw = e.target.value
                    update('psuWatts', raw === '' ? null : Number(raw))
                  }}
                  className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                />
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Сертификат 80 Plus (опционально)
                </label>
                <select
                  value={config.psuEfficiency ?? ''}
                  onChange={(e) =>
                    update(
                      'psuEfficiency',
                      e.target.value ? (e.target.value as BuildConfig['psuEfficiency']) : null,
                    )
                  }
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
                >
                  <option value="">Не указано</option>
                  {Object.entries(PSU_EFFICIENCY).map(([key, { label }]) => (
                    <option key={key} value={key}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
              <div className="space-y-1">
                <label className="block text-sm font-medium text-slate-700">
                  Коэффициент пиков ({config.peakFactor})
                </label>
                <input
                  type="range"
                  min={1}
                  max={1.5}
                  step={0.05}
                  value={config.peakFactor}
                  onChange={(e) => update('peakFactor', Number(e.target.value))}
                  className="w-full accent-blue-600"
                />
                <p className="text-xs text-slate-500">
                  Пиковая нагрузка = типичное × {config.peakFactor}
                </p>
              </div>
            </div>
          </Section>

          <ResultCard
            calculation={calculation}
            verdict={verdict}
            psuWatts={config.psuWatts}
          />

          {/* Действия */}
          <div className="flex flex-col gap-2 sm:flex-row">
            <button
              type="button"
              onClick={handleShare}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-4 py-2.5 text-sm font-medium text-slate-700 transition hover:bg-slate-50"
            >
              {copied ? <FiCheck className="h-4 w-4 text-emerald-500" /> : <FiShare2 className="h-4 w-4" />}
              {copied ? 'Ссылка скопирована!' : 'Поделиться'}
            </button>
            <button
              type="button"
              onClick={() => setShowSaveInput(!showSaveInput)}
              className="flex flex-1 items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2.5 text-sm font-medium text-white transition hover:bg-blue-700"
            >
              <FiSave className="h-4 w-4" />
              Сохранить сборку
            </button>
          </div>

          {showSaveInput && (
            <div className="flex gap-2">
              <input
                type="text"
                value={saveName}
                onChange={(e) => setSaveName(e.target.value)}
                placeholder="Название сборки"
                className="flex-1 rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
              />
              <button
                type="button"
                onClick={handleSave}
                className="rounded-lg bg-emerald-600 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-700"
              >
                OK
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

function Section({
  title,
  icon: Icon,
  children,
}: {
  title: string
  icon?: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <div className="rounded-xl border border-slate-200 bg-white p-4">
      <h3 className="mb-3 flex items-center gap-2 text-sm font-semibold text-slate-800">
        {Icon && <Icon className="h-4 w-4 text-blue-500" />}
        {title}
      </h3>
      {children}
    </div>
  )
}

function NumberInput({
  label,
  value,
  min,
  max,
  hint,
  onChange,
}: {
  label: string
  value: number
  min: number
  max: number
  hint?: string
  onChange: (value: number) => void
}) {
  return (
    <div className="space-y-1">
      <label className="block text-sm font-medium text-slate-700">{label}</label>
      {hint && <p className="text-xs text-slate-500">{hint}</p>}
      <input
        type="number"
        min={min}
        max={max}
        value={value}
        onChange={(e) => {
          const num = Math.min(max, Math.max(min, Number(e.target.value)))
          onChange(num)
        }}
        className="w-full rounded-lg border border-slate-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500/20"
      />
    </div>
  )
}
