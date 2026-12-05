// script.js — YA ESTÁ LISTO. Hoy NO lo cambiamos (la próxima clase lo entendemos y lo escribimos).
// Revisa TODAS las preguntas que existan: si agregas pregunta 2, 3, 4… las cuenta solo.
// Reglas para que funcione: ids seguidos (pregunta1, pregunta2…), 3 respuestas por pregunta
// (p1-r1, p1-r2, p1-r3) y la buena con class="correcta".

// ¿Cuántas preguntas hay?
const totalPreguntas = document.querySelectorAll('.contenido').length;

document.getElementById('revisar').addEventListener('click', function () {
  let aciertos = 0;

  for (let i = 1; i <= totalPreguntas; i++) {
    const tarjeta = document.getElementById('pregunta' + i);
    tarjeta.classList.remove('bien', 'mal');
    tarjeta.classList.add('mal');                  // empieza en rojo…

    for (let j = 1; j <= 3; j++) {
      const opcion = document.getElementById('p' + i + '-r' + j);
      // …y se pone verde si la opción marcada es la correcta
      if (opcion.checked && opcion.classList.contains('correcta')) {
        aciertos++;
        tarjeta.classList.remove('mal');
        tarjeta.classList.add('bien');
      }
    }
  }

  let mensaje = 'Aciertos: ' + aciertos + '/' + totalPreguntas;
  if (aciertos === totalPreguntas) {
    mensaje = mensaje + ' 🏆 ¡Perfecto!';
  }
  document.getElementById('puntaje').textContent = mensaje;
});
