import { Outlet } from 'react-router-dom'
import BottomNav from './BottomNav'

function AppLayout() {
  return (
    <div className="min-h-screen bg-[var(--bg-warm)] text-[var(--text-primary)]">
      <main className="mx-auto flex min-h-screen w-full max-w-md flex-col px-4 pb-28 pt-4 sm:max-w-lg">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}

export default AppLayout
