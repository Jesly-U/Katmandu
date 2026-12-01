/* ============================================================
EVALUACIÓN · Katmandú
   ============================================================ */

// --- 1. Respuestas correctas (una por pregunta) ---
const RESPUESTAS_CORRECTAS = {
  pregunta1: 'b',   // Katmandú
  pregunta2: 'c',   // El Himalaya
  pregunta3: 'b',   // Hinduismo y budismo
  pregunta4: 'a',   // Thamel
  pregunta5: 'c',   // Momos
};

// --- 2. Referencias al DOM ---
const form     = document.getElementById('formulario-evaluacion');
const resultado = document.getElementById('resultado');

// --- 3. Escuchar el envío del formulario ---
form.addEventListener('submit', function (evento) {

  // Evita que el formulario recargue la página
  evento.preventDefault();

  // 4. Recoger las respuestas marcadas
  const respuestasUsuario = {
    pregunta1: obtenerRespuesta('pregunta1'),
    pregunta2: obtenerRespuesta('pregunta2'),
    pregunta3: obtenerRespuesta('pregunta3'),
    pregunta4: obtenerRespuesta('pregunta4'),
    pregunta5: obtenerRespuesta('pregunta5'),
  };

  // 5. Comprobar que TODAS las preguntas estén contestadas
  const sinResponder = Object.entries(respuestasUsuario)
    .filter(([, valor]) => valor === null)
    .map(([clave]) => clave.replace('pregunta', ''));   

  if (sinResponder.length > 0) {
    mostrarResultado(
      `⚠️ Te faltan ${sinResponder.length} pregunta(s) por responder: ${sinResponder.join(', ')}.`,
      'error'
    );
    return;
  }

  // 6. Calcular aciertos y errores
  let aciertos = 0;
  const detalleErrores = [];

  Object.keys(RESPUESTAS_CORRECTAS).forEach((pregunta) => {
    if (respuestasUsuario[pregunta] === RESPUESTAS_CORRECTAS[pregunta]) {
      aciertos++;
    } else {
      detalleErrores.push(pregunta.replace('pregunta', ''));
    }
  });

  // 7. Construir mensaje final
  const total = Object.keys(RESPUESTAS_CORRECTAS).length;
  const porcentaje = Math.round((aciertos / total) * 100);

  let mensaje = `🎯 Acertaste ${aciertos} de ${total} (${porcentaje}%).`;

  if (aciertos === total) {
    mensaje += ' ¡Perfecto! Eres un experto en Katmandú 🏔️';
  } else if (aciertos >= 3) {
    mensaje += ' ¡Buen trabajo! 👏';
  } else {
    mensaje += ' Sigue practicando, vuelve a leer el contenido 📚';
  }

  if (detalleErrores.length > 0) {
    mensaje += ` Fallaste en la(s) pregunta(s): ${detalleErrores.join(', ')}.`;
  }

  // 8. Mostrar resultado con la clase correcta
  mostrarResultado(mensaje, aciertos >= 3 ? 'ok' : 'error');

  // 9. Scroll suave al resultado (por si el usuario está abajo)
  resultado.scrollIntoView({ behavior: 'smooth', block: 'center' });

  const resultado = document.getElementById('resultado');
  resultado.textContent = `Acertaste ${aciertos} de 5`;
  resultado.classList.remove('ok', 'error');  
  resultado.classList.add(aciertos >= 3 ? 'ok' : 'error');
});


/* ============================================================
    FUNCIONES AUXILIARES
   ============================================================ */


function obtenerRespuesta(nombrePregunta) {
  const marcado = document.querySelector(`input[name="${nombrePregunta}"]:checked`);
  return marcado ? marcado.value : null;
}

function mostrarResultado(texto, tipo) {
  resultado.textContent = texto;
  resultado.classList.remove('ok', 'error');   
  resultado.classList.add(tipo);
}