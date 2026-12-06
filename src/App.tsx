import { lazy, Suspense, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Feather, Flower2, Heart, Leaf, MapPin, Menu, MessageCircle, Sprout, Sun, Waves, X } from 'lucide-react'
import Loader from './components/ui/loader'
import './App.css'

const ArcGallery = lazy(() => import('./components/ui/arc-gallery'))
const StepStack = lazy(() => import('./components/ui/step-stack'))
const asset = (name: string) => import.meta.env.BASE_URL + 'img/' + name
const whatsapp = 'https://wa.me/525521509869?text=' + encodeURIComponent('Hola, me gustaría conocer la disponibilidad para una cita en Ser Brillante.')
const links = [['Inicio', '#inicio'], ['Acompañamiento', '#acompanamiento'], ['Nuestro enfoque', '#enfoque'], ['Contacto', '#contacto']]
const services = [
  { title: 'Terapia individual', icon: Sprout, intro: 'Un tiempo para escucharte y entender lo que estás viviendo.', detail: 'Puedes traer una preocupación concreta, una decisión difícil o el deseo de conocerte mejor. El punto de partida lo eliges tú.' },
  { title: 'Terapia de pareja', icon: Heart, intro: 'Un espacio compartido para comprenderse y dialogar.', detail: 'Cada persona tiene su propia manera de vivir la relación. En consulta hay lugar para ambas perspectivas y para hablar de lo que necesitan.' },
  { title: 'Infancia y adolescencia', icon: Sun, intro: 'Acompañamiento sensible a cada etapa de crecimiento.', detail: 'Las inquietudes de niñas, niños y adolescentes merecen escucha. En el primer contacto podemos conversar sobre cómo iniciar y cómo participa la familia.' },
]
const process = [
  { title: 'Platiquemos', body: 'Escríbenos por WhatsApp para resolver tus dudas y consultar horarios.', icon: MessageCircle },
  { title: 'Nos conocemos', body: 'En tu primera sesión puedes contar, a tu ritmo, lo que te trae a consulta.', icon: Leaf },
  { title: 'Trazamos un camino', body: 'Conversamos sobre lo que te gustaría trabajar y acordamos juntos los siguientes pasos.', icon: Feather },
]
const landscapes = [
  { image: asset('orilla.webp'), title: 'La orilla' },
  { image: asset('bosque.webp'), title: 'El bosque' },
  { image: asset('horizonte.webp'), title: 'El horizonte' },
]

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Ser Brillante, inicio"><img src={asset('simbolo.png')} alt="" /><span>Ser Brillante<small>Consultorio psicológico</small></span></a>
}

function Appointment({ children = 'Agendar cita' }: { children?: string }) {
  return <a className="appointment" href={whatsapp} target="_blank" rel="noreferrer"><MessageCircle size={17} />{children}<ArrowUpRight size={16} /></a>
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  return <>
    <a className="skip" href="#principal">Saltar al contenido</a>
    <header id="inicio"><div className="shell topbar">
      <Brand />
      <nav className={menuOpen ? 'nav open' : 'nav'} id="navegacion" aria-label="Principal">
        {links.map(([name, href]) => <a key={href} href={href} onClick={() => setMenuOpen(false)}>{name}</a>)}
      </nav>
      <div className="nav-actions"><Appointment /><button className="menu-toggle" aria-controls="navegacion" aria-expanded={menuOpen} aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'} onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X /> : <Menu />}</button></div>
    </div></header>
    <main id="principal">
      <section className="shell hero" aria-labelledby="bienvenida">
        <div className="hero-copy">
          <p className="eyebrow"><span className="rule" />Psicología en Bosques de Aragón</p>
          <h1 id="bienvenida">Un espacio para<br /><em>volver a ti.</em></h1>
          <p className="lead">Acompañamiento psicológico con escucha, calidez y respeto. Aquí puedes hablar de lo que sientes, a tu propio ritmo.</p>
          <div className="hero-actions"><Appointment>Agendar una cita</Appointment><a className="text-link" href="#enfoque">Nuestro enfoque <ArrowDownRight size={16} /></a></div>
          <p className="location"><MapPin size={15} /> Bosques de Aragón, Nezahualcóyotl</p>
        </div>
        <figure className="hero-art">
          <div className="art-frame"><div className="arch-outline" /><img className="lake" src={asset('lago.webp')} fetchPriority="high" alt="Ilustración de un lago entre montañas en tonos turquesa y azul" /><span className="sun-seal" aria-hidden="true"><Sun size={33} strokeWidth={1.1}/></span></div>
          <figcaption><span><i /> Colección de calma</span><span>Fig. 01 — El lago</span></figcaption>
        </figure>
      </section>
      <section className="care" id="acompanamiento"><div className="shell">
        <p className="eyebrow"><span className="rule" />Acompañamiento</p>
        <div className="section-heading"><h2>Cuidado en <em>cada etapa.</em></h2><p>Encuentra un espacio de atención para ti o para quienes te importan.</p></div>
        <div className="services">{services.map(({ title, icon: Icon, intro, detail }) => <details className="service" key={title}><summary><span className="service-icon"><Icon size={26} strokeWidth={1.5}/></span><h3>{title}</h3><p>{intro}</p><span className="service-more">Conocer más <ChevronDown size={15}/></span></summary><p className="detail-text">{detail}</p></details>)}</div>
      </div></section>
      <section className="process" id="enfoque"><div className="shell process-intro"><p className="eyebrow"><span className="rule"/>Nuestro enfoque</p><h2>Empezamos <em>contigo.</em></h2><p>Así son tus primeros pasos en Ser Brillante.</p><a href="#pausa" className="text-link">Saltar a la galería <ArrowDown size={15}/></a></div>
        <Suspense fallback={<Loader title="Preparando el recorrido" subtitle="Un momento…" size="sm"/>}><StepStack length={2.9} aspect={0.78} radius={18} curl={36} bounce={0.15} tint="var(--step-tint)" marquee="A tu ritmo" marqueeClassName="band" steps={process.map(({ title, body, icon: Icon }, i) => ({ label: title + '. ' + body, content: <div className="step-face"><span>Paso 0{i+1}</span><Icon size={34} strokeWidth={1.25}/><h3>{title}</h3><p>{body}</p></div> }))} /></Suspense>
      </section>
      <section id="pausa" className="pause"><div className="shell"><p className="eyebrow"><Waves size={22}/> Colección de calma</p><h2>Una pausa <em>para ti.</em></h2><p>Recorre estos paisajes a tu ritmo.</p></div>
        <Suspense fallback={<Loader title="Cargando los paisajes" subtitle="Un momento…" size="sm"/>}><ArcGallery items={landscapes} className="gallery" accent="var(--ink)" ink="var(--muted)" split={0} curve={0.45} /></Suspense>
      </section>
      <section id="contacto" className="contact"><div className="shell contact-inner"><div><p className="eyebrow"><Flower2 size={20}/> Contacto</p><h2>¿Hablamos?</h2><p>Escríbenos para consultar horarios o agendar tu primera cita.</p><Appointment>Contactar por WhatsApp</Appointment></div>
        <div className="address"><MapPin size={24}/><h3>Bosques de Aragón</h3><p>Nezahualcóyotl, Estado de México<br/>A dos cuadras del Metrobús La Pradera.</p><a href="tel:+525521509869">55 21 50 98 69 <ArrowRight size={16}/></a></div></div></section>
    </main>
    <footer><div className="shell"><Brand/><a href="#inicio">Volver al inicio <ArrowUpRight size={14}/></a></div></footer>
  </>
}
export default App
