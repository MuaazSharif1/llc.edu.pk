import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ChevronLeft, ChevronRight, X } from 'lucide-react'
import { Hero, EventGallery, Programs, Practice, Faculty, Admissions, News, Contact } from './Home'
import Leadership from '../components/Leadership'
import Brochure from '../components/Brochure'
import { useData } from '../DataContext'
import ContactLayout from '../components/ContactLayout'
import { api, useSEO } from '../api'
const Banner = ({ t, d }) => <div className="banner"><div className="wrap"><p className="eyebrow" style={{ fontSize: 'clamp(1rem, 2.5vw, 1.35rem)' }}>Lahore Law College</p><h1>{t}</h1>{d && <p className="lead">{d}</p>}</div></div>
export const HomePage = () => <><Hero /><EventGallery /><Programs /><Leadership /><Practice /><Faculty /><Admissions /><News /><Brochure /><Contact /></>
export const ProgramsPage = () => { useSEO('Law Programs', 'Explore LL.B, LL.M and short law programs at Lahore Law College.'); return <><Banner t="Our Programs" d="Find the law program that fits your goals." /><Programs /></> }
export const AdmissionsPage = () => { useSEO('Admissions', 'How to apply to Lahore Law College: steps, requirements and enquiry form.'); return <><Banner t="Admissions" /><Admissions /><Contact /></> }
export const NewsPage = () => { useSEO('News & Events', 'Latest news, events and notices from Lahore Law College.'); return <><Banner t="News & Events" /><News limit={99} /></> }
export const AboutPage = () => { const { settings: s } = useData(); useSEO('About Us', s.about); return <><Banner t="About the College" d={s.about} /><Leadership /><Practice /><Faculty /></> }
export const ContactPage = () => { useSEO('Contact', 'Contact Lahore Law College admissions.'); return <ContactLayout /> }
export const NotFound = () => { useSEO('Page not found'); return <main className="prose" style={{ textAlign: 'center' }}><h1>Page not found</h1><p>The page you are looking for does not exist.</p><Link className="btn p" to="/">Back to home</Link></main> }

