// Navegación de la app ResQ: inicio, juegos, chatbot, guías y progreso.
// Cada pantalla tiene su dirección (#quiz, #chat, #guias/sismos…), así la web puede enlazar directo a una.
(function () {
  "use strict";
  var U = window.RESQ_UTIL, D = window.RESQ_DATOS, C = window.RESQ_CONFIG, J = window.RESQ_JUEGOS, el = U.el;
  var vista = document.getElementById("vista");
  var btnVolver = document.getElementById("btnVolver");

  function limpiar() { while (vista.firstChild) vista.removeChild(vista.firstChild); }
  function telefonos() {
    return el("p", { class: "telefonos" }, [el("strong", { text: "Emergencias: " })].concat(
      D.numeros.map(function (x, i) {
        return el("span", null, [i ? " · " : "", el("a", { href: "tel:" + x.n, text: x.n }), " " + x.quien.replace(/ \(.*\)/, "")]);
      })
    ));
  }

  // ------------------------------------------------------------------ Inicio
  var TILES = [
    { h: "#quiz", t: "Quiz", s: "Responde situaciones reales" },
    { h: "#mochila", t: "Arma tu mochila", s: "Contra el reloj" },
    { h: "#fases", t: "¿Antes, durante o después?", s: "Decide cuándo se hace" },
    { h: "#vf", t: "Verdadero o falso", s: "60 segundos" },
    { h: "#memoria", t: "Memoria", s: "Encuentra las parejas" },
    { h: "#chat", t: "Chatbot ResQ", s: "Pregunta qué hacer" },
    { h: "#guias", t: "Guías rápidas", s: "Antes, durante y después" },
    { h: "#progreso", t: "Mi progreso", s: "Tus puntajes" },
    { h: "#pro", t: "ResQ Pro", s: "Precio: US$ 3" },
    { h: "#quiz/pro", t: "Quiz Pro", s: "Función Pro" },
    { h: "#ubicacion", t: "Mi ubicación", s: "Función Pro" },
    { h: "#cuenta", t: "Mi cuenta", s: "Registro e inicio de sesión" }
  ];

  function inicio() {
    vista.appendChild(el("section", { class: "portada" }, [
      el("img", { src: "img/logo.png", alt: "Logo de ResQ San Martín", width: "120", height: "120" }),
      el("h2", { text: "Prepárate. Protégete. Actúa." }),
      el("p", { text: "Aprende qué hacer ante sismos, inundaciones, incendios forestales y deslizamientos jugando y preguntando." })
    ]));
    if (C.WEB_RESQ_URL) {
      vista.appendChild(el("a", { class: "boton boton-web", href: C.WEB_RESQ_URL, target: "_blank", rel: "noopener" }, [
        el("span", { text: "Infórmate más" }),
        el("small", { class: "boton-web-sub", text: "Guías completas en la página web de ResQ" })
      ]));
    }
    vista.appendChild(el("nav", { class: "mosaico", "aria-label": "Secciones de la app" }, TILES.map(function (t) {
      return el("a", { class: "tile", href: t.h }, [el("span", { class: "tile-titulo", text: t.t }), el("span", { class: "tile-sub", text: t.s })]);
    })));
    vista.appendChild(telefonos());
  }

  // ------------------------------------------------------------------ Guías
  var GUIAS_EXTRA = {
    mochila: { nombre: "Mochila de emergencia" },
    plan: { nombre: "Plan familiar" },
    numeros: { nombre: "Números de emergencia" }
  };

  // Tarjeta con la fuente institucional de una guía.
  function fuenteInstitucional(id) {
    var f = D.fuentes[D.fuenteDe[id]];
    if (!f) return null;
    return el("div", { class: "tarjeta fuente-inst" }, [
      el("h3", { text: "Fuente institucional" }),
      el("p", { class: "fuente-inst-nombre", text: f.institucion }),
      el("p", { text: "«" + f.titulo + "»" + (f.detalle ? " (" + f.detalle + ")." : ".") }),
      id === "numeros" ? null : el("p", { class: "nota", text: "Las recomendaciones principales de esta guía coinciden con esta fuente oficial." }),
      el("a", { class: "boton boton-sec", href: f.url, target: "_blank", rel: "noopener", text: "Ver la fuente oficial" })
    ]);
  }

  // Indicaciones ampliadas de ResQ Pro: completas si el plan es Pro, bloqueadas si no.
  function proGuia(id) {
    var C2 = window.RESQ_CUENTAS, g = D.guiasPro[id];
    if (!g) return null;
    if (!C2.esPro()) return C2.bloqueo("Indicaciones ampliadas", "Paso a paso más detallado de esta guía, sacado de los documentos del IGP, INDECI y Minedu.");
    var NOM = { antes: "Antes", durante: "Durante", despues: "Después" };
    var nodos = [el("span", { class: "insignia-pro", text: "Pro" }), el("h3", { text: "Indicaciones ampliadas" })];
    ["antes", "durante", "despues"].forEach(function (f) {
      if (!g[f]) return;
      nodos.push(el("h4", { text: NOM[f] }));
      nodos.push(el("ul", null, g[f].map(function (x) { return el("li", { text: x }); })));
    });
    return el("div", { class: "tarjeta pro-guia" }, nodos);
  }

  function guias(id) {
    if (!id || (!D.guias[id] && !GUIAS_EXTRA[id])) {
      vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Guías rápidas" }), el("p", { class: "sub", text: "Qué hacer antes, durante y después, con la fuente oficial de cada tema (IGP, INDECI y Minedu)." })]));
      var items = Object.keys(D.guias).map(function (k) { return { k: k, g: D.guias[k] }; })
        .concat(Object.keys(GUIAS_EXTRA).map(function (k) { return { k: k, g: GUIAS_EXTRA[k] }; }));
      vista.appendChild(el("nav", { class: "mosaico" }, items.map(function (x) {
        return el("a", { class: "tile", href: "#guias/" + x.k }, [el("span", { class: "tile-titulo", text: x.g.nombre })]);
      })));
      if (C.WEB_RESQ_URL) vista.appendChild(el("a", { class: "boton boton-web", href: C.WEB_RESQ_URL, target: "_blank", rel: "noopener", text: "Ver la web completa de ResQ" }));
      return;
    }
    function lista(xs) { return el("ul", null, xs.map(function (x) { return el("li", { text: x }); })); }
    var cont;
    if (D.guias[id]) {
      var g = D.guias[id];
      vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: g.nombre })]));
      if (g.senales) vista.appendChild(el("div", { class: "tarjeta fase-antes" }, [el("h3", { text: "Señales de alerta" }), lista(g.senales)]));
      [["antes", "Antes: prepárate"], ["durante", "Durante: protégete"], ["despues", "Después: actúa con precaución"]].forEach(function (f) {
        var t = el("div", { class: "tarjeta fase-" + f[0] }, [el("h3", { text: f[1] }), lista(g[f[0]])]);
        if (f[0] === "antes" && g.notaAntes) t.appendChild(el("p", { class: "nota", text: g.notaAntes }));
        vista.appendChild(t);
      });
      vista.appendChild(proGuia(id));
      cont = el("div", { class: "tarjeta" }, [
        el("a", { class: "boton", href: "#quiz/" + id, text: "Jugar el quiz de este tema" }),
        el("a", { class: "boton boton-sec", href: "#chat", text: "Preguntar al chatbot" })
      ]);
    } else if (id === "mochila") {
      vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Mochila de emergencia" })]));
      vista.appendChild(el("div", { class: "tarjeta" }, [lista(D.mochila.map(function (x) { return x.item; })),
        el("p", { class: "nota", text: "Revisa cada cierto tiempo que el agua y los alimentos no estén vencidos y que las pilas funcionen." })]));
      cont = el("div", { class: "tarjeta" }, [el("a", { class: "boton", href: "#mochila", text: "Jugar «Arma tu mochila»" })]);
    } else if (id === "plan") {
      vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Plan familiar de emergencia" })]));
      vista.appendChild(el("div", { class: "tarjeta" }, [lista(D.planFamiliar)]));
    } else {
      vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Números de emergencia" })]));
      vista.appendChild(el("div", { class: "tarjeta" }, [
        el("ul", { class: "numeros" }, D.numeros.map(function (x) { return el("li", null, [el("a", { href: "tel:" + x.n, text: x.n }), " " + x.quien]); }))
      ]));
    }
    var fi = fuenteInstitucional(id);
    if (fi) vista.appendChild(fi);
    if (cont) vista.appendChild(cont);
    vista.appendChild(el("a", { class: "boton boton-sec", href: "#guias", text: "Volver a todas las guías" }));
  }

  // ------------------------------------------------------------------ Progreso
  var NOMBRES = { quiz: "Quiz", mochila: "Arma tu mochila", fases: "¿Antes, durante o después?", vf: "Verdadero o falso", memoria: "Memoria" };

  function resumenTexto(p) {
    var meta = C.META_QUIZ || 70;
    var q = p.filter(function (x) { return x.juego === "quiz"; });
    var lineas = ["Resumen de la app ResQ al " + U.fechaCorta(new Date().toISOString()) + " (este dispositivo):"];
    Object.keys(NOMBRES).forEach(function (j) {
      var xs = p.filter(function (x) { return x.juego === j; });
      if (!xs.length) return;
      var mejor = Math.max.apply(null, xs.map(function (x) { return x.puntos || 0; }));
      lineas.push("- " + NOMBRES[j].replace(/^\S+ /, "") + ": " + xs.length + (xs.length === 1 ? " partida" : " partidas") + ", mejor puntaje " + mejor + ".");
    });
    if (q.length) {
      var prom = Math.round(q.reduce(function (s, x) { return s + x.porcentaje; }, 0) / q.length);
      var ok = q.filter(function (x) { return x.porcentaje >= meta; }).length;
      lineas.push("- Meta del quiz: promedio " + prom + " %; " + ok + " de " + q.length + (q.length === 1 ? " partida" : " partidas") + " (" + Math.round(ok / q.length * 100) + " %) llegaron al " + meta + " % o más.");
    }
    return lineas.join("\n");
  }

  function progreso() {
    var p = U.partidas();
    vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Mi progreso" }), el("p", { class: "sub", text: "Se guarda solo en este dispositivo." })]));
    if (!U.Almacen.persistente) vista.appendChild(el("p", { class: "aviso", text: "Este navegador no permite guardar datos: el progreso se borra al cerrar la app." }));
    if (!p.length) {
      vista.appendChild(el("div", { class: "tarjeta" }, [el("p", { text: "Todavía no jugaste ninguna partida." }), el("a", { class: "boton", href: "#inicio", text: "Ir a los juegos" })]));
      return;
    }
    var tabla = el("table", { class: "tabla" }, [el("thead", null, [el("tr", null, [el("th", { text: "Juego" }), el("th", { text: "Partidas" }), el("th", { text: "Mejor puntaje" })])])]);
    var cuerpo = el("tbody");
    Object.keys(NOMBRES).forEach(function (j) {
      var xs = p.filter(function (x) { return x.juego === j; });
      var mejor = xs.length ? Math.max.apply(null, xs.map(function (x) { return x.puntos || 0; })) : 0;
      cuerpo.appendChild(el("tr", null, [el("td", { text: NOMBRES[j] }), el("td", { text: String(xs.length) }), el("td", { text: xs.length ? String(mejor) : "—" })]));
    });
    tabla.appendChild(cuerpo);
    vista.appendChild(el("div", { class: "tarjeta" }, [tabla, J.estadisticasQuiz()]));

    var texto = resumenTexto(p);
    var area = el("textarea", { class: "resumen", rows: "6", readonly: true, "aria-label": "Resumen para el portafolio" });
    area.value = texto;
    var estadoCopia = el("span", { class: "nota", "aria-live": "polite" });
    vista.appendChild(el("div", { class: "tarjeta" }, [
      el("h3", { text: "Resumen para el portafolio" }), area,
      el("button", { class: "boton", type: "button", text: "Copiar resumen", onclick: function () {
        function hecho() { estadoCopia.textContent = " Copiado."; }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(texto).then(hecho, function () { area.select(); estadoCopia.textContent = " Selecciona el texto y cópialo."; });
        else { area.select(); try { document.execCommand("copy"); hecho(); } catch (e) { estadoCopia.textContent = " Selecciona el texto y cópialo."; } }
      } }), estadoCopia
    ]));

    var confirmar = false;
    var borrar = el("button", { class: "boton boton-peligro", type: "button", text: "Borrar mi progreso", onclick: function () {
      if (!confirmar) { confirmar = true; borrar.textContent = "¿Seguro? Toca otra vez para borrar todo"; return; }
      U.borrarProgreso();
      navegar();
    } });
    vista.appendChild(el("div", { class: "tarjeta" }, [borrar]));
  }

  // ------------------------------------------------------------------ Navegación
  var RUTAS = {
    inicio: inicio,
    quiz: function (x) { J.quiz(vista, x); },
    mochila: function () { J.mochila(vista); },
    fases: function () { J.fases(vista); },
    vf: function () { J.vf(vista); },
    memoria: function () { J.memoria(vista); },
    chat: function () { window.RESQ_CHAT.montar(vista); },
    guias: guias,
    progreso: progreso,
    cuenta: function () { window.RESQ_CUENTAS.cuenta(vista); },
    pro: function () { window.RESQ_CUENTAS.pro(vista); },
    ubicacion: function () { window.RESQ_UBICACION.montar(vista); }
  };

  function navegar() {
    J.detener();
    var partes = (location.hash || "#inicio").slice(1).split("/");
    var ruta = RUTAS[partes[0]] ? partes[0] : "inicio";
    limpiar();
    vista.className = "vista vista-" + ruta;
    btnVolver.hidden = ruta === "inicio";
    document.title = ruta === "inicio" ? "ResQ – Misión Supervivencia" : "ResQ – " + (TILES.filter(function (t) { return t.h === "#" + ruta; })[0] || { t: "ResQ" }).t;
    RUTAS[ruta](partes[1] ? decodeURIComponent(partes[1]) : undefined);
    window.scrollTo(0, 0);
  }

  window.addEventListener("hashchange", navegar);
  btnVolver.addEventListener("click", function () { location.hash = "#inicio"; });

  // ------------------------------------------------------------------ App instalable y sin conexión
  if ("serviceWorker" in navigator && /^https?:$/.test(location.protocol)) {
    window.addEventListener("load", function () { navigator.serviceWorker.register("sw.js").catch(function () { /* sin conexión no es grave */ }); });
  }
  var eventoInstalar = null;
  var btnInstalar = document.getElementById("btnInstalar");
  window.addEventListener("beforeinstallprompt", function (e) { e.preventDefault(); eventoInstalar = e; btnInstalar.hidden = false; });
  btnInstalar.addEventListener("click", function () {
    if (!eventoInstalar) return;
    eventoInstalar.prompt();
    eventoInstalar.userChoice.then(function () { eventoInstalar = null; btnInstalar.hidden = true; });
  });

  navegar();
})();
