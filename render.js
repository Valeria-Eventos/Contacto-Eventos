/* RENDERIZADO Y ANIMACIONES DE VALERIA EVENTOS */

document.addEventListener('DOMContentLoaded', () => {
  // La página ya terminó de construir su contenido.
  document.body.classList.add('pagina-lista');

  // Animar elementos cuando aparecen en pantalla.
  const elementos = document.querySelectorAll('.aparece');

  if ('IntersectionObserver' in window) {
    const observador = new IntersectionObserver((entradas, observer) => {
      entradas.forEach(entrada => {
        if (entrada.isIntersecting) {
          entrada.target.classList.add('visible');
          observer.unobserve(entrada.target);
        }
      });
    }, {
      threshold: 0.12
    });

    elementos.forEach(elemento => observador.observe(elemento));
  } else {
    // Compatibilidad con navegadores antiguos.
    elementos.forEach(elemento => elemento.classList.add('visible'));
  }

  // Mostrar los elementos que ya están visibles al abrir la página.
  elementos.forEach(elemento => {
    const posicion = elemento.getBoundingClientRect();

    if (posicion.top < window.innerHeight) {
      elemento.classList.add('visible');
    }
  });

  // Evitar que enlaces vacíos manden al inicio de la página.
  document.querySelectorAll('a[href="#"]').forEach(enlace => {
    enlace.addEventListener('click', evento => evento.preventDefault());
  });
});