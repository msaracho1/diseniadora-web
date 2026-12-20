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

export const details = import.meta.glob<string>('./proyectos/*.{png,jpg,jpeg,webp}', {
  eager: true, query: '?url', import: 'default',
})
