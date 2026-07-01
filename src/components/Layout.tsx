import { NavLink, Outlet } from 'react-router-dom'
import { FiZap, FiList } from 'react-icons/fi'

/**
 * Общий макет приложения с навигацией.
 */
export function Layout() {
  return (
    <div className="min-h-screen">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto max-w-5xl px-4 py-4 sm:px-6">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600">
              <FiZap className="h-5 w-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-bold text-slate-900 sm:text-xl">
                Хватит ли?
              </h1>
              <p className="text-xs text-slate-500 sm:text-sm">
                Калькулятор блока питания для сборщиков ПК
              </p>
            </div>
          </div>

          <nav className="mt-4 flex gap-1">
            <TabLink to="/" end icon={FiZap}>
              Калькулятор
            </TabLink>
            <TabLink to="/builds" icon={FiList}>
              Мои сборки
            </TabLink>
          </nav>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-6 sm:px-6">
        <Outlet />
      </main>

      <footer className="border-t border-slate-200 bg-white py-4 text-center text-xs text-slate-400">
        Работает полностью офлайн · Данные хранятся локально в браузере
      </footer>
    </div>
  )
}

function TabLink({
  to,
  end,
  icon: Icon,
  children,
}: {
  to: string
  end?: boolean
  icon: React.ComponentType<{ className?: string }>
  children: React.ReactNode
}) {
  return (
    <NavLink
      to={to}
      end={end}
      className={({ isActive }) =>
        `flex items-center gap-2 rounded-lg px-4 py-2 text-sm font-medium transition ${
          isActive
            ? 'bg-blue-50 text-blue-700'
            : 'text-slate-600 hover:bg-slate-50 hover:text-slate-900'
        }`
      }
    >
      <Icon className="h-4 w-4" />
      {children}
    </NavLink>
  )
}
