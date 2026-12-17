import { lazy, Suspense, useState } from 'react'
import { ArrowDown, ArrowDownRight, ArrowRight, ArrowUpRight, ChevronDown, Feather, Flower2, Heart, Leaf, MapPin, Menu, MessageCircle, ShieldCheck, Sprout, Sun, Waves, X } from 'lucide-react'
import Loader from './components/ui/loader'
import { MoodPill, type MoodMotion } from './components/ui/mood-pill'
import SlideCommit from './components/ui/SlideCommit.jsx'
import SocialTooltip from './components/ui/social-tooltip'
import { useAmbientMusic, type AmbientSceneId } from './hooks/useAmbientMusic'
import './App.css'

const ArcGallery = lazy(() => import('./components/ui/arc-gallery'))
const StepStack = lazy(() => import('./components/ui/step-stack'))
const asset = (name: string) => import.meta.env.BASE_URL + 'img/' + name
const mapEmbed = 'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3761.555442996247!2d-99.07193502541102!3d19.474724739335738!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x85d1fbb0349a6043%3A0x1114f3c0389d9da4!2sVolc%C3%A1n%20Ajusco%2013%2C%20Pradera%20I%20Secc%2C%20Gustavo%20A.%20Madero%2C%2007500%20Ciudad%20de%20M%C3%A9xico%2C%20CDMX!5e0!3m2!1sen!2smx!4v1797473045208!5m2!1sen!2smx'
const mapLink = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('Volcán Ajusco 13, Pradera I Secc, Gustavo A. Madero, 07500 Ciudad de México, CDMX')
const whatsapp = 'https://wa.me/525657457178?text=' + encodeURIComponent('Hola, me gustaría conocer la disponibilidad para una cita en Ser Brillante.')
const openWhatsApp = () => window.open(whatsapp, '_blank', 'noopener,noreferrer')
const socialLinks = [
  { href: 'https://www.facebook.com/share/1FtdSJsjN9/', ariaLabel: 'Facebook de Psicología Ser Brillante', tooltip: 'Facebook', svgUrl: import.meta.env.BASE_URL + 'icons/facebook.svg', color: '#1877F2' },
  { href: whatsapp, ariaLabel: 'Escribir a Ser Brillante por WhatsApp', tooltip: 'WhatsApp', svgUrl: import.meta.env.BASE_URL + 'icons/whatsapp.svg', color: '#25D366' },
]
const links = [['Inicio', '#inicio'], ['Acompañamiento', '#acompanamiento'], ['Nuestro enfoque', '#enfoque'], ['Contacto', '#contacto']]
const services = [
  {
    title: 'Terapia individual',
    icon: Sprout,
    intro: 'Un espacio confidencial para hablar de lo que estás viviendo.',
    detail: 'Tu intimidad merece respeto. Puedes hablar con confianza, sin juicios y a tu propio ritmo. El punto de partida lo eliges tú.',
  },
  {
    title: 'Terapia de pareja',
    icon: Heart,
    intro: 'Un espacio privado para escucharse y dialogar.',
    detail: 'Cada persona tiene su propia manera de vivir la relación. Conversamos con respeto y discreción para que ambas perspectivas tengan lugar.',
  },
  {
    title: 'Infancia y adolescencia',
    icon: Sun,
    intro: 'Un acompañamiento seguro y sensible a cada etapa.',
    detail: 'Las inquietudes de niñas, niños y adolescentes merecen escucha. Desde el inicio acordamos con claridad cómo se cuida su privacidad y cómo participa la familia.',
  },
]
const process = [
  {
    title: 'Platiquemos',
    body: 'Escríbenos con discreción para resolver tus dudas y consultar horarios.',
    icon: MessageCircle,
  },
  {
    title: 'Nos conocemos',
    body: 'Tu primera sesión es gratis. Nos conocemos, conversamos sobre tus dudas y tú decides si deseas continuar.',
    icon: Leaf,
  },
  {
    title: 'Trazamos un camino',
    body: 'Si decides continuar, acordamos contigo los siguientes pasos, cuidando tu privacidad y tu ritmo.',
    icon: Feather,
  },
]
const landscapes: {
  image: string
  title: string
  caption: string
  scene: AmbientSceneId
  colors: [string, string]
  mood: MoodMotion
  subtitle: string
}[] = [
  {
    image: asset('orilla.webp'),
    title: 'La orilla',
    caption: 'Una melodía serena junto al agua.',
    scene: 'shore',
    colors: ['#91d1c1', '#538c84'],
    mood: 'tide',
    subtitle: 'Agua tranquila',
  },
  {
    image: asset('bosque.webp'),
    title: 'El bosque',
    caption: 'Una melodía suave entre los árboles.',
    scene: 'forest',
    colors: ['#a9c69d', '#61826f'],
    mood: 'rain',
    subtitle: 'Pausa en el bosque',
  },
  {
    image: asset('horizonte.webp'),
    title: 'El horizonte',
    caption: 'Una melodía pausada para mirar lejos.',
    scene: 'horizon',
    colors: ['#b7d5d8', '#7299a6'],
    mood: 'ripple',
    subtitle: 'Luz de horizonte',
  },
  {
    image: asset('cerrar-ciclos.jpg'),
    title: 'Cerrar ciclos',
    caption: 'Acompañamiento para soltar lo que ya no te hace bien y empezar con calma.',
    scene: 'cycles',
    colors: ['#d5a554', '#167b80'],
    mood: 'tide',
    subtitle: 'Un nuevo comienzo',
  },
]

