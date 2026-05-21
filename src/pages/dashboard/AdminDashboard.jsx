import { useState, useEffect } from 'react'
import DashboardLayout from '../../components/layout/DashboardLayout'
import { getPortfolio, getServices, getContacts } from '../../api/index.js'

export default function AdminDashboard() {
  const [stats, setStats] = useState({
    portfolio: 0,
    services: 0,
    contacts: 0,
  })

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const [portfolio, services, contacts] = await Promise.all([
          getPortfolio(),
          getServices(),
          getContacts(),
        ])
        setStats({
          portfolio: portfolio.data.length,
          services: services.data.length,
          contacts: contacts.data.length,
        })
      } catch (err) {
        console.error(err)
      }
    }
    fetchStats()
  }, [])

  const cards = [
    { label: 'Portfolio', value: stats.portfolio, icon: '🏆', href: '/dashboard/admin/portfolio' },
    { label: 'Services', value: stats.services, icon: '⚙️', href: '/dashboard/admin/services' },
    { label: 'ข้อความติดต่อ', value: stats.contacts, icon: '📧', href: '/dashboard/admin/contacts' },
  ]

  return (
    <DashboardLayout title="Admin Dashboard">
      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {cards.map((card, i) => (
          <a key={i} href={card.href}
            className="bg-white dark:bg-bd-blue/20 border border-bd-gray/20 
            dark:border-bd-white/10 p-6 hover:border-bd-red transition-colors duration-300">
            <div className="flex items-center justify-between mb-4">
              <span className="text-3xl">{card.icon}</span>
              <span className="font-heading font-black text-4xl text-bd-red">
                {card.value}
              </span>
            </div>
            <p className="font-military text-xs tracking-widest uppercase text-bd-gray">
              {card.label}
            </p>
          </a>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="bg-white dark:bg-bd-blue/20 border border-bd-gray/20 
      dark:border-bd-white/10 p-6">
        <h2 className="font-heading font-bold text-lg dark:text-white mb-4">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          {[
            { label: 'เพิ่ม Portfolio', href: '/dashboard/admin/portfolio' },
            { label: 'เพิ่ม Service', href: '/dashboard/admin/services' },
            { label: 'ดูข้อความ', href: '/dashboard/admin/contacts' },
          ].map(action => (
            <a key={action.label} href={action.href} className="btn-primary text-sm">
              {action.label}
            </a>
          ))}
        </div>
      </div>
    </DashboardLayout>
  )
}