import { Link } from 'react-router-dom'
import { useEffect, useState } from 'react'
import { useTheme } from '../../context/useTheme'

const navItems = {
  EN: [
    { label: 'Services', href: '#services' },
    { label: 'About us', href: '#about' },
    { label: 'Portfolio', href: '#portfolio' },
    { label: 'Contact us', href: '#contact' },
  ],
  TH: [
    { label: 'บริการ', href: '#services' },
    { label: 'เกี่ยวกับเรา', href: '#about' },
    { label: 'ผลงาน', href: '#portfolio' },
    { label: 'ติดต่อเรา', href: '#contact' },
  ],
}

export default function Navbar() {
  const { isDark, toggleTheme } = useTheme()
  const [lang, setLang] = useState('EN')
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 80)

    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`site-nav ${scrolled ? 'site-nav--scrolled' : ''}`} aria-label="Primary navigation">
      <a className="site-nav__brand" href="#home" aria-label="3BD Plusware home">
        <img src="/brand-logo-wing.png" alt="3BD Plusware" />
      </a>

      <ul className="site-nav__links">
        {navItems[lang].map((item) => (
          <li key={item.label}>
            <a href={item.href}>{item.label}</a>
          </li>
        ))}
      </ul>

      <div className="site-nav__actions">
        <button className="site-nav__pill" type="button" onClick={toggleTheme}>
          {isDark ? 'LIGHT' : 'NIGHT'}
        </button>
        <button
          className="site-nav__pill"
          type="button"
          onClick={() => setLang((current) => (current === 'EN' ? 'TH' : 'EN'))}
        >
          {lang === 'EN' ? 'TH' : 'EN'}
        </button>
        <Link className="site-nav__login" to="/login">
          LOGIN
        </Link>
      </div>
    </nav>
  )
}