function Brand() {
  return <a className="brand" href="#inicio" aria-label="Ser Brillante, inicio"><img src={asset('simbolo.png')} alt="" /><span>Ser Brillante<small>Consultorio psicológico</small></span></a>
}

function Appointment({ children = 'Agendar cita' }: { children?: string }) {
  const compact = children === 'Agendar cita'
  const label = compact || children === 'Contactar por WhatsApp' ? 'Desliza para WhatsApp' : 'Desliza para agendar'
  return <SlideCommit label={label} doneLabel="Abriendo WhatsApp" onConfirm={openWhatsApp} trackColor="#126c67" handleColor="#f5f5f0" successColor="#8dd5c9" width={compact ? 205 : 260} height={compact ? 46 : 54} radius={27} className={compact ? 'appointment-slider appointment-slider-compact' : 'appointment-slider'} />
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const { playingScene, toggleScene } = useAmbientMusic()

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
          <p className="eyebrow"><span className="rule" />Psicología en La Pradera</p>
          <h1 id="bienvenida">Un espacio para<br /><em>volver a ti.</em></h1>
          <p className="lead">Un espacio confidencial, cálido y sin juicios para hablar de lo que sientes, con respeto a tu intimidad y a tu propio ritmo.</p>
          <p className="privacy-note"><ShieldCheck size={17} /> Tu privacidad y confianza se cuidan en cada encuentro.</p>
          <div className="hero-actions"><Appointment>Agendar una cita</Appointment><a className="text-link" href="#enfoque">Nuestro enfoque <ArrowDownRight size={16} /></a></div>
          <p className="location"><MapPin size={15} /> Volcán Ajusco #13, La Pradera</p>
        </div>
        <figure className="hero-art">
          <div className="art-frame"><div className="arch-outline" /><img className="lake" src={asset('lago.webp')} fetchPriority="high" alt="Ilustración de un lago entre montañas en tonos turquesa y azul" /><span className="sun-seal" aria-hidden="true"><Sun size={33} strokeWidth={1.1} /></span></div>
          <figcaption><span><i /> Colección de calma</span><span>El lago</span></figcaption>
        </figure>
      </section>
      <section className="care" id="acompanamiento"><div className="shell">
        <p className="eyebrow"><span className="rule" />Acompañamiento</p>
        <div className="section-heading"><h2>Un espacio seguro <em>y confidencial.</em></h2><p>Tu intimidad merece respeto. Conversamos con cuidado, discreción y claridad sobre tu proceso.</p></div>
        <div className="services">{services.map(({ title, icon: Icon, intro, detail }) => <details className="service" key={title}><summary><span className="service-icon"><Icon size={26} strokeWidth={1.5} /></span><h3>{title}</h3><p>{intro}</p><span className="service-more">Conocer más <ChevronDown size={15} /></span></summary><p className="detail-text">{detail}</p></details>)}</div>
      </div></section>
      <section className="process" id="enfoque"><div className="shell process-intro"><p className="eyebrow"><span className="rule" />Nuestro enfoque</p><h2>Empezamos <em>contigo.</em></h2><p>Un proceso claro, respetuoso y a tu ritmo desde el primer encuentro.</p><a href="#pausa" className="text-link">Saltar a la galería <ArrowDown size={15} /></a></div>
        <Suspense fallback={<Loader title="Preparando el recorrido" subtitle="Un momento…" size="sm" />}><StepStack length={2.9} aspect={0.78} radius={18} curl={36} bounce={0.15} tint="var(--step-tint)" marquee="A tu ritmo" marqueeClassName="band" steps={process.map(({ title, body, icon: Icon }, i) => ({ label: title + '. ' + body, content: <div className="step-face"><span>Paso 0{i + 1}</span><Icon size={34} strokeWidth={1.25} /><h3>{title}</h3><p>{body}</p></div> }))}>
          <div className="step-contact-content"><span>¿Te gustaría empezar?</span><SlideCommit label="Desliza para WhatsApp" doneLabel="Abriendo WhatsApp" onConfirm={openWhatsApp} trackColor="#126c67" handleColor="#f5f5f0" successColor="#8dd5c9" width={252} height={52} radius={26} className="appointment-slider" /></div>
        </StepStack></Suspense>
      </section>
      <section id="pausa" className="pause"><div className="shell"><p className="eyebrow"><Waves size={22} /> Colección de calma</p><h2>Una pausa <em>para ti.</em></h2><p>Elige un paisaje para escuchar su melodía tranquila.</p></div>
        <Suspense fallback={<Loader title="Cargando los paisajes" subtitle="Un momento…" size="sm" />}><ArcGallery items={landscapes} className="gallery" accent="var(--ink)" ink="var(--muted)" split={0} curve={0.45} /></Suspense>
        <div className="shell music-tracks" aria-label="Melodías de los paisajes">
          {landscapes.map(({ title, subtitle, scene, colors, mood }) => <MoodPill key={scene} title={title} subtitle={subtitle} colors={colors} mood={mood} playing={playingScene === scene} onClick={() => void toggleScene(scene)} className="music-track" />)}
        </div>
      </section>
      <section id="contacto" className="contact">
        <div className="shell contact-inner">
          <div>
            <p className="eyebrow"><Flower2 size={20} /> Contacto</p>
            <h2>¿Hablamos?</h2>
            <p>Escríbenos con confianza. Te atenderemos con discreción para consultar horarios o agendar tu primera cita.</p>
            <Appointment>Contactar por WhatsApp</Appointment>
            <nav className="social-area" aria-label="Redes sociales">
              <p className="eyebrow">Encuéntranos en redes</p>
              <SocialTooltip className="contact-socials" items={socialLinks} />
            </nav>
          </div>
          <div className="address">
            <MapPin size={24} />
            <h3>Volcán Ajusco #13</h3>
            <p>La pradera, Gustavo A. Madero, CDMX<br />A dos cuadras del Metrobús La Pradera.</p>
            <a href="tel:+525657457178">56 5745 7178 <ArrowRight size={16} /></a>
            <div className="appointment-info">
              <p><strong>Atención con cita previa</strong>Lunes a sábado, de 09:00 a 20:00.</p>
              <p>Las sesiones duran una hora. Si necesitas más tiempo, contáctanos para consultar disponibilidad.</p>
            </div>
          </div>
        </div>
        <div className="shell map-panel">
          <div className="map-copy">
            <p className="eyebrow"><MapPin size={18} /> Ubicación</p>
            <h3>Te esperamos en <em>La Pradera.</em></h3>
            <p>Volcán Ajusco 13, Pradera I Sección, Gustavo A. Madero, Ciudad de México.</p>
            <a className="map-link" href={mapLink} target="_blank" rel="noopener noreferrer">Abrir en Google Maps <ArrowUpRight size={16} /></a>
          </div>
          <iframe
            className="consultorio-map"
            src={mapEmbed}
            title="Mapa de ubicación del consultorio Ser Brillante"
            width="600"
            height="450"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
      </section>
    </main>
    <footer><div className="shell"><Brand /><a href="#inicio">Volver al inicio <ArrowUpRight size={14} /></a></div></footer>
  </>
}
export default App
