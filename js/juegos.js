// Juegos de ResQ: quiz, Arma tu mochila, ¿Antes, durante o después?, Verdadero o falso y Memoria.
(function () {
  "use strict";
  var D = window.RESQ_DATOS, U = window.RESQ_UTIL, C = window.RESQ_CONFIG, el = U.el;

  // Relojes activos: se detienen al cambiar de pantalla para que un juego no siga corriendo en otra.
  var relojes = [];
  function intervalo(fn, ms) { var id = setInterval(fn, ms); relojes.push({ id: id, tipo: "i" }); return id; }
  function retraso(fn, ms) { var id = setTimeout(fn, ms); relojes.push({ id: id, tipo: "t" }); return id; }
  function detener() {
    relojes.forEach(function (r) { if (r.tipo === "i") clearInterval(r.id); else clearTimeout(r.id); });
    relojes = [];
  }

  var NOMBRE_FASE = { antes: "Antes", durante: "Durante", despues: "Después" };
  var NOMBRE_TEMA = { sismos: "Sismos", inundaciones: "Inundaciones", incendios: "Incendios forestales", deslizamientos: "Deslizamientos", mochila: "Mochila y plan familiar" };

  function limpiar(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function enfocar(cont) {
    var h = cont.querySelector("h2");
    if (h) { h.setAttribute("tabindex", "-1"); try { h.focus({ preventScroll: true }); } catch (e) { h.focus(); } }
    window.scrollTo(0, 0);
  }
  function cabecera(titulo, sub) {
    return el("div", { class: "cabecera-juego" }, [el("h2", { text: titulo }), sub ? el("p", { class: "sub", text: sub }) : null]);
  }
  function porcentaje(a, b) { return b ? Math.round(a / b * 100) : 0; }
  function txtAciertos(n) { return n + (n === 1 ? " acierto" : " aciertos"); }

  function pantallaFinal(cont, o) {
    limpiar(cont);
    cont.appendChild(el("div", { class: "tarjeta centro" }, [
      el("h2", { text: o.titulo || "Resultado" }),
      el("div", { class: "puntaje", text: o.puntaje }),
      el("p", { text: o.detalle }),
      o.mensaje ? el("p", { class: "mensaje-final", text: o.mensaje }) : null
    ]));
    if (o.repaso && o.repaso.length) {
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("h3", { text: o.tituloRepaso || "Para repasar" }),
        el("ul", { class: "repaso" }, o.repaso.map(function (r) {
          return el("li", null, [el("strong", { text: r.t }), el("br"), r.e]);
        }))
      ]));
    }
    cont.appendChild(el("div", { class: "tarjeta" }, [
      el("button", { class: "boton", type: "button", text: "Jugar otra vez", onclick: o.otraVez }),
      el("a", { class: "boton boton-sec", href: "#inicio", text: "Volver al inicio" })
    ]));
    enfocar(cont);
  }

  // ------------------------------------------------------------------ Quiz
  function estadisticasQuiz() {
    var meta = C.META_QUIZ || 70;
    var q = U.partidas().filter(function (p) { return p.juego === "quiz"; });
    if (!q.length) return el("p", { class: "nota", text: "Todavía no hay partidas del quiz en este dispositivo." });
    var prom = Math.round(q.reduce(function (s, p) { return s + p.porcentaje; }, 0) / q.length);
    var ok = q.filter(function (p) { return p.porcentaje >= meta; }).length;
    return el("p", { class: "nota", text: "En este dispositivo: " + q.length + (q.length === 1 ? " partida" : " partidas") + ", promedio " + prom + " %, " + ok + " con " + meta + " % o más." });
  }

  function quiz(cont, temaInicial) {
    var meta = C.META_QUIZ || 70;
    var ronda, i, aciertos, falladas, tema;

    function elegir() {
      limpiar(cont);
      cont.appendChild(cabecera("Quiz ResQ", "Responde situaciones reales. Después de cada respuesta verás por qué es la correcta."));
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("button", { class: "boton", type: "button", text: "Jugar con todos los temas", onclick: function () { empezar("todos"); } }),
        estadisticasQuiz()
      ]));
      var lista = el("div", { class: "tarjeta" }, [el("h3", { text: "O elige un tema" })]);
      Object.keys(NOMBRE_TEMA).forEach(function (k) {
        var n = D.quiz.filter(function (p) { return p.tema === k; }).length;
        lista.appendChild(el("button", { class: "boton-tema", type: "button", onclick: function () { empezar(k); } }, [
          el("span", { text: NOMBRE_TEMA[k] }), el("small", { text: n + " preguntas" })
        ]));
      });
      cont.appendChild(lista);
      enfocar(cont);
    }

    function empezar(t) {
      tema = t;
      var base = t === "pro" ? D.quizPro : t === "todos" ? D.quiz : D.quiz.filter(function (p) { return p.tema === t; });
      ronda = U.mezclar(base);
      if (t === "todos") ronda = ronda.slice(0, C.PREGUNTAS_POR_PARTIDA || 10);
      i = 0; aciertos = 0; falladas = [];
      pregunta();
    }

    function pregunta() {
      limpiar(cont);
      var p = ronda[i];
      var marcador = el("span", { text: txtAciertos(aciertos) });
      var opciones = el("div", { class: "opciones" });
      var retro = el("div", { class: "retro oculto", "aria-live": "polite" });
      var sig = el("button", {
        class: "boton oculto", type: "button", text: i + 1 < ronda.length ? "Siguiente" : "Ver resultado",
        onclick: function () { i++; if (i < ronda.length) pregunta(); else final(); }
      });
      U.mezclar(p.o.map(function (txt, k) { return { txt: txt, ok: k === 0 }; })).forEach(function (op) {
        var b = el("button", {
          class: "opcion", type: "button", text: op.txt, "data-ok": op.ok ? "1" : "0",
          onclick: function () {
            Array.prototype.forEach.call(opciones.children, function (x) {
              x.disabled = true;
              if (x.getAttribute("data-ok") === "1") x.classList.add("correcta");
            });
            if (op.ok) aciertos++; else { b.classList.add("incorrecta"); falladas.push(p); }
            retro.className = "retro " + (op.ok ? "bien" : "mal");
            limpiar(retro);
            retro.appendChild(el("strong", { text: op.ok ? "¡Correcto! " : "No es la mejor opción. " }));
            retro.appendChild(document.createTextNode(p.e));
            marcador.textContent = txtAciertos(aciertos);
            sig.classList.remove("oculto");
            sig.focus();
          }
        });
        opciones.appendChild(b);
      });
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("div", { class: "meta" }, [el("span", { text: "Pregunta " + (i + 1) + " de " + ronda.length }), marcador]),
        el("div", { class: "barra-progreso" }, [el("div", { style: "width:" + porcentaje(i, ronda.length) + "%" })]),
        el("span", { class: "etiqueta", text: NOMBRE_TEMA[p.tema] }),
        el("h2", { class: "pregunta", text: p.q }),
        opciones, retro, sig
      ]));
      enfocar(cont);
    }

    function final() {
      var pct = porcentaje(aciertos, ronda.length);
      U.registrar("quiz", { tema: tema, aciertos: aciertos, total: ronda.length, porcentaje: pct, puntos: aciertos * 10 });
      pantallaFinal(cont, {
        titulo: pct >= meta ? "¡Estás preparado!" : "Sigue practicando",
        puntaje: pct + " %",
        detalle: aciertos + " de " + ronda.length + " respuestas correctas" + (tema === "todos" ? "" : tema === "pro" ? " · Quiz Pro" : " · " + NOMBRE_TEMA[tema]),
        mensaje: pct >= meta ? "Repasa las guías de vez en cuando para no olvidar qué hacer." : "Revisa las guías de ResQ y vuelve a intentarlo.",
        repaso: falladas.map(function (p) { return { t: p.q, e: p.e }; }),
        otraVez: function () { empezar(tema); }
      });
    }

    if (temaInicial === "pro") {
      if (window.RESQ_CUENTAS.esPro()) empezar("pro");
      else cont.appendChild(window.RESQ_CUENTAS.bloqueo("El Quiz Pro es parte de ResQ Pro", "12 preguntas más de situaciones reales, con la explicación de la fuente oficial."));
    } else if (temaInicial && (temaInicial === "todos" || NOMBRE_TEMA[temaInicial])) empezar(temaInicial);
    else elegir();
  }

  // ------------------------------------------------------------------ Arma tu mochila
  function mochila(cont) {
    var M = D.mochilaJuego;

    function inicio() {
      limpiar(cont);
      cont.appendChild(cabecera("Arma tu mochila", "Tienes " + M.segundos + " segundos para elegir lo que sí va en la mochila de emergencia. Toca un objeto para meterlo o sacarlo. ¡Cuidado con las trampas!"));
      cont.appendChild(el("div", { class: "tarjeta" }, [el("button", { class: "boton", type: "button", text: "Empezar", onclick: jugar })]));
      enfocar(cont);
    }

    function jugar() {
      limpiar(cont);
      var items = U.mezclar(
        M.correctos.map(function (x) { return { item: x.item, ok: true }; })
          .concat(M.trampas.map(function (x) { return { item: x.item, ok: false, por: x.por }; }))
      );
      var elegidos = {}, restante = M.segundos, terminado = false;
      var reloj = el("span", { class: "reloj", text: restante + " s" });
      var contador = el("span", { text: "0 en la mochila" });
      var barra = el("div", { style: "width:100%" });
      var grilla = el("div", { class: "grilla-items" });

      items.forEach(function (it, k) {
        var b = el("button", {
          class: "item", type: "button", "aria-pressed": "false",
          onclick: function () {
            if (terminado) return;
            elegidos[k] = !elegidos[k];
            b.classList.toggle("elegido", !!elegidos[k]);
            b.setAttribute("aria-pressed", elegidos[k] ? "true" : "false");
            var n = Object.keys(elegidos).filter(function (x) { return elegidos[x]; }).length;
            contador.textContent = n + " en la mochila";
          }
        }, [el("span", { text: it.item })]);
        grilla.appendChild(b);
      });

      function cerrar() {
        if (terminado) return;
        terminado = true;
        detener();
        var buenos = 0, malos = [], faltan = [];
        items.forEach(function (it, k) {
          if (elegidos[k] && it.ok) buenos++;
          else if (elegidos[k] && !it.ok) malos.push(it);
          else if (!elegidos[k] && it.ok) faltan.push(it);
        });
        var puntos = Math.max(0, buenos * 10 - malos.length * 5);
        var perfecto = buenos === M.correctos.length && !malos.length;
        U.registrar("mochila", { puntos: puntos, aciertos: buenos, total: M.correctos.length, porcentaje: porcentaje(puntos, M.correctos.length * 10), trampas: malos.length });
        pantallaFinal(cont, {
          titulo: perfecto ? "¡Mochila lista!" : (restante <= 0 ? "¡Se acabó el tiempo!" : "Resultado"),
          puntaje: puntos + " puntos",
          detalle: buenos + " de " + M.correctos.length + " objetos correctos · " + malos.length + (malos.length === 1 ? " trampa" : " trampas"),
          mensaje: perfecto ? "Tu mochila tiene todo lo necesario." : "Revisa lo que faltó y lo que no debía ir.",
          repaso: malos.map(function (it) { return { t: it.item + ": no va", e: "No va en la mochila porque " + it.por }; })
            .concat(faltan.map(function (it) { return { t: "Te faltó: " + it.item, e: "Es parte de la mochila de emergencia." }; })),
          otraVez: jugar
        });
      }

      intervalo(function () {
        restante--;
        reloj.textContent = Math.max(0, restante) + " s";
        barra.style.width = porcentaje(Math.max(0, restante), M.segundos) + "%";
        if (restante <= 0) cerrar();
      }, 1000);

      cont.appendChild(cabecera("Arma tu mochila", null));
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("div", { class: "meta" }, [contador, reloj]),
        el("div", { class: "barra-progreso tiempo" }, [barra]),
        grilla,
        el("button", { class: "boton", type: "button", text: "Cerrar la mochila", onclick: cerrar })
      ]));
    }

    inicio();
  }

  // ------------------------------------------------------------------ ¿Antes, durante o después?
  function fases(cont) {
    var OPCIONES = { todos: "Todos los temas", sismos: "Sismos", inundaciones: "Inundaciones", incendios: "Incendios forestales", deslizamientos: "Deslizamientos" };

    function inicio() {
      limpiar(cont);
      cont.appendChild(cabecera("¿Antes, durante o después?", "Lee cada acción y decide en qué momento se hace."));
      var t = el("div", { class: "tarjeta" });
      Object.keys(OPCIONES).forEach(function (k) {
        t.appendChild(el("button", { class: k === "todos" ? "boton" : "boton-tema", type: "button", text: OPCIONES[k], onclick: function () { jugar(k); } }));
      });
      cont.appendChild(t);
      enfocar(cont);
    }

    function jugar(tema) {
      var base = tema === "todos" ? D.fases : D.fases.filter(function (c) { return c.t === tema; });
      var ronda = U.mezclar(base).slice(0, 8);
      var i = 0, aciertos = 0, falladas = [];

      function carta() {
        limpiar(cont);
        var c = ronda[i];
        var marcador = el("span", { text: txtAciertos(aciertos) });
        var retro = el("div", { class: "retro oculto", "aria-live": "polite" });
        var sig = el("button", {
          class: "boton oculto", type: "button", text: i + 1 < ronda.length ? "Siguiente" : "Ver resultado",
          onclick: function () { i++; if (i < ronda.length) carta(); else final(); }
        });
        var botones = el("div", { class: "botones-fase" });
        ["antes", "durante", "despues"].forEach(function (f) {
          botones.appendChild(el("button", {
            class: "boton-fase f-" + f, type: "button", text: NOMBRE_FASE[f], "data-fase": f,
            onclick: function () { responder(f); }
          }));
        });
        function responder(f) {
          Array.prototype.forEach.call(botones.children, function (b) {
            b.disabled = true;
            if (b.getAttribute("data-fase") === c.f) b.classList.add("correcta");
            else if (b.getAttribute("data-fase") === f) b.classList.add("incorrecta");
          });
          var ok = f === c.f;
          if (ok) aciertos++; else falladas.push(c);
          marcador.textContent = txtAciertos(aciertos);
          retro.className = "retro " + (ok ? "bien" : "mal");
          retro.textContent = ok ? "¡Bien! Se hace " + NOMBRE_FASE[c.f].toLowerCase() + "." : "Se hace " + NOMBRE_FASE[c.f].toLowerCase() + " (" + D.guias[c.t].nombre + ").";
          sig.classList.remove("oculto");
          sig.focus();
        }
        cont.appendChild(el("div", { class: "tarjeta" }, [
          el("div", { class: "meta" }, [el("span", { text: "Tarjeta " + (i + 1) + " de " + ronda.length }), marcador]),
          el("div", { class: "barra-progreso" }, [el("div", { style: "width:" + porcentaje(i, ronda.length) + "%" })]),
          el("span", { class: "etiqueta", text: D.guias[c.t].nombre }),
          el("h2", { class: "carta-fase", text: c.x }),
          el("p", { class: "centro", text: "¿Cuándo se hace?" }),
          botones, retro, sig
        ]));
        enfocar(cont);
      }

      function final() {
        var pct = porcentaje(aciertos, ronda.length);
        U.registrar("fases", { tema: tema, aciertos: aciertos, total: ronda.length, porcentaje: pct, puntos: aciertos * 10 });
        pantallaFinal(cont, {
          titulo: pct === 100 ? "¡Perfecto!" : "Resultado",
          puntaje: aciertos + " / " + ronda.length,
          detalle: pct + " % de aciertos",
          mensaje: "Saber qué hacer en cada momento ayuda a actuar con calma.",
          repaso: falladas.map(function (c) { return { t: c.x, e: "Se hace " + NOMBRE_FASE[c.f].toLowerCase() + " (" + D.guias[c.t].nombre + ")." }; }),
          otraVez: function () { jugar(tema); }
        });
      }

      carta();
    }

    inicio();
  }

  // ------------------------------------------------------------------ Verdadero o falso contrarreloj
  function vf(cont) {
    var SEG = D.vfSegundos || 60;

    function inicio() {
      limpiar(cont);
      cont.appendChild(cabecera("Verdadero o falso", "Tienes " + SEG + " segundos. Cada acierto suma 10 puntos y, desde 3 seguidos, ganas 5 más por respuesta."));
      cont.appendChild(el("div", { class: "tarjeta" }, [el("button", { class: "boton", type: "button", text: "Empezar", onclick: jugar })]));
      enfocar(cont);
    }

    function jugar() {
      limpiar(cont);
      var lista = U.mezclar(D.vf), k = 0, aciertos = 0, respondidas = 0, racha = 0, mejorRacha = 0, puntos = 0;
      var falladas = [], restante = SEG, terminado = false;
      var reloj = el("span", { class: "reloj", text: restante + " s" });
      var marcador = el("span", { text: "0 puntos" });
      var barra = el("div", { style: "width:100%" });
      var enunciado = el("h2", { class: "enunciado" });
      var retro = el("div", { class: "retro oculto", "aria-live": "polite" });

      function mostrar() {
        if (k >= lista.length) { lista = lista.concat(U.mezclar(D.vf)); }
        enunciado.textContent = lista[k].x;
      }
      function responder(v) {
        if (terminado) return;
        var item = lista[k];
        respondidas++;
        if (v === item.v) {
          aciertos++; racha++; mejorRacha = Math.max(mejorRacha, racha);
          puntos += 10 + (racha >= 3 ? 5 : 0);
          retro.className = "retro bien";
          retro.textContent = "¡Correcto!" + (racha >= 3 ? " Racha de " + racha + " (+5)." : "");
        } else {
          racha = 0;
          if (falladas.indexOf(item) < 0) falladas.push(item);
          retro.className = "retro mal";
          retro.textContent = "Era " + (item.v ? "verdadero" : "falso") + ". " + item.e;
        }
        marcador.textContent = puntos + " puntos";
        k++;
        mostrar();
      }
      function final() {
        if (terminado) return;
        terminado = true;
        detener();
        var pct = porcentaje(aciertos, respondidas);
        U.registrar("vf", { puntos: puntos, aciertos: aciertos, total: respondidas, porcentaje: pct, mejorRacha: mejorRacha });
        pantallaFinal(cont, {
          titulo: "¡Tiempo!",
          puntaje: puntos + " puntos",
          detalle: aciertos + " de " + respondidas + " correctas · mejor racha: " + mejorRacha,
          mensaje: respondidas ? (pct >= 80 ? "¡Muy bien! Respondes rápido y seguro." : "Repasa las guías y vuelve a intentarlo.") : "No respondiste ninguna afirmación.",
          repaso: falladas.map(function (it) { return { t: it.x, e: (it.v ? "Verdadero. " : "Falso. ") + it.e }; }),
          otraVez: jugar
        });
      }

      intervalo(function () {
        restante--;
        reloj.textContent = Math.max(0, restante) + " s";
        barra.style.width = porcentaje(Math.max(0, restante), SEG) + "%";
        if (restante <= 0) final();
      }, 1000);

      mostrar();
      cont.appendChild(cabecera("Verdadero o falso", null));
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("div", { class: "meta" }, [marcador, reloj]),
        el("div", { class: "barra-progreso tiempo" }, [barra]),
        enunciado,
        el("div", { class: "botones-vf" }, [
          el("button", { class: "boton-v", type: "button", text: "Verdadero", onclick: function () { responder(true); } }),
          el("button", { class: "boton-f", type: "button", text: "Falso", onclick: function () { responder(false); } })
        ]),
        retro
      ]));
    }

    inicio();
  }

  // ------------------------------------------------------------------ Memoria
  function memoria(cont) {
    function jugar() {
      limpiar(cont);
      var cartas = [];
      D.memoria.forEach(function (par, k) {
        cartas.push({ par: k, texto: par.a, tipo: "tema" });
        cartas.push({ par: k, texto: par.b, tipo: "accion" });
      });
      cartas = U.mezclar(cartas);
      var abiertas = [], encontrados = 0, movimientos = 0, bloqueado = false, inicioT = Date.now();
      var info = el("span", { text: "0 movimientos" });
      var grilla = el("div", { class: "grilla-memoria" });

      cartas.forEach(function (c) {
        var b = el("button", {
          class: "carta " + c.tipo, type: "button", "aria-label": "Carta oculta",
          onclick: function () { voltear(c); }
        }, [el("span", { class: "frente", text: c.texto }), el("span", { class: "dorso", "aria-hidden": "true", text: "?" })]);
        c.boton = b;
        grilla.appendChild(b);
      });

      function voltear(c) {
        if (bloqueado || c.hecha || abiertas.indexOf(c) >= 0) return;
        c.boton.classList.add("abierta");
        c.boton.setAttribute("aria-label", c.texto);
        abiertas.push(c);
        if (abiertas.length < 2) return;
        movimientos++;
        info.textContent = movimientos + (movimientos === 1 ? " movimiento" : " movimientos");
        var x = abiertas[0], y = abiertas[1];
        if (x.par === y.par) {
          x.hecha = y.hecha = true;
          x.boton.classList.add("hecha"); y.boton.classList.add("hecha");
          abiertas = [];
          encontrados++;
          if (encontrados === D.memoria.length) retraso(final, 700);
        } else {
          bloqueado = true;
          retraso(function () {
            [x, y].forEach(function (z) { z.boton.classList.remove("abierta"); z.boton.setAttribute("aria-label", "Carta oculta"); });
            abiertas = [];
            bloqueado = false;
          }, 1100);
        }
      }

      function final() {
        var seg = Math.round((Date.now() - inicioT) / 1000);
        var puntos = Math.max(10, 100 - (movimientos - D.memoria.length) * 5);
        U.registrar("memoria", { puntos: puntos, movimientos: movimientos, segundos: seg });
        pantallaFinal(cont, {
          titulo: "¡Encontraste todas las parejas!",
          puntaje: puntos + " puntos",
          detalle: movimientos + " movimientos · " + seg + " segundos",
          mensaje: "Cada pareja une un tema con lo que hay que hacer.",
          tituloRepaso: "Las parejas",
          repaso: D.memoria.map(function (p) { return { t: p.a, e: p.b }; }),
          otraVez: jugar
        });
      }

      cont.appendChild(cabecera("Memoria ResQ", "Encuentra las parejas: cada tema va con lo que hay que hacer."));
      cont.appendChild(el("div", { class: "tarjeta" }, [
        el("div", { class: "meta" }, [info, el("span", { text: D.memoria.length + " parejas" })]),
        grilla
      ]));
      enfocar(cont);
    }

    jugar();
  }

  window.RESQ_JUEGOS = { quiz: quiz, mochila: mochila, fases: fases, vf: vf, memoria: memoria, detener: detener, estadisticasQuiz: estadisticasQuiz };
})();
