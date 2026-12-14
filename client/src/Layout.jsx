import { useEffect, useState } from 'react'
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom'
import { motion, AnimatePresence, useScroll, useSpring } from 'framer-motion'
import { Scale, Menu, X, MessageCircle } from 'lucide-react'
import { useData } from './DataContext'
const NAV = [['Programs', '/programs'], ['Admissions', '/admissions'], ['About', '/about'], ['News', '/news'], ['Contact', '/contact']]
// 👉 Put your logo at client/public/logo.png (transparent PNG, about 200px tall)
function Logo() {
  const [err, setErr] = useState(false)
  return <Link to="/" className="logo">{err ? <i><Scale size={18} /></i> : <img src="/logo.png" alt="" className="logo-img" onError={() => setErr(true)} />}Lahore Law College</Link>
}
// 👉 WhatsApp number with country code, digits only (e.g. 923001234567). Leave '' to use the phone from Site settings.
const WHATSAPP_NUMBER = '03004304756'
// 👉 Extra telephone / PTCL number for footer (e.g. '042-36543210')
const EXTRA_PHONE = '04236524287'
// 👉 Facebook page link & Codezist contact link
const FACEBOOK_URL = 'https://www.facebook.com/LahoreLawCollegeOfficial/'
const CODEZIST_URL = 'https://codezist.com'
const waDigits = p => { const d = String(p || '').replace(/\D/g, ''); return d.startsWith('92') ? d : d.startsWith('0') ? '92' + d.slice(1) : d }
export default function Layout() {
  const [open, setOpen] = useState(false), { pathname, hash } = useLocation(), { settings: s } = useData(), wa = WHATSAPP_NUMBER || waDigits(s.phone)
  const { scrollYProgress } = useScroll(), scaleX = useSpring(scrollYProgress, { stiffness: 120, damping: 25 })
  useEffect(() => {
    setOpen(false)
    if (hash) { const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth', block: 'center' }), 80); return () => clearTimeout(t) }
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])


  return <>
    <motion.div className="progress" style={{ scaleX }} />
    {s.announcement && <div className="bar">{s.announcement}</div>}
    <header><div className="wrap nav">
      <Logo />
      <nav className="links" aria-label="Main">{NAV.map(([n, h]) => <NavLink key={n} to={h} className={({ isActive }) => isActive ? 'act' : ''}>{n}</NavLink>)}
        <Link className="btn p" to="/contact">Enquire</Link></nav>
      <button className="burger" aria-label="Toggle menu" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? <X /> : <Menu />}</button>
    </div>
    <AnimatePresence>{open && <motion.nav className="mob" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} aria-label="Mobile">
      {NAV.map(([n, h]) => <Link key={n} to={h}>{n}</Link>)}
    </motion.nav>}</AnimatePresence></header>
    <motion.main key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .3 }}><Outlet /></motion.main>
    <footer><div className="wrap"><div className="grid">
      <div><h3>Lahore Law College</h3><p style={{ textAlign: 'justify', whiteSpace: 'pre-line' }}>{s.about}</p></div>
      <div><h3>Quick links</h3>{NAV.map(([n, h]) => <Link key={n} to={h}>{n}</Link>)}</div>
      <div><h3>Messages &amp; Downloads</h3><Link to="/#principal">Principal’s Message</Link><Link to="/#chairman">Chairman’s Message</Link><Link to="/admin">Admin Login</Link><a href="/brochure/Lahore-Law-College-Brochure.pdf" download>Download Brochure</a></div>
      <div>
        <h3>Contact</h3>
        <p>{s.address}</p>
        {s.phone && <a href={`tel:${s.phone}`}>{s.phone}</a>}
        {EXTRA_PHONE && <a href={`tel:${EXTRA_PHONE}`}>{EXTRA_PHONE}</a>}
        {s.email && <a href={`mailto:${s.email}`}>{s.email}</a>}
        {FACEBOOK_URL && (
          <a href={FACEBOOK_URL} target="_blank" rel="noreferrer" style={{ display: 'inline-flex', alignItems: 'center', gap: 8, marginTop: 10, color: '#fff', fontWeight: 500 }}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M22 12.07C22 6.49 17.52 2 12 2S2 6.49 2 12.07c0 5.02 3.66 9.18 8.44 9.93v-7.03H7.9v-2.9h2.54V9.85c0-2.52 1.49-3.92 3.78-3.92 1.1 0 2.24.2 2.24.2v2.47h-1.26c-1.24 0-1.63.77-1.63 1.56v1.88h2.78l-.44 2.9h-2.34V22c4.78-.75 8.43-4.91 8.43-9.93z"/></svg>
            Facebook
          </a>
        )}
      </div>
    </div>
    <div style={{ borderTop: '1px solid #3a3850', paddingTop: 20, display: 'flex', justifyContent: 'space-between', flexWrap: 'wrap', gap: 12, alignItems: 'center' }}>
      <span>© {new Date().getFullYear()} Lahore Law College. All rights reserved.</span>
      <span>Want a website like this? Contact <a href={CODEZIST_URL} target="_blank" rel="noreferrer" style={{ display: 'inline', color: '#fff', fontWeight: 600, textDecoration: 'underline' }}>Codezist</a></span>
    </div>
    </div></footer>
    <motion.a href={`https://wa.me/${wa}?text=${encodeURIComponent('Hello, I would like to know more about Lahore Law College.')}`} target="_blank" rel="noreferrer" className="btn wa fab" initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ delay: .6, type: 'spring' }} whileHover={{ scale: 1.05 }} whileTap={{ scale: .96 }} aria-label="Chat on WhatsApp"><MessageCircle size={22} /> Ask anything</motion.a>
  </>
}
