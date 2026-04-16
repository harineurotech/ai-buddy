import { Home, LockKeyhole, ToyBrick } from 'lucide-react'
import { NavLink } from 'react-router-dom'

const navItems = [
  { to: '/', label: 'Home', icon: Home },
  { to: '/buddy-room', label: "Buddy's Room", icon: ToyBrick },
  { to: '/teacher', label: 'Teacher Corner', icon: LockKeyhole },
]

function BottomNav() {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-30 border-t border-[rgba(44,44,44,0.08)] bg-[rgba(255,251,245,0.94)] px-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 backdrop-blur-md"
      aria-label="Bottom navigation"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-2">
        {navItems.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `flex min-h-12 flex-col items-center justify-center rounded-[24px] px-2 py-2 text-center transition ${
                isActive
                  ? 'bg-white text-[var(--world-2-electric)] shadow-[0_10px_24px_rgba(91,127,255,0.15)]'
                  : 'text-[var(--text-soft)] hover:bg-white/70'
              }`
            }
            aria-label={label}
          >
            <Icon size={20} strokeWidth={2.4} />
            <span className="mt-1 text-[11px] font-bold leading-tight">{label}</span>
          </NavLink>
        ))}
      </div>
    </nav>
  )
}

export default BottomNav
