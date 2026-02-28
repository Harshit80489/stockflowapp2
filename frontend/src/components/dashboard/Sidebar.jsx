import { NavLink } from 'react-router-dom'
import { LayoutDashboard, Package, Tag, ArrowLeftRight, Bell, Zap, TrendingUp } from 'lucide-react'
import { useAuth } from '../../contexts/AuthContext'

const links = [
  { to: '/', icon: LayoutDashboard, label: 'Dashboard', end: true },
  { to: '/products', icon: Package, label: 'Products' },
  { to: '/categories', icon: Tag, label: 'Categories' },
  { to: '/stock', icon: ArrowLeftRight, label: 'Stock Movements' },
  { to: '/alerts', icon: Bell, label: 'Low Stock Alerts' },
]

export default function Sidebar({ open, onClose }) {
  const { user } = useAuth()

  return (
    <>
      {open && <div className="fixed inset-0 bg-black/60 z-30 lg:hidden backdrop-blur-sm" onClick={onClose} />}

      <aside className={`fixed top-0 left-0 h-full w-64 z-40 flex flex-col transition-transform duration-300 lg:translate-x-0 ${open ? 'translate-x-0' : '-translate-x-full'}`}
        style={{ background: 'rgba(8,14,26,0.98)', borderRight: '1px solid rgba(255,255,255,0.06)', backdropFilter: 'blur(20px)' }}>

        {/* Subtle background glow */}
        <div className="absolute top-0 left-0 w-full h-64 pointer-events-none overflow-hidden rounded-br-3xl">
          <div className="absolute -top-20 -left-20 w-64 h-64 rounded-full animate-glow"
            style={{ background: 'radial-gradient(circle, rgba(16,185,129,0.08) 0%, transparent 70%)' }} />
        </div>

        {/* Logo */}
        <div className="relative flex items-center gap-3 px-5 h-[70px]"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="w-9 h-9 rounded-xl flex items-center justify-center shadow-lg shrink-0"
            style={{ background: 'linear-gradient(135deg, #10b981, #059669)', boxShadow: '0 4px 16px rgba(16,185,129,0.4)' }}>
            <Zap className="w-4.5 h-4.5 text-white" size={18} />
          </div>
          <div>
            <p className="font-extrabold text-white tracking-tight text-lg leading-none">StockFlow</p>
            <p className="text-xs font-medium mt-0.5" style={{ color: 'rgba(148,163,184,0.5)' }}>Inventory System</p>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="px-3.5 text-[10px] font-black uppercase tracking-[0.15em] mb-3" style={{ color: 'rgba(148,163,184,0.35)' }}>
            Navigation
          </p>
          {links.map(({ to, icon: Icon, label, end }) => (
            <NavLink key={to} to={to} end={end}
              className={({ isActive }) => `nav-link ${isActive ? 'active' : ''}`}
              onClick={() => window.innerWidth < 1024 && onClose()}>
              <Icon size={17} className="shrink-0" />
              <span className="font-semibold text-sm">{label}</span>
            </NavLink>
          ))}
        </nav>

        {/* Stats mini */}
        <div className="mx-3 mb-3 p-3 rounded-xl"
          style={{ background: 'rgba(16,185,129,0.08)', border: '1px solid rgba(16,185,129,0.15)' }}>
          <div className="flex items-center gap-2 mb-1">
            <TrendingUp size={13} style={{ color: '#34d399' }} />
            <p className="text-xs font-bold" style={{ color: '#34d399' }}>System Status</p>
          </div>
          <p className="text-xs font-medium" style={{ color: 'rgba(148,163,184,0.6)' }}>All systems operational</p>
        </div>

        {/* User */}
        <div className="p-3" style={{ borderTop: '1px solid rgba(255,255,255,0.06)' }}>
          <div className="flex items-center gap-3 px-3 py-2.5 rounded-xl"
            style={{ background: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.06)' }}>
            <div className="w-8 h-8 rounded-lg flex items-center justify-center text-white text-sm font-black shrink-0"
              style={{ background: 'linear-gradient(135deg, #8b5cf6, #6d28d9)' }}>
              {user?.name?.[0]?.toUpperCase()}
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-bold text-white truncate">{user?.name}</p>
              <p className="text-xs font-semibold capitalize" style={{ color: user?.role === 'admin' ? '#34d399' : '#94a3b8' }}>
                {user?.role}
              </p>
            </div>
          </div>
        </div>
      </aside>
    </>
  )
}
