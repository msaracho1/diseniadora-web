import { useEffect, useLayoutEffect, useRef } from "react"
import '@fontsource-variable/montserrat'
import { projectMedia, projects } from './projects'

const categories = [
  "Identidad Visual", "Diseño UX/UI", "Animación", "Redes Sociales",
  "Ilustración", "Diseño Editorial", "Packaging",
]

type Project = typeof projects[number]

function LoopVideo({ src, poster, label }: { src: string; poster?: string; label: string }) {
  const ref = useRef<HTMLVideoElement>(null)

  useEffect(() => {
    const video = ref.current
    if (!video) return

    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) {
        video.pause()
        return
      }
      if (!video.src) video.src = src
      video.play().catch(() => {
        // Keep the poster visible if the browser blocks autoplay.
      })
    }, { rootMargin: '200px 0px' })
    observer.observe(video)
    return () => observer.disconnect()
  }, [src])

  return <video ref={ref} poster={poster} muted loop playsInline aria-label={label} />
}

const mutantesPages = [
  [1440, 1080, 'Portada del libro Mutantes'],
  [1440, 1932, 'Encuadernación y páginas interiores'],
  [1440, 5286, 'Apertura y primeras composiciones editoriales'],
  [1441, 5751, 'Secuencia fotográfica y dobles páginas'],
  [1441, 8669, 'Composiciones finales y créditos'],
  [1441, 134, 'Gracias por ver'],
] as const

const posterDescriptions: Record<string, string> = {
  snowball: 'Snowball — Selección de publicaciones para redes sociales en tres columnas',
  kantuta: 'Kantuta — Identidad visual y piezas para redes sociales',
  daze: 'Daze Gin — Identidad visual, tipografía, paleta de colores y aplicaciones de marca',
  destellos: 'Destellos de Belleza — Proyecto de diseño editorial',
  'potencia-bernarda': 'Potencia Bernarda: campaña, afiches, merchandising y prototipo de la aplicación',
}

const detailTitles: Record<string, string> = {
  daze: 'Daze Gin',
  guardianes: 'Nuestros Guardianes | Juego de mesa',
  mutantes: 'Mutantes | DiEd',
  herencia: 'Una Historia de Silencio',
}

function Detail({ project }: { project: Project }) {
  const { id, title, category } = project
  const media = projectMedia(id)
  const loopVideos = ['much-music', 'guardianes', 'sombra'].includes(id)
  const posterAlt = posterDescriptions[id]
  const singlePoster = posterAlt && media.length === 1
  const inset = ['daze', 'scholas', 'kantuta', 'herencia', 'snowball'].includes(id)
  const showHeader = inset || singlePoster || loopVideos || id === 'raid' || id === 'mutantes'
  return (
    <main className={inset ? 'detail inset' : 'detail'} data-project={id}>
      <a className="close" href={`./#${id}`} aria-label="Volver a la galería">×</a>
      {showHeader && (
        <header className={`project-header ${id}`}>
          <h1>{detailTitles[id] ?? title} ↘</h1>
          {id === 'snowball' ? <p>{category}</p> : (
            <img src="./herramientas.png" alt={['scholas', 'kantuta'].includes(id) ? 'Photoshop e Illustrator' : 'After Effects, Photoshop e Illustrator'} />
          )}
        </header>
      )}
      {!showHeader && (!media.length || media[0].video) && (
        <article>
          <h1>{title} ↘</h1>
          <p>{category}</p>
          {!media.length && <img src={`./portadas/${id}.webp`} alt={title} />}
        </article>
      )}
      {media.map(({ src, video, poster }, index) => {
        if (id === 'recursive') {
          if (!video) return (
            <div key={src} className="recursive-cover">
              <img src={src} alt="Recursive Type — Arrow Type y Stephen Nixon" />
            </div>
          )
          return (
            <div key={src} className="recursive-stage" style={{ backgroundImage: `url("${media[0].src}")` }}>
              <video src={src} poster={poster} controls playsInline preload="metadata"
                aria-label="Recursive Type, animación tipográfica con sonido" />
            </div>
          )
        }
        if (singlePoster && !video) return (
          <a key={src} className="poster-link" href={src} target="_blank" rel="noopener"
            aria-label={`Ampliar la lámina de ${title} en otra pestaña`}>
            <img src={src} alt={posterAlt} />
          </a>
        )
        if (id === 'mutantes' && !video && mutantesPages[index]) {
          const [width, height, alt] = mutantesPages[index]
          return <img key={src} src={src} width={width} height={height} alt={alt}
            loading={index === 0 ? 'eager' : 'lazy'} decoding="async" />
        }
        if (!video) return <img key={src} src={src} alt={`${title} — ${category}`} />
        const label = `${title} — Video ${index + 1}`
        if (loopVideos) return <LoopVideo key={src} src={src} poster={poster} label={label} />
        return (
          <video key={src} src={src} poster={poster} playsInline preload="metadata" controls aria-label={label}>
            <a href={src}>Descargar video</a>
          </video>
        )
      })}
      {['scholas', 'kantuta', 'herencia'].includes(id) && (
        <div className="project-tags">
          <span>#</span><span>Animación</span><span>Kinetic type</span><span>Tipografía</span>
        </div>
      )}
      <a className="back" href={`./#${id}`}>↑ Volver a la galería</a>
    </main>
  )
}

export default function App() {
  useLayoutEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  const id = new URLSearchParams(location.search).get('proyecto')
  const project = projects.find(item => item.id === id)
  if (project) return <><title>{project.title} | Portfolio</title><Detail project={project} /></>

  return (
    <main>
      <title> Diseñadora Grafica - Camila Escobar</title>
      <header>
        <h1><img src="./portfolio.webp" alt="Diseñadora Grafica - Camila Escobar" /></h1>
        <div className="ribbon">
          <div className="ribbon-track">
            {Array.from({ length: 4 }, (_, i) => (
              <div className="ribbon-group" key={i} aria-hidden={i > 0}>
                {categories.map(category => <span key={category}>{category}</span>)}
              </div>
            ))}
          </div>
        </div>
        <a href="#galeria" className="intro">
          <img src="./intro.webp" alt="Conocé mis proyectos de diseño gráfico, identidad visual, UX/UI, redes sociales, ilustración, animación y packaging" />
        </a>
      </header>
      <section id="galeria">
        <h2><img src="./galeria.webp" alt="Galería" /></h2>
        <div className="grid">
          {projects.map(({ id, title, category }) => (
            <a className="card" key={id} id={id} href={`?proyecto=${id}`}>
              <img loading="lazy" width="415" height="248" src={`./portadas/${id}.webp`} alt="" />
              <div className="caption">
                <div><h3>{title}</h3>{category}</div>
                <span>Ver proyecto</span>
              </div>
            </a>
          ))}
        </div>
      </section>
    </main>
  )
}
