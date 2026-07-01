import { useCallback, useEffect, useState } from 'react'

const STORAGE_KEY = 'psu-calculator-builds'

/**
 * Хук для работы с LocalStorage с синхронизацией между вкладками.
 */
export function useLocalStorage<T>(key: string, initialValue: T) {
  const readValue = useCallback((): T => {
    try {
      const item = window.localStorage.getItem(key)
      return item ? (JSON.parse(item) as T) : initialValue
    } catch {
      return initialValue
    }
  }, [key, initialValue])

  const [storedValue, setStoredValue] = useState<T>(readValue)

  const setValue = useCallback(
    (value: T | ((prev: T) => T)) => {
      const next = value instanceof Function ? value(storedValue) : value
      setStoredValue(next)
      window.localStorage.setItem(key, JSON.stringify(next))
    },
    [key, storedValue],
  )

  useEffect(() => {
    const handleStorage = (e: StorageEvent) => {
      if (e.key === key) setStoredValue(readValue())
    }
    window.addEventListener('storage', handleStorage)
    return () => window.removeEventListener('storage', handleStorage)
  }, [key, readValue])

  return [storedValue, setValue] as const
}

export { STORAGE_KEY }
