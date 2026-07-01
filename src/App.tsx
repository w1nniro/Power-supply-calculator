import { useCallback } from 'react'
import { BrowserRouter, Routes, Route, useNavigate } from 'react-router-dom'
import { Layout } from './components/Layout'
import { Calculator } from './components/Calculator'
import { SavedBuilds } from './components/SavedBuilds'
import { STORAGE_KEY, useLocalStorage } from './hooks/useLocalStorage'
import { configToSearchParams } from './utils/urlConfig'
import type { SavedBuild } from './types'

function AppRoutes() {
  const [builds, setBuilds] = useLocalStorage<SavedBuild[]>(STORAGE_KEY, [])
  const navigate = useNavigate()

  const handleSave = useCallback(
    (build: SavedBuild) => {
      setBuilds((prev) => [build, ...prev])
    },
    [setBuilds],
  )

  const handleLoad = useCallback(
    (config: SavedBuild['config']) => {
      const params = configToSearchParams(config)
      navigate({ pathname: '/', search: params.toString() })
    },
    [navigate],
  )

  const handleDelete = useCallback(
    (id: string) => {
      setBuilds((prev) => prev.filter((b) => b.id !== id))
    },
    [setBuilds],
  )

  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Calculator onSave={handleSave} />} />
        <Route
          path="builds"
          element={
            <SavedBuilds builds={builds} onLoad={handleLoad} onDelete={handleDelete} />
          }
        />
      </Route>
    </Routes>
  )
}

function App() {
  return (
    <BrowserRouter>
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App
