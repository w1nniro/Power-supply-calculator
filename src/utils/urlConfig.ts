import { DEFAULT_CONFIG } from '../data/components'
import type { BuildConfig } from '../types'

/** Сериализует конфигурацию в query-параметры URL */
export function configToSearchParams(config: BuildConfig): URLSearchParams {
  const params = new URLSearchParams()
  params.set('cpu', config.cpuName)
  params.set('cpuTdp', String(config.cpuTdp))
  params.set('gpu', config.gpuName)
  params.set('gpuTdp', String(config.gpuTdp))
  params.set('mb', config.motherboardName)
  params.set('mbTdp', String(config.motherboardTdp))
  params.set('ram', String(config.ramModules))
  params.set('hdd', String(config.hdd))
  params.set('ssd', String(config.ssd))
  params.set('nvme', String(config.nvme))
  params.set('fan', String(config.fans))
  params.set('pump', String(config.pumps))
  params.set('pcie', String(config.pcieCards))
  if (config.psuWatts) params.set('psu', String(config.psuWatts))
  params.set('peak', String(config.peakFactor))
  if (config.expertMode) params.set('expert', '1')
  if (config.psuEfficiency) params.set('eff', config.psuEfficiency)
  return params
}

/** Восстанавливает конфигурацию из query-параметров URL */
export function searchParamsToConfig(params: URLSearchParams): BuildConfig {
  const num = (key: string, fallback: number) => {
    const v = params.get(key)
    return v !== null && !Number.isNaN(Number(v)) ? Number(v) : fallback
  }

  const str = (key: string, fallback: string) => params.get(key) ?? fallback

  const psuRaw = params.get('psu')
  const eff = params.get('eff')

  return {
    cpuName: str('cpu', DEFAULT_CONFIG.cpuName),
    cpuTdp: num('cpuTdp', DEFAULT_CONFIG.cpuTdp),
    gpuName: str('gpu', DEFAULT_CONFIG.gpuName),
    gpuTdp: num('gpuTdp', DEFAULT_CONFIG.gpuTdp),
    motherboardName: str('mb', DEFAULT_CONFIG.motherboardName),
    motherboardTdp: num('mbTdp', DEFAULT_CONFIG.motherboardTdp),
    ramModules: num('ram', DEFAULT_CONFIG.ramModules),
    hdd: num('hdd', DEFAULT_CONFIG.hdd),
    ssd: num('ssd', DEFAULT_CONFIG.ssd),
    nvme: num('nvme', DEFAULT_CONFIG.nvme),
    fans: num('fan', DEFAULT_CONFIG.fans),
    pumps: num('pump', DEFAULT_CONFIG.pumps),
    pcieCards: num('pcie', DEFAULT_CONFIG.pcieCards),
    psuWatts: psuRaw ? num('psu', 0) || null : null,
    peakFactor: num('peak', DEFAULT_CONFIG.peakFactor),
    expertMode: params.get('expert') === '1',
    psuEfficiency:
      eff && ['bronze', 'silver', 'gold', 'platinum', 'titanium'].includes(eff)
        ? (eff as BuildConfig['psuEfficiency'])
        : null,
  }
}
