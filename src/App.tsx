import { useEffect, useLayoutEffect, useRef, useState } from "react"
import '@fontsource-variable/montserrat'
import { filters, programs, projectMedia, projects, type Filter, type Project } from './projects'

const categories = [
  "Identidad Visual", "Diseño UX/UI", "Animación", "Redes Sociales",
  "Ilustración", "Diseño Editorial", "Packaging",
]

function Arrow() {
  return <svg className="arrow" viewBox="0 0 32 32" aria-hidden="true">
    <path d="M3 3L28 28M28 3V28H3" stroke="currentColor" strokeWidth="5" fill="none" />
  </svg>
}

const filterRows: (Filter | null)[][] = [
  [null, 'graphic', 'ux', 'illustration'],
  ['identity', 'social', 'prototype'],
  ['type', null, 'web', 'animation'],
  ['editing', 'ads', 'packaging'],
]

function GalleryFilters({ active, select }: { active: Filter | null; select: (key: Filter | null) => void }) {
  return (
    <div className="intro">
      <a href="#galeria" className="intro-title">Conocé <Arrow /><br />mis proyectos</a>
      <div role="group" aria-label="Filtrar proyectos" className="filters">
        {filterRows.map((row, i) => (
          <div className="filter-row" key={i}>
            {row.map(key => (
              <button key={key ?? 'all'} data-filter={key}
                aria-label={key ? undefined : 'Mostrar todos los proyectos'}
                title={key ? undefined : 'Mostrar todos los proyectos'}
                aria-pressed={key ? active === key : undefined}
                onClick={() => select(active === key ? null : key)}>
                {key ? filters[key] : '#'}
              </button>
            ))}
          </div>
        ))}
      </div>
      <a className="intro-link" href="#galeria">Diseño que comunica, conecta y destaca ¿Comenzamos?</a>
    </div>
  )
}

// Reserve space before posters and images load so distant clips stay offscreen.
const loopLayouts: Record<string, string[]> = {
  'much-music': ['1920/2616', '1920/380', '1920/1452', '1920/1452', '1920/1452', '1920/2500'],
  guardianes: ['1440/1080', '1440/1141', '1440/2040', '1440/1618'],
  sombra: ['4/3', '4/3', '4/3', '4/3', '1440/420', '4/3', '1440/2178'],
}

function useLoopVideos(id: string) {
  const ref = useRef<HTMLElement>(null)
  useEffect(() => {
    const videos = Array.from(ref.current!.querySelectorAll<HTMLVideoElement>('video[loop]'))
    if (!videos.length) return

    const connection = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection
    const visible = new Set<HTMLVideoElement>()
    function load(video: HTMLVideoElement) {
      if (!video.src) video.src = video.dataset.src!
    }

    function preloadNext() {
      if (connection?.saveData || document.hidden) return
      // Wait for visible clips to start before sharing their bandwidth.
      if ([...visible].some(video => video.paused || video.readyState < 3)) return
      const last = videos.findLastIndex(video => visible.has(video))
      if (last >= 0 && videos[last + 1]) load(videos[last + 1])
    }

    const playback = new IntersectionObserver(entries => {
      for (const entry of entries) {
        const video = entry.target as HTMLVideoElement
        if (entry.intersectionRatio >= 0.001) {
          visible.add(video)
          load(video)
          video.play().catch(() => { /* Keep the poster if autoplay is blocked. */ })
        } else {
          visible.delete(video)
          video.pause()
        }
      }
      preloadNext()
    }, { threshold: 0.001 })

    // Projects with introductory images can warm up their first clip while scrolling.
    const approach = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !connection?.saveData) {
        load(videos[0])
        approach.disconnect()
      }
    }, { rootMargin: '0px 0px 800px' })
    approach.observe(videos[0])
    for (const video of videos) {
      video.addEventListener('playing', preloadNext)
      playback.observe(video)
    }
    return () => {
      approach.disconnect()
      playback.disconnect()
      for (const video of videos) video.removeEventListener('playing', preloadNext)
    }
  }, [id])
  return ref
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
  'don-satur': 'Campaña Don Satur',
  daze: 'Daze Gin',
  guardianes: 'Nuestros Guardianes | Juego de mesa',
  mutantes: 'Mutantes | DiEd',
  herencia: 'Una Historia de Silencio',
}

