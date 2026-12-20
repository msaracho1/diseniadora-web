export const projects = [
  ['much-music', 'Much Music', 'Diseño de Identidad'],
  ['guardianes', 'Nuestros Guardianes', 'Juego de mesa Infantil'],
  ['potencia-bernarda', 'Potencia Bernarda', 'Diseño de Identidad'],
  ['don-satur', 'Don Satur', 'Redes Sociales'],
  ['sombra', 'Sombra Sushi', 'Redes Sociales'],
  ['raid', 'Raid Stream', 'Identidad y stream packs'],
  ['mutantes', 'Mutantes', 'Diseño Editorial'],
  ['destellos', 'Destellos de Belleza', 'Diseño Editorial'],
  ['marina', 'Colección Marina Yuszczuk', 'Diseño Editorial'],
  ['recursive', 'Recursive Type', 'Motion Graphic'],
  ['herencia', 'Herencia', 'Diseño de interfaz'],
  ['daze', 'Daze Gin Tonic', 'Identidad visual'],
  ['scholas', 'Scholas Ocurrentes', 'Campaña en Redes Sociales'],
  ['snowball', 'Snowball', 'Redes Sociales'],
  ['kantuta', 'Kantuta', 'Identidad y Redes Sociales'],
  ['melies', 'Precursores Georges Méliès', 'Animación y Edición'],
  ['white-chicks', 'White Chicks', 'Animación e Ilustración'],
  ['expediente-marta', 'Expediente Marta', 'Animación e Ilustración'],
].map(([id, title, category]) => ({ id, title, category }))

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
