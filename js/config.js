// Configuración de la app ResQ. Solo hay que cambiar estos valores.
window.RESQ_CONFIG = {
  // Enlace de la página web de ResQ en Canva. Aparece como botón «Ir a la web de ResQ».
  // Ejemplo: "https://resq.my.canva.site/". Si está vacío, el botón no se muestra.
  WEB_RESQ_URL: "https://okixd.my.canva.site/resq",

  // Opción 2 del chatbot (inteligencia artificial). Dirección del intermediario publicado en Cloudflare Workers.
  // Ejemplo: "https://resq-ia.tu-usuario.workers.dev". Si está vacío, el chatbot usa solo la opción 1
  // (respuestas de las guías de ResQ), que funciona sin internet extra y sin costo.
  IA_URL: "",

  // Tiempo máximo de espera de la IA, en milisegundos. Si se pasa, responde la opción 1.
  IA_TIEMPO_MAX: 9000,

  // Porcentaje que se considera aprobado en el quiz (hipótesis H5 del portafolio).
  META_QUIZ: 70,

  // Cantidad de preguntas por partida del quiz cuando se juega con todos los temas.
  PREGUNTAS_POR_PARTIDA: 10
};
