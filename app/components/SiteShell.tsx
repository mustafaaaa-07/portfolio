import Link from "next/link";

const navigation = [
  { href: "/", label: "Home" },
  { href: "/work", label: "Work" },
  { href: "/hobbies", label: "Hobbies" },
  { href: "/contact", label: "Contact" },
];

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="site-background" aria-hidden="true">
        {Array.from({ length: 7 }, (_, index) => (
          <span
            className={`site-background__arc site-background__arc--${index + 1}`}
            key={`background-arc-${index + 1}`}
          />
        ))}
        <span className="site-background__haze site-background__haze--cyan" />
        <span className="site-background__haze site-background__haze--violet" />
      </div>
      <header className="site-header">
        <Link className="site-mark" href="/" aria-label="Mustafa Rana, home">
          <span className="site-mark__signal" aria-hidden="true" />
          <span>Mustafa Rana</span>
        </Link>
        <nav className="site-nav" aria-label="Primary navigation">
          {navigation.map((item) => (
            <Link href={item.href} key={item.href}>{item.label}</Link>
          ))}
        </nav>
      </header>
      {children}
      <footer className="site-footer">
        <div className="footer-profile">
          <p className="footer-name">Mustafa Rana</p>
          <p className="footer-summary">Mechanical Engineering · University of Toronto</p>
        </div>
        <nav className="footer-links" aria-label="Footer navigation">
          <Link href="/work">Work</Link>
          <Link href="/hobbies">Hobbies</Link>
          <Link href="/contact">Contact</Link>
          <a href="mailto:mustafaranaa007@gmail.com">Email</a>
          <a href="https://www.linkedin.com/in/mustafa-rana-949685389/" target="_blank" rel="noreferrer">LinkedIn</a>
        </nav>
        <div className="footer-lower">
          <span>Engineering portfolio · 2026</span>
          <span>© 2026 Mustafa Rana</span>
        </div>
      </footer>
    </>
  );
}
