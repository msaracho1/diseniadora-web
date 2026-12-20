export const filters = {
  graphic: 'Diseño Gráfico', ux: 'UX/UI', illustration: 'Ilustración',
  identity: 'Identidad Visual', social: 'Redes Sociales', prototype: 'Prototipado',
  type: 'Tipografía', web: 'Diseño Web', animation: 'Animación',
  editing: 'Edición de Video', ads: 'Diseño Publicitario', packaging: 'Packaging',
}

export const programs = {
  Ae: 'After Effects', Ps: 'Photoshop', Ai: 'Illustrator',
  Id: 'InDesign', Pr: 'Premiere Pro', Figma: 'Figma',
}

export type Filter = keyof typeof filters
export type Project = {
  id: string
  title: string
  category: string
  tools: (keyof typeof programs)[]
  filters: Filter[]
}

export const projects: Project[] = [
  { id: 'much-music', title: 'Much Music', category: 'Diseño de Identidad',
    tools: ['Ae', 'Ps', 'Ai'], filters: ['graphic', 'identity', 'animation', 'editing'] },
  { id: 'guardianes', title: 'Nuestros Guardianes', category: 'Juego de mesa Infantil',
    tools: ['Ai', 'Ps'], filters: ['graphic', 'illustration', 'identity', 'packaging'] },
  { id: 'potencia-bernarda', title: 'Potencia Bernarda', category: 'Diseño de Identidad',
    tools: ['Ai', 'Ps', 'Figma'], filters: ['graphic', 'identity', 'social', 'ads', 'ux', 'prototype'] },
  { id: 'don-satur', title: 'Don Satur', category: 'Redes Sociales',
    tools: ['Ae', 'Ps', 'Ai'], filters: ['graphic', 'social', 'ads', 'animation'] },
  { id: 'sombra', title: 'Sombra Sushi', category: 'Redes Sociales',
    tools: ['Ae', 'Ps', 'Ai'], filters: ['graphic', 'social', 'ads', 'animation'] },
  { id: 'raid', title: 'Raid Stream', category: 'Identidad y stream packs',
    tools: ['Ae', 'Ps', 'Ai'], filters: ['graphic', 'identity', 'animation'] },
  { id: 'mutantes', title: 'Mutantes', category: 'Diseño Editorial',
    tools: ['Id', 'Ps', 'Ai'], filters: ['graphic', 'type'] },
  { id: 'destellos', title: 'Destellos de Belleza', category: 'Diseño Editorial',
    tools: ['Id', 'Ps'], filters: ['graphic', 'type'] },
  { id: 'marina', title: 'Colección Marina Yuszczuk', category: 'Diseño Editorial',
    tools: ['Id', 'Ps'], filters: ['graphic', 'type'] },
  { id: 'recursive', title: 'Recursive Type', category: 'Motion Graphic',
    tools: ['Ai', 'Ae'], filters: ['type', 'animation'] },
  { id: 'herencia', title: 'Herencia', category: 'Diseño de interfaz',
    tools: ['Figma', 'Ps', 'Ai'], filters: ['ux', 'prototype', 'web'] },
  { id: 'daze', title: 'Daze Gin Tonic', category: 'Identidad visual',
    tools: ['Ai', 'Ps'], filters: ['graphic', 'identity', 'packaging'] },
  { id: 'scholas', title: 'Scholas Ocurrentes', category: 'Campaña en Redes Sociales',
    tools: ['Ps', 'Ai'], filters: ['graphic', 'social', 'ads'] },
  { id: 'snowball', title: 'Snowball', category: 'Redes Sociales',
    tools: ['Ps', 'Ai'], filters: ['graphic', 'social', 'ads'] },
  { id: 'kantuta', title: 'Kantuta', category: 'Identidad y Redes Sociales',
    tools: ['Ps', 'Ai'], filters: ['graphic', 'identity', 'social'] },
  { id: 'melies', title: 'Precursores Georges Méliès', category: 'Animación y Edición',
    tools: ['Ae', 'Ps', 'Pr'], filters: ['animation', 'editing'] },
  { id: 'white-chicks', title: 'White Chicks', category: 'Animación e Ilustración',
    tools: ['Ae', 'Ai', 'Ps'], filters: ['animation', 'illustration', 'editing'] },
  { id: 'expediente-marta', title: 'Expediente Marta', category: 'Animación e Ilustración',
    tools: ['Ae', 'Ai', 'Ps'], filters: ['animation', 'illustration', 'editing'] },
]

const files = import.meta.glob<string>('./proyectos/*.{png,jpg,jpeg,webp,mp4,webm}', {
  eager: true, query: '?url', import: 'default',
})

export function projectMedia(id: string) {
  return Object.entries(files)
    .flatMap(([path, src]) => {
      const match = path.match(/^\.\/proyectos\/(.+?)(?:\.(\d+))?\.(\w+)$/)
      if (!match || match[1] !== id) return []
      const video = ['mp4', 'webm'].includes(match[3])
      const poster = video ? files[path.replace(/\.\w+$/, '.poster.jpg')] : undefined
      return [{ src, video, poster, order: Number(match[2] ?? 0) }]
    })
    .sort((a, b) => a.order - b.order || Number(a.video) - Number(b.video))
}
