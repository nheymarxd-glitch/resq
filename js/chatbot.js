// Chatbot ResQ.
// Opción 1: respuestas de las guías de ResQ, calculadas en el propio celular (sin servidor, sin costo, al instante).
// Opción 2: si RESQ_CONFIG.IA_URL tiene una dirección, pregunta a la IA a través del intermediario (carpeta ia/).
//           Si la IA no responde a tiempo, contesta la opción 1.
(function () {
  "use strict";
  var D = window.RESQ_DATOS, U = window.RESQ_UTIL, C = window.RESQ_CONFIG, el = U.el;

  // ------------------------------------------------------------------ Texto
  function normalizar(t) {
    var s = String(t || "").toLowerCase();
    if (s.normalize) s = s.normalize("NFD").replace(/[̀-ͯ]/g, "");
    return s.replace(/[^a-z0-9\s]/g, " ").replace(/\s+/g, " ").trim();
  }

  // Una clave con espacio busca la frase; «=palabra» busca la palabra exacta; si no, busca palabras que empiecen así.
  function tiene(texto, claves) {
    var conEspacios = " " + texto + " ";
    var palabras = texto.split(" ");
    for (var i = 0; i < claves.length; i++) {
      var c = claves[i];
      if (c.charAt(0) === "=") {
        if (palabras.indexOf(c.slice(1)) >= 0) return true;
      } else if (c.indexOf(" ") >= 0) {
        if (conEspacios.indexOf(" " + c) >= 0) return true;
      } else {
        for (var j = 0; j < palabras.length; j++) if (palabras[j].indexOf(c) === 0) return true;
      }
    }
    return false;
  }

  var TEMAS = [
    { id: "urgente", claves: ["atrapad", "herid", "sangr", "auxilio", "socorro", "ayudenme", "ayudame", "necesito ayuda", "ayuda urgente", "no puedo salir", "se cayo mi casa", "se derrumbo mi casa", "me estoy ahogando", "nos estamos ahogando"] },
    { id: "medico", claves: ["primeros auxilios", "quemadur", "fractur", "desmay", "hueso roto", "infarto", "convulsion"] },
    { id: "numeros", claves: ["numero", "telefon", "llamar", "llamo", "a quien llamo", "bomber", "policia", "samu", "ambulancia", "defensa civil", "indeci", "=105", "=116", "=106", "=115"] },
    { id: "mochila", claves: ["mochil", "=kit", "botiquin", "provision", "viveres", "que llevar", "que debo llevar", "que llevo", "que guardo", "que guardar", "linterna", "no perecible"] },
    { id: "tsunami", claves: ["tsunami", "maremoto", "ola gigante", "olas gigantes"] },
    { id: "vientos", claves: ["viento", "ventarron", "tornado", "huracan", "tormenta"] },
    { id: "deslizamientos", claves: ["desliz", "huaic", "huayc", "derrumb", "alud", "lodo", "quebrada", "grieta", "cerro"] },
    { id: "incendios", claves: ["incend", "fuego", "humo", "=quema", "=quemas", "=quemar", "=quemes", "=quemo", "quemando", "rastrojo", "llamas", "forestal", "chispa"] },
    { id: "inundaciones", claves: ["inund", "lluvi", "llueve", "llover", "desbord", "crecid", "aniego", "=rio", "=rios", "sube el agua", "agua sube", "fenomeno del nino", "nino costero"] },
    { id: "sismos", claves: ["sismo", "sismic", "temblor", "tiembl", "terremoto", "replica", "se mueve el piso", "se mueve todo"] },
    { id: "plan", claves: ["plan familiar", "plan de emergencia", "punto de reunion", "zona segura", "zonas seguras", "ruta de evacuacion", "rutas de evacuacion", "evacu", "simulacro"] }
  ];
  var DESASTRES = ["sismos", "inundaciones", "incendios", "deslizamientos"];

  var FASES = [
    { id: "despues", claves: ["despues", "ya paso", "paso el", "paso la", "luego del", "luego de la", "termino", "regres", "volver", "cuando pase", "cuando termine"] },
    { id: "antes", claves: ["antes", "prepar", "preven", "previo", "evit", "como me preparo", "que debo tener", "organiz", "no quemes", "no quemar"] },
    { id: "durante", claves: ["durante", "mientras", "ahora", "en este momento", "tiembla", "temblando", "esta lloviendo", "estoy en", "que hago si", "que hacer si", "que hago en", "que hacer en", "si hay", "me sorprende", "me agarra", "en caso de"] }
  ];
  var SALUDO = ["hola", "buenas", "buenos dias", "hey", "saludos", "que tal"];
  var GRACIAS = ["gracias", "grac", "genial", "chevere", "perfecto"];
  var AYUDA = ["ayuda", "que puedes", "que sabes", "temas", "menu", "opciones", "que haces", "quien eres"];
  var NOMBRE_FASE = { antes: "Antes", durante: "Durante", despues: "Después" };

  // ------------------------------------------------------------------ Respuestas (opción 1)
  function lista(items) {
    return el("ul", null, items.map(function (x) { return el("li", { text: x }); }));
  }
  function titulo(t) { return el("p", { class: "titulo-resp", text: t }); }
  // Línea con la fuente institucional del tema, con enlace al documento oficial.
  function fuenteNodo(id) {
    var f = D.fuentes[D.fuenteDe[id]];
    if (!f) return el("p", { class: "fuente", text: "Fuente: guía de ResQ." });
    return el("p", { class: "fuente" }, ["Fuente institucional: " + f.sigla + ", ",
      el("a", { href: f.url, target: "_blank", rel: "noopener", text: "«" + f.titulo + "»" }), "."]);
  }

  function chipsTemas() {
    return [
      { texto: "🌎 Sismos", accion: { tema: "sismos" } },
      { texto: "🌊 Inundaciones", accion: { tema: "inundaciones" } },
      { texto: "🔥 Incendios", accion: { tema: "incendios" } },
      { texto: "⛰️ Deslizamientos", accion: { tema: "deslizamientos" } },
      { texto: "🎒 Mochila", accion: { tema: "mochila" } },
      { texto: "🏠 Plan familiar", accion: { tema: "plan" } },
      { texto: "☎️ Números de emergencia", accion: { tema: "numeros" } }
    ];
  }

  function respuestaDesastre(id, fase) {
    var g = D.guias[id];
    var nodos = [titulo(g.icono + " " + g.nombre + " · " + NOMBRE_FASE[fase])];
    if (id === "deslizamientos" && fase === "antes") {
      nodos.push(el("p", { text: "Señales de alerta:" }));
      nodos.push(lista(g.senales));
      nodos.push(el("p", { text: "Medidas preventivas:" }));
    }
    nodos.push(lista(g[fase]));
    if (fase === "antes" && g.notaAntes) nodos.push(el("p", { class: "nota", text: g.notaAntes }));
    nodos.push(fuenteNodo(id));
    var chips = ["antes", "durante", "despues"].filter(function (f) { return f !== fase; }).map(function (f) {
      return { texto: "¿Y " + NOMBRE_FASE[f].toLowerCase() + "?", accion: { tema: id, fase: f } };
    });
    chips.push({ texto: "Ver la guía completa", enlace: "#guias/" + id });
    return { nodos: nodos, chips: chips };
  }

  function numerosNodo() {
    return el("ul", { class: "numeros" }, D.numeros.map(function (x) {
      return el("li", null, [el("a", { href: "tel:" + x.n, text: x.n }), " " + x.quien]);
    }));
  }

  function especial(id) {
    var r = construirEspecial(id);
    r.tipo = id;
    return r;
  }

  function construirEspecial(id) {
    switch (id) {
      case "urgente":
        return { nodos: [
          titulo("🚨 Si estás en peligro ahora, llama de inmediato:"),
          numerosNodo(),
          el("p", { text: "Mantén la calma, aléjate del peligro si puedes y sigue las indicaciones de los rescatistas." })
        ], chips: [] };
      case "medico":
        return { nodos: [
          titulo("🩺 No puedo dar indicaciones médicas."),
          el("p", { text: "Si alguien está herido, llama al 106 (SAMU) o al 116 (Bomberos) y sigue sus indicaciones." })
        ], chips: [{ texto: "☎️ Números de emergencia", accion: { tema: "numeros" } }] };
      case "numeros":
        return { nodos: [
          titulo("☎️ Números de emergencia en el Perú"),
          numerosNodo(),
          fuenteNodo("numeros")
        ], chips: [{ texto: "🏠 Plan familiar", accion: { tema: "plan" } }, { texto: "🎒 Mochila", accion: { tema: "mochila" } }] };
      case "mochila":
        return { nodos: [
          titulo("🎒 Mochila de emergencia"),
          lista(D.mochila.map(function (x) { return x.icono + " " + x.item; })),
          el("p", { class: "nota", text: "Revisa cada cierto tiempo que el agua y los alimentos no estén vencidos y que las pilas funcionen." }),
          fuenteNodo("mochila")
        ], chips: [{ texto: "Jugar «Arma tu mochila»", enlace: "#mochila" }, { texto: "🏠 Plan familiar", accion: { tema: "plan" } }] };
      case "plan":
        return { nodos: [titulo("🏠 Plan familiar de emergencia"), lista(D.planFamiliar), fuenteNodo("plan")],
          chips: [{ texto: "🎒 Mochila", accion: { tema: "mochila" } }, { texto: "☎️ Números de emergencia", accion: { tema: "numeros" } }] };
      case "vientos":
        return { nodos: [titulo("🌬️ Vientos fuertes y tormentas"), lista(D.vientos),
          el("p", { class: "fuente", text: "Recomendación general: este tema no está en la web de ResQ." })], chips: chipsTemas().slice(0, 4) };
      case "tsunami":
        return { nodos: [titulo("🌊 Tsunamis"), lista(D.tsunami)], chips: [{ texto: "🌎 Sismos", accion: { tema: "sismos" } }] };
      case "saludo":
        return { nodos: [el("p", { text: "¡Hola! Soy ResQ, tu asistente para prepararte ante desastres naturales. ¿Sobre qué quieres saber? Puedes escribir tu pregunta o elegir un tema." })], chips: chipsTemas() };
      case "gracias":
        return { nodos: [el("p", { text: "¡De nada! Prepararte antes es la mejor forma de protegerte. ¿Quieres saber algo más?" })], chips: chipsTemas() };
      case "temas":
        return { nodos: [el("p", { text: "Puedo ayudarte con estos temas. Pregúntame, por ejemplo: «¿Qué hago durante un sismo?» o «¿Qué llevo en la mochila?»." })], chips: chipsTemas() };
      default:
        return { nodos: [el("p", { text: "Solo puedo ayudarte con desastres naturales: sismos, inundaciones, incendios forestales, deslizamientos, la mochila de emergencia, el plan familiar y los números de emergencia. Elige un tema o escribe tu pregunta de otra forma." })], chips: chipsTemas() };
    }
  }

  var estado = { ultimoTema: null };

  function porAccion(accion) {
    if (DESASTRES.indexOf(accion.tema) >= 0) {
      estado.ultimoTema = accion.tema;
      return [respuestaDesastre(accion.tema, accion.fase || "durante")];
    }
    return [especial(accion.tema)];
  }

  // Devuelve una lista de respuestas (cada una es una burbuja).
  function responderLocal(texto) {
    var n = normalizar(texto);
    if (!n) return [especial("temas")];
    var encontrados = TEMAS.filter(function (t) { return tiene(n, t.claves); }).map(function (t) { return t.id; });
    var fase = null;
    for (var i = 0; i < FASES.length; i++) { if (tiene(n, FASES[i].claves)) { fase = FASES[i].id; break; } }
    var desastres = encontrados.filter(function (id) { return DESASTRES.indexOf(id) >= 0; });
    var resps = [];

    if (encontrados.indexOf("urgente") >= 0) resps.push(especial("urgente"));
    if (encontrados.indexOf("medico") >= 0) resps.push(especial("medico"));

    function chipsDe(lista) {
      return lista.map(function (d) { return { texto: D.guias[d].icono + " " + D.guias[d].nombre, accion: { tema: d, fase: fase || "durante" } }; });
    }

    if (encontrados.indexOf("numeros") >= 0) {
      var r1 = especial("numeros"); r1.chips = chipsDe(desastres).concat(r1.chips); resps.push(r1);
    } else if (encontrados.indexOf("mochila") >= 0) {
      var r2 = especial("mochila"); r2.chips = chipsDe(desastres).concat(r2.chips); resps.push(r2);
    } else if (desastres.length) {
      estado.ultimoTema = desastres[0];
      var r3 = respuestaDesastre(desastres[0], fase || "durante");
      desastres.slice(1).forEach(function (d) {
        r3.chips.unshift({ texto: "También: " + D.guias[d].nombre, accion: { tema: d, fase: fase || "durante" } });
      });
      resps.push(r3);
    } else if (encontrados.indexOf("tsunami") >= 0) {
      resps.push(especial("tsunami"));
    } else if (encontrados.indexOf("vientos") >= 0) {
      resps.push(especial("vientos"));
    } else if (encontrados.indexOf("plan") >= 0) {
      resps.push(especial("plan"));
    }

    if (!resps.length) {
      if (fase && estado.ultimoTema) resps.push(respuestaDesastre(estado.ultimoTema, fase));
      else if (tiene(n, GRACIAS)) resps.push(especial("gracias"));
      else if (tiene(n, SALUDO) && n.split(" ").length <= 4) resps.push(especial("saludo"));
      else if (tiene(n, AYUDA)) resps.push(especial("temas"));
      else resps.push(especial("fuera"));
    }
    return resps;
  }

  // ------------------------------------------------------------------ Opción 2: IA
  function iaConfigurada() { return !!(C.IA_URL && /^https?:\/\//.test(C.IA_URL)); }

  function preguntarIA(texto, historial) {
    var ctrl = typeof AbortController !== "undefined" ? new AbortController() : null;
    var reloj = setTimeout(function () { if (ctrl) ctrl.abort(); }, C.IA_TIEMPO_MAX || 9000);
    return fetch(C.IA_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ mensaje: texto, historial: historial }),
      signal: ctrl ? ctrl.signal : undefined
    }).then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    }).then(function (d) {
      clearTimeout(reloj);
      if (!d || typeof d.respuesta !== "string" || !d.respuesta.trim()) throw new Error("respuesta vacía");
      return d.respuesta.trim();
    }, function (e) { clearTimeout(reloj); throw e; });
  }

  // Convierte el texto de la IA en párrafos y viñetas, sin interpretar HTML.
  function nodosDeTexto(texto) {
    var nodos = [], ul = null;
    texto.replace(/\*\*/g, "").split(/\r?\n/).forEach(function (linea) {
      var l = linea.trim();
      if (!l) { ul = null; return; }
      var m = l.match(/^(?:[-*•]|\d+[.)])\s+(.*)$/);
      if (m) {
        if (!ul) { ul = el("ul"); nodos.push(ul); }
        ul.appendChild(el("li", { text: m[1] }));
      } else {
        ul = null;
        nodos.push(el("p", { text: l }));
      }
    });
    return nodos;
  }

  // ------------------------------------------------------------------ Pantalla del chat
  function montar(cont) {
    var hayIA = iaConfigurada();
    var iaActiva = hayIA && U.Almacen.leer("resq_ia_activa", true);
    var historial = [];

    var mensajes = el("div", { class: "chat-mensajes", role: "log", "aria-live": "polite", "aria-label": "Conversación con ResQ" });
    var entrada = el("input", { type: "text", class: "chat-entrada", maxlength: "300", placeholder: "Escribe tu pregunta…", "aria-label": "Escribe tu pregunta", autocomplete: "off" });
    var enviar = el("button", { type: "submit", class: "boton chat-enviar", text: "Enviar" });
    var form = el("form", { class: "chat-form" }, [entrada, enviar]);
    var modo = el("p", { class: "chat-modo" });

    function pintarModo() {
      modo.textContent = "";
      if (!hayIA) { modo.textContent = "Responde con las guías de ResQ. Funciona sin servidor y al instante."; return; }
      var casilla = el("input", { type: "checkbox", id: "iaActiva", onchange: function () {
        iaActiva = casilla.checked; U.Almacen.guardar("resq_ia_activa", iaActiva); pintarModo();
      } });
      casilla.checked = !!iaActiva;
      modo.appendChild(casilla);
      modo.appendChild(el("label", { for: "iaActiva", text: " Usar IA (en prueba)" }));
      if (iaActiva) modo.appendChild(el("span", { class: "aviso-ia", text: " Tus preguntas se envían a un servicio de IA externo: no escribas nombres, direcciones ni otros datos personales." }));
    }

    function bajar() { mensajes.scrollTop = mensajes.scrollHeight; }
    function burbujaUsuario(t) { mensajes.appendChild(el("div", { class: "burbuja usuario", text: t })); bajar(); }
    function chipsNodo(chips) {
      return el("div", { class: "chips" }, chips.map(function (c) {
        if (c.enlace) return el("a", { class: "chip", href: c.enlace, text: c.texto });
        return el("button", { type: "button", class: "chip", text: c.texto, onclick: function () { elegirChip(c); } });
      }));
    }
    function burbujaBot(resp, extraClase) {
      mensajes.appendChild(el("div", { class: "burbuja bot" + (extraClase ? " " + extraClase : "") }, resp.nodos));
      if (resp.chips && resp.chips.length) mensajes.appendChild(chipsNodo(resp.chips));
      bajar();
    }
    function escribiendo() {
      var e = el("div", { class: "burbuja bot escribiendo", text: "ResQ está escribiendo…" });
      mensajes.appendChild(e); bajar();
      return function () { if (e.parentNode) e.parentNode.removeChild(e); };
    }
    function mostrarLocal(resps, nota) {
      resps.forEach(function (r, i) {
        if (nota && i === 0) r.nodos.push(el("p", { class: "nota", text: nota }));
        burbujaBot(r);
      });
    }
    function elegirChip(c) {
      burbujaUsuario(c.texto);
      var quitar = escribiendo();
      setTimeout(function () { quitar(); mostrarLocal(porAccion(c.accion)); }, 350);
    }

    function enviarTexto(t) {
      t = String(t || "").trim();
      if (!t) return;
      burbujaUsuario(t);
      entrada.value = "";
      var locales = responderLocal(t);
      if (iaActiva) {
        // Si hay peligro, primero los números de emergencia, sin esperar a la IA.
        var urgente = locales.filter(function (r) { return r.tipo === "urgente" || r.tipo === "medico"; });
        urgente.forEach(function (r) { burbujaBot(r); });
        var quitar = escribiendo();
        enviar.disabled = true;
        preguntarIA(t, historial.slice(-6)).then(function (resp) {
          quitar();
          var nodos = nodosDeTexto(resp);
          nodos.push(el("p", { class: "fuente", text: "Respuesta generada con IA. Compárala con las guías de ResQ." }));
          burbujaBot({ nodos: nodos, chips: chipsTemas().slice(0, 4) }, "ia");
          historial.push({ rol: "usuario", texto: t }, { rol: "asistente", texto: resp });
        }, function () {
          quitar();
          mostrarLocal(locales.filter(function (r) { return urgente.indexOf(r) < 0; }), "La IA no respondió a tiempo; esta respuesta sale de las guías de ResQ.");
        }).then(function () { enviar.disabled = false; entrada.focus(); });
      } else {
        var quitar2 = escribiendo();
        setTimeout(function () { quitar2(); mostrarLocal(locales); }, 350);
      }
    }

    form.addEventListener("submit", function (e) { e.preventDefault(); enviarTexto(entrada.value); });

    cont.appendChild(el("div", { class: "cabecera-juego" }, [
      el("h2", { text: "💬 Chatbot ResQ" }),
      el("p", { class: "sub", text: "Pregunta qué hacer antes, durante o después de un desastre natural." })
    ]));
    cont.appendChild(el("div", { class: "tarjeta chat" }, [mensajes, form, modo]));
    pintarModo();
    burbujaBot(especial("saludo"));
  }

  window.RESQ_CHAT = { montar: montar, responderLocal: responderLocal, normalizar: normalizar, porAccion: porAccion, nodosDeTexto: nodosDeTexto };
})();
