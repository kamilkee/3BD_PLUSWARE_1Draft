import { useAuth } from '../../context/useAuth'
import { useNavigate } from 'react-router-dom'

export default function DashboardLayout({ children, title }) {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate('/')
  }

  return (
    <div className="min-h-screen bg-gray-50 dark:bg-bd-navy flex">

      {/* Sidebar */}
      <aside className="w-64 bg-bd-navy border-r border-bd-white/10 flex flex-col">

        {/* Logo */}
        <div className="p-6 border-b border-bd-white/10">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-full border-2 border-bd-red bg-bd-blue
            flex items-center justify-center">
              <span className="text-white font-heading font-black text-xs">3BD</span>
            </div>
            <div>
              <p className="font-heading font-bold text-white text-sm">3BD PLUSWARE</p>
              <p className="font-military text-xs text-bd-red tracking-widest uppercase">
                {user?.role || 'User'}
              </p>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 p-4">
          {user?.role === 'admin' && (
            <ul className="space-y-1">
              {[
                { label: 'Dashboard', href: '/dashboard/admin' },
                { label: 'จัดการ Portfolio', href: '/dashboard/admin/portfolio' },
                { label: 'จัดการ Services', href: '/dashboard/admin/services' },
                { label: 'ข้อความติดต่อ', href: '/dashboard/admin/contacts' },
                { label: 'จัดการผู้ใช้', href: '/dashboard/admin/users' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href}
                    className="block px-4 py-2 font-military text-xs tracking-widest 
                    uppercase text-bd-white/60 hover:text-white hover:bg-bd-blue/30
                    transition-colors duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {user?.role === 'staff' && (
            <ul className="space-y-1">
              {[
                { label: 'Dashboard', href: '/dashboard/staff' },
                { label: 'ดู Portfolio', href: '/dashboard/staff/portfolio' },
                { label: 'ดู Services', href: '/dashboard/staff/services' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href}
                    className="block px-4 py-2 font-military text-xs tracking-widest 
                    uppercase text-bd-white/60 hover:text-white hover:bg-bd-blue/30
                    transition-colors duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}

          {user?.role === 'customer' && (
            <ul className="space-y-1">
              {[
                { label: 'Dashboard', href: '/dashboard/customer' },
                { label: 'ติดตามงาน', href: '/dashboard/customer/projects' },
              ].map(item => (
                <li key={item.label}>
                  <a href={item.href}
                    className="block px-4 py-2 font-military text-xs tracking-widest 
                    uppercase text-bd-white/60 hover:text-white hover:bg-bd-blue/30
                    transition-colors duration-200">
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          )}
        </nav>

        {/* User Info + Logout */}
        <div className="p-4 border-t border-bd-white/10">
          <p className="font-body text-sm text-white mb-1">{user?.name}</p>
          <p className="font-body text-xs text-bd-gray mb-3">{user?.email}</p>
          <button
            onClick={handleLogout}
            className="w-full font-military text-xs tracking-widest uppercase
            border border-bd-red text-bd-red px-4 py-2
            hover:bg-bd-red hover:text-white transition-all duration-300"
          >
            ออกจากระบบ
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 p-8">
        <h1 className="font-heading font-bold text-2xl dark:text-white mb-8">
          {title}
        </h1>
        {children}
      </main>

    </div>
  )
}
