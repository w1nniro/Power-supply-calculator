import type { ComponentOption } from '../types'

/** Справочник комплектующих — все данные локально, без внешних API */
export const componentsData = {
  cpus: [
    { name: 'Intel Core i3-12100F', tdp: 58 },
    { name: 'Intel Core i5-12400F', tdp: 65 },
    { name: 'Intel Core i5-13400F', tdp: 65 },
    { name: 'Intel Core i5-14600K', tdp: 125 },
    { name: 'Intel Core i7-12700K', tdp: 125 },
    { name: 'Intel Core i7-13700K', tdp: 125 },
    { name: 'Intel Core i9-13900K', tdp: 125 },
    { name: 'AMD Ryzen 5 5600X', tdp: 65 },
    { name: 'AMD Ryzen 5 5600G', tdp: 65 },
    { name: 'AMD Ryzen 5 7600X', tdp: 105 },
    { name: 'AMD Ryzen 7 5800X3D', tdp: 105 },
    { name: 'AMD Ryzen 7 7700X', tdp: 105 },
    { name: 'AMD Ryzen 7 7800X3D', tdp: 120 },
    { name: 'AMD Ryzen 9 5900X', tdp: 105 },
    { name: 'AMD Ryzen 9 7950X', tdp: 170 },
    { name: 'Другое (указать вручную)', tdp: null },
  ] satisfies ComponentOption[],

  gpus: [
    { name: 'NVIDIA GTX 1650', tdp: 75 },
    { name: 'NVIDIA RTX 3060', tdp: 170 },
    { name: 'NVIDIA RTX 3060 Ti', tdp: 200 },
    { name: 'NVIDIA RTX 4060', tdp: 115 },
    { name: 'NVIDIA RTX 4060 Ti', tdp: 160 },
    { name: 'NVIDIA RTX 4070', tdp: 200 },
    { name: 'NVIDIA RTX 4070 Ti Super', tdp: 285 },
    { name: 'NVIDIA RTX 4080 Super', tdp: 320 },
    { name: 'NVIDIA RTX 4090', tdp: 450 },
    { name: 'AMD Radeon RX 6600', tdp: 132 },
    { name: 'AMD Radeon RX 6700 XT', tdp: 230 },
    { name: 'AMD Radeon RX 7600', tdp: 165 },
    { name: 'AMD Radeon RX 7800 XT', tdp: 263 },
    { name: 'AMD Radeon RX 7900 XTX', tdp: 355 },
    { name: 'Intel Arc A750', tdp: 225 },
    { name: 'Другое (указать вручную)', tdp: null },
  ] satisfies ComponentOption[],

  motherboards: [
    { name: 'Бюджетная (B-серия)', tdp: 30 },
    { name: 'Средний класс (B/X-серия)', tdp: 40 },
    { name: 'Топовая (Z/X-серия)', tdp: 50 },
    { name: 'Другое (указать вручную)', tdp: null },
  ] satisfies ComponentOption[],

  storage: {
    hdd: 10,
    ssd: 5,
    nvme: 3,
  },

  ramPerModule: 3,
  fan: 2.5,
  pump: 10,
  pcieCard: 15,
} as const

/** Стандартные номиналы блоков питания (Вт) */
export const STANDARD_PSU_WATTS = [
  400, 450, 500, 550, 600, 650, 700, 750, 800, 850, 900, 1000, 1200, 1300, 1600,
] as const

/** КПД по сертификату 80 Plus */
export const PSU_EFFICIENCY: Record<
  string,
  { label: string; efficiency: number }
> = {
  bronze: { label: '80+ Bronze (~85%)', efficiency: 0.85 },
  silver: { label: '80+ Silver (~88%)', efficiency: 0.88 },
  gold: { label: '80+ Gold (~90%)', efficiency: 0.9 },
  platinum: { label: '80+ Platinum (~92%)', efficiency: 0.92 },
  titanium: { label: '80+ Titanium (~94%)', efficiency: 0.94 },
}

/** Конфигурация по умолчанию */
export const DEFAULT_CONFIG = {
  cpuName: 'Intel Core i5-12400F',
  cpuTdp: 65,
  gpuName: 'NVIDIA RTX 3060',
  gpuTdp: 170,
  motherboardName: 'Средний класс (B/X-серия)',
  motherboardTdp: 40,
  ramModules: 2,
  hdd: 1,
  ssd: 0,
  nvme: 1,
  fans: 3,
  pumps: 0,
  pcieCards: 0,
  psuWatts: null as number | null,
  peakFactor: 1.2,
  expertMode: false,
  psuEfficiency: null as import('../types').PsuEfficiency | null,
}