function CurriculumView({ text }) {
  const lines = String(text || '').split(/\r?\n/)
  const semRe = /^((?:\d+(?:st|nd|rd|th)|[IVX]+)\s+Semester|Semester\s+\d+)\s*(?::\s*(.*))?$/i
  const intro = [], rows = []
  let cur = null
  const addItems = (arr, s) => s.split(/\s*,\s*/).map(x => x.replace(/^[-•*]\s*/, '').trim()).filter(Boolean).forEach(x => arr.push(x))

  for (const raw of lines) {
    const line = raw.trim()
    if (!line) continue
    if (!cur && /^(?:semester|main subjects)\s*:?\s*$/i.test(line)) continue
    const m = line.match(semRe)
    if (m) {
      if (cur) rows.push(cur)
      cur = { sem: m[1], items: [] }
      if (m[2]) addItems(cur.items, m[2])
    } else if (cur) {
      addItems(cur.items, line)
    } else {
      intro.push(line)
    }
  }
  if (cur) rows.push(cur)
  if (!rows.length) return <p>{text}</p>

  return (
    <>
      {intro.length > 0 && <p>{intro.join('\n\n')}</p>}
      <div className="cur-wrap">
        <table className="cur-table">
          <thead>
            <tr>
              <th>Semester</th>
              <th>Main Subjects</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) => (
              <tr key={i}>
                <td className="cur-sem">{r.sem}</td>
                <td>
                  {r.items.length ? (
                    <ul className="cur-list">
                      {r.items.map((s, j) => <li key={j}>{s}</li>)}
                    </ul>
                  ) : '—'}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}

function FeesView({ text }) {
  const lines = String(text || '').split(/\r?\n/)
  const notes = [], rows = []
  for (const raw of lines) {
    const clean = raw.trim().replace(/[,.]+$/, '').trim()
    if (!clean) continue
    let m = clean.match(/^(.+?)\s*(?::|–|—|\s-\s)\s*(.+)$/)
    if (!m) m = clean.match(/^(.+?)\s+((?:PKR|Rs\.?)\s*[\d,]+(?:\s*[-–]\s*[\d,]+)?|\d+(?:%?\s*[-–]\s*\d+)?%(?:\s*(?:off|concession|discount))?)$/i)
    if (m && m[1].length <= 80) rows.push([m[1].trim(), m[2].trim()])
    else notes.push(raw.trim())
  }
  if (!rows.length) return <p>{text}</p>

  return (
    <>
      {notes.length > 0 && <p>{notes.join('\n\n')}</p>}
      <div className="cur-wrap">
        <table className="cur-table">
          <thead>
            <tr>
              <th>Category / Particulars</th>
              <th>Fee / Concession</th>
            </tr>
          </thead>
          <tbody>
            {rows.map(([k, v], i) => (
              <tr key={i}>
                <td className="cur-sem">{k}</td>
                <td>{v}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  )
}
function PostGallery({ images, title }) {
  const list = Array.isArray(images) ? images : []
  const [open, setOpen] = useState(-1)
  useEffect(() => {
    if (open < 0 || !list.length) return
    const onKey = e => {
      if (e.key === 'Escape') setOpen(-1)
      else if (e.key === 'ArrowRight') setOpen(i => (i + 1) % list.length)
      else if (e.key === 'ArrowLeft') setOpen(i => (i - 1 + list.length) % list.length)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, list.length])

  if (!list.length) return null
  return (
    <section className="post-gal">
      <h2>Event Gallery <span>({list.length} Photos)</span></h2>
      <div className="post-gal-grid">
        {list.map((src, i) => (
          <button type="button" key={i} className="post-gal-item" onClick={() => setOpen(i)} aria-label={`View photo ${i + 1}`}>
            <img src={src} alt={`${title} photo ${i + 1}`} loading="lazy" />
          </button>
        ))}
      </div>
      {open >= 0 && (
        <div className="lb" onClick={() => setOpen(-1)} role="dialog" aria-modal="true">
          <button type="button" className="lb-close" onClick={() => setOpen(-1)} aria-label="Close"><X size={24} /></button>
          <span className="lb-count">{open + 1} / {list.length}</span>
          {list.length > 1 && (
            <>
              <button type="button" className="lb-nav prev" onClick={e => { e.stopPropagation(); setOpen(i => (i - 1 + list.length) % list.length) }} aria-label="Previous"><ChevronLeft size={26} /></button>
              <button type="button" className="lb-nav next" onClick={e => { e.stopPropagation(); setOpen(i => (i + 1) % list.length) }} aria-label="Next"><ChevronRight size={26} /></button>
            </>
          )}
          <img src={list[open]} alt={`${title} photo ${open + 1}`} onClick={e => e.stopPropagation()} />
        </div>
      )}
    </section>
  )
}

export function ProgramDetail() {
  const { slug } = useParams(), { programs, loading } = useData(), p = programs.find(x => x.slug === slug)
  useSEO(p && (p.seoTitle || p.title), p && (p.seoDescription || p.summary))
  if (loading) return <div className="prose">Loading…</div>
  if (!p) return <NotFound />
  return <article className="prose"><Link to="/programs" className="eyebrow">← All programs</Link><h1>{p.title}</h1>{p.image && <img src={p.image} alt={p.title} />}<p>{p.summary}</p>
    {p.eligibility && <><h2>Eligibility</h2><p>{p.eligibility}</p></>}{p.curriculum && <><h2>Curriculum</h2><CurriculumView text={p.curriculum} /></>}{p.fees && <><h2>Fees</h2><FeesView text={p.fees} /></>}
    <p style={{ fontSize: '.8rem', marginTop: 24 }}>Last updated: {new Date(p.updatedAt).toLocaleDateString('en-GB')}</p><Link className="btn p" to="/contact" style={{ marginTop: 16 }}>Enquire about this program</Link></article>
}
export function PostDetail() {
  const { slug } = useParams(), [p, setP] = useState(), [err, setErr] = useState(false)
  useEffect(() => { setP(); setErr(false); api('/api/public/posts/' + slug).then(setP).catch(() => setErr(true)) }, [slug])
  useSEO(p && (p.seoTitle || p.title), p && (p.seoDescription || p.excerpt))
  if (err) return <NotFound />
  if (!p) return <div className="prose">Loading…</div>
  return <article className="prose"><Link to="/news" className="eyebrow">← {p.type}</Link><h1>{p.title}</h1>{p.image && <img src={p.image} alt={p.title} />}<p>{p.body}</p><PostGallery images={p.images} title={p.title} /><p style={{ fontSize: '.8rem', marginTop: 24 }}>Published {new Date(p.createdAt).toLocaleDateString('en-GB')}</p></article>
}
