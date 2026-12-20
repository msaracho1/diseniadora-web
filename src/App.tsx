import { useLayoutEffect } from "react"
import '@fontsource-variable/montserrat'
import { details, projects } from './projects'

type Project = typeof projects[number]

function Detail({ project }: { project: Project }) {
  const { id, title, category } = project
  const image = Object.entries(details).find(([path]) => path.startsWith(`./proyectos/${id}.`))?.[1]
  return (
    <main className="detail">
      <a className="close" href={`./#${id}`} aria-label="Volver a la galería">×</a>
      {image ? <img src={image} alt={`${title} — ${category}`} /> : (
        <article>
          <h1>{title} ↘</h1>
          <p>{category}</p>
          <img src={`./portadas/${id}.webp`} alt={title} />
        </article>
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
      <title>Portfolio 2026</title>
      <header>
        <h1><img src="./portfolio.webp" alt="Portfolio 2026" /></h1>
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
