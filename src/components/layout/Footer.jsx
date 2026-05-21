const services = [
  'IT consulting and system design',
  'Custom software development',
  'Training and simulation support',
  'Facility and operations solutions',
]

const companyLinks = [
  { label: 'About us', href: '#about' },
  { label: 'Services', href: '#services' },
  { label: 'Portfolio', href: '#portfolio' },
  { label: 'Contact', href: '#contact' },
]

export default function Footer() {
  const year = new Date().getFullYear()

  return (
    <footer className="footer-panel">
      <div className="footer-panel__inner">
        <div className="footer-panel__brand">
          <img className="footer-panel__logo" src="/brand-logo-text.png" alt="3BD Plusware" />
          <div>
            <h2>3BD PLUSWARE</h2>
            <p>Technology, defense, and innovation solutions for mission-focused teams.</p>
          </div>
        </div>

        <div className="footer-panel__grid">
          <section>
            <h3>Services</h3>
            <ul>
              {services.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Company</h3>
            <ul>
              {companyLinks.map((item) => (
                <li key={item.label}>
                  <a href={item.href}>{item.label}</a>
                </li>
              ))}
            </ul>
          </section>

          <section>
            <h3>Contact</h3>
            <ul>
              <li>Bangkok, Thailand</li>
              <li>contact@3bdplusware.com</li>
              <li>Business hours: Mon-Fri, 09:00-18:00</li>
            </ul>
          </section>
        </div>

        <div className="footer-panel__bottom">
          <span>© {year} 3BD PLUSWARE Co., Ltd. All rights reserved.</span>
          <span>Secure systems. Clear operations. Better readiness.</span>
        </div>
      </div>
    </footer>
  )
}