function Detail({ project, query }: { project: Project; query: string }) {
  const { id, title, category } = project
  const media = projectMedia(id)
  const detailRef = useLoopVideos(id)
  const posterAlt = posterDescriptions[id]
  const singlePoster = posterAlt && media.length === 1
  const inset = ['daze', 'scholas', 'kantuta', 'herencia', 'snowball'].includes(id)
  const back = `./${query}#${id}`
  return (
    <main ref={detailRef} className={inset ? 'detail inset' : 'detail'} data-project={id}>
      <a className="close" href={back} aria-label="Volver a la galería">×</a>
      <header className={`project-header ${id}`}>
        <h1>{detailTitles[id] ?? title} <Arrow /></h1>
        <ul className="tools" aria-label="Programas">
          {project.tools.map(tool => (
            <li key={tool} data-tool={tool} title={programs[tool]} aria-label={programs[tool]}>
              {tool}
            </li>
          ))}
        </ul>
      </header>
      {!media.length && <article><img src={`./portadas/${id}.webp`} alt={title} /></article>}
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
        if (id === 'don-satur' && !video) return (
          <div key={src} className="don-art"><img src={src} alt="Campaña Mundialista de Don Satur para redes sociales" /></div>
        )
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
        const aspectRatio = loopLayouts[id]?.[index]
        if (!video) return <img key={src} style={{ aspectRatio }} src={src} alt={`${title} — ${category}`} />
        const label = `${title} — Video ${index + 1}`
        if (loopLayouts[id]) return (
          <video key={src} style={{ aspectRatio }} data-src={src} poster={poster}
            preload="auto" muted loop playsInline aria-label={label} />
        )
        return (
          <video key={src} src={src} poster={poster} playsInline preload="metadata" controls aria-label={label}>
            <a href={src}>Descargar video</a>
          </video>
        )
      })}
      {['scholas', 'kantuta', 'herencia'].includes(id) && (
        <div className="project-tags">
          <span>#</span>{project.filters.map(key => <span key={key}>{filters[key]}</span>)}
        </div>
      )}
      <a className="back" href={back}>↑ Volver a la galería</a>
    </main>
  )
}

export default function App() {
  useLayoutEffect(() => {
    document.getElementById(location.hash.slice(1))?.scrollIntoView()
  }, [])

  const params = new URLSearchParams(location.search)
  const [active, setActive] = useState(() =>
    filterRows.flat().find(key => key === params.get('filtro')) ?? null)
  const visible = active ? projects.filter(item => item.filters.includes(active)) : projects
  const query = active ? `?filtro=${active}` : ''
  function select(key: Filter | null) {
    setActive(key)
    history.replaceState(null, '', key ? `?filtro=${key}` : location.pathname)
  }

  const id = params.get('proyecto')
  const project = projects.find(item => item.id === id)
  if (project) return <><title>{project.title} | Portfolio</title><Detail project={project} query={visible.includes(project) ? query : ''} /></>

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
        <GalleryFilters active={active} select={select} />
      </header>
      <section id="galeria">
        <h2><img src="./galeria.webp" alt="Galería" /></h2>
        <div aria-live="polite" className="results">
          {active && <button onClick={() => select(null)}>{filters[active]} · {visible.length} × <span>Ver todos</span></button>}
        </div>
        <div className="grid">
          {visible.map(({ id, title, category }) => (
            <a className="card" key={id} id={id} href={`?proyecto=${id}${active ? '&filtro=' + active : ''}`}>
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
