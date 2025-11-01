// Noticias que aparecerán en la página
const noticias = [
  {
    titulo: "Famantemx lanza nuevo estudio de grabación",
    descripcion: "La marca sigue creciendo en el movimiento urbano con un espacio profesional para artistas emergentes.",
    imagen: "https://via.placeholder.com/600x400?text=Estudio+Famantemx"
  },
  {
    titulo: "Nuevo video musical de Haziel Fonseca rompe tendencias",
    descripcion: "El artista lanza su más reciente video oficial, demostrando por qué es una de las promesas más fuertes del género.",
    imagen: "https://via.placeholder.com/600x400?text=Haziel+Fonseca"
  },
  {
    titulo: "Evento exclusivo reúne a las nuevas caras del movimiento",
    descripcion: "Famantemx organiza una noche de entretenimiento, música y cultura urbana para celebrar el talento nacional.",
    imagen: "https://via.placeholder.com/600x400?text=Evento+Famantemx"
  }
];

// Cargar las noticias en la página
const container = document.getElementById('noticias-container');

noticias.forEach(noticia => {
  const div = document.createElement('div');
  div.classList.add('noticia');
  div.innerHTML = `
    <img src="${noticia.imagen}" alt="${noticia.titulo}">
    <h2>${noticia.titulo}</h2>
    <p>${noticia.descripcion}</p>
  `;
  container.appendChild(div);
});
