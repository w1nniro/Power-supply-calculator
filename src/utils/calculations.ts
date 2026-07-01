import { componentsData, STANDARD_PSU_WATTS, PSU_EFFICIENCY } from '../data/components'
import type { BuildConfig, PowerCalculation, Verdict } from '../types'

const { storage } = componentsData

/**
 * Суммирует типичное энергопотребление всех компонентов сборки.
 */
export function calculatePower(config: BuildConfig): PowerCalculation {
  const breakdown = {
    cpu: config.cpuTdp,
    gpu: config.gpuTdp,
    motherboard: config.motherboardTdp,
    ram: config.ramModules * componentsData.ramPerModule,
    storage:
      config.hdd * storage.hdd +
      config.ssd * storage.ssd +
      config.nvme * storage.nvme,
    fans: config.fans * componentsData.fan,
    pumps: config.pumps * componentsData.pump,
    pcieCards: config.pcieCards * componentsData.pcieCard,
  }

  const typical = Object.values(breakdown).reduce((sum, v) => sum + v, 0)
  const peak = Math.round(typical * config.peakFactor)
  const recommended = roundToStandardPsu(peak * 1.2)

  let wallDraw: number | null = null
  if (config.psuEfficiency && config.psuWatts) {
    const eff = PSU_EFFICIENCY[config.psuEfficiency]?.efficiency ?? 0.9
    wallDraw = Math.round(peak / eff)
  }

  return { typical, peak, recommended, breakdown, wallDraw }
}

/**
 * Округляет мощность до ближайшего стандартного номинала БП (вверх).
 */
export function roundToStandardPsu(watts: number): number {
  const rounded = STANDARD_PSU_WATTS.find((w) => w >= watts)
  return rounded ?? STANDARD_PSU_WATTS[STANDARD_PSU_WATTS.length - 1]
}

/**
 * Определяет вердикт по мощности текущего БП.
 */
export function getVerdict(
  psuWatts: number | null,
  recommended: number,
  peak: number,
): Verdict {
  if (psuWatts === null || psuWatts <= 0) {
    return {
      status: 'info',
      title: 'Рекомендация',
      message: `Для вашей сборки рекомендуем блок питания не менее ${recommended} Вт (с запасом 20% от пиковой нагрузки).`,
    }
  }

  if (psuWatts >= recommended) {
    return {
      status: 'good',
      title: 'Запаса хватает',
      message: `Ваш БП на ${psuWatts} Вт справится с нагрузкой. Рекомендуемый минимум — ${recommended} Вт.`,
    }
  }

  if (psuWatts >= peak) {
    return {
      status: 'warning',
      title: 'На пределе',
      message: `БП на ${psuWatts} Вт — на пределе. Рекомендуемый запас 20% — нужен ${recommended} Вт. Возможны сбои при пиковых нагрузках.`,
    }
  }

  return {
    status: 'danger',
    title: 'Срочно менять!',
    message: `БП на ${psuWatts} Вт недостаточен! Пиковая нагрузка — ${peak} Вт, рекомендуется минимум ${recommended} Вт.`,
  }
}
