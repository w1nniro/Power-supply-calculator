/** Опция комплектующего из справочника */
export interface ComponentOption {
  name: string
  tdp: number | null
}

/** Конфигурация сборки ПК */
export interface BuildConfig {
  cpuName: string
  cpuTdp: number
  gpuName: string
  gpuTdp: number
  motherboardName: string
  motherboardTdp: number
  ramModules: number
  hdd: number
  ssd: number
  nvme: number
  fans: number
  pumps: number
  pcieCards: number
  psuWatts: number | null
  peakFactor: number
  expertMode: boolean
  psuEfficiency: PsuEfficiency | null
}

/** Сертификат эффективности БП */
export type PsuEfficiency =
  | 'bronze'
  | 'silver'
  | 'gold'
  | 'platinum'
  | 'titanium'

/** Сохранённая сборка в LocalStorage */
export interface SavedBuild {
  id: string
  name: string
  config: BuildConfig
  savedAt: string
}

/** Результат расчёта мощности */
export interface PowerCalculation {
  typical: number
  peak: number
  recommended: number
  breakdown: PowerBreakdown
  wallDraw: number | null
}

/** Разбивка потребления по категориям */
export interface PowerBreakdown {
  cpu: number
  gpu: number
  motherboard: number
  ram: number
  storage: number
  fans: number
  pumps: number
  pcieCards: number
}

/** Вердикт по текущему БП */
export type VerdictStatus = 'good' | 'warning' | 'danger' | 'info'

export interface Verdict {
  status: VerdictStatus
  title: string
  message: string
}
