// Funciones comunes: crear elementos, mezclar listas y guardar el progreso en el dispositivo.
(function () {
  "use strict";

  // Crea un elemento. props: class, text, html (solo con contenido propio de la app), on<evento>, atributos.
  function el(tag, props, hijos) {
    var n = document.createElement(tag);
    if (props) {
      Object.keys(props).forEach(function (k) {
        var v = props[k];
        if (v === null || v === undefined || v === false) return;
        if (k === "class") n.className = v;
        else if (k === "text") n.textContent = v;
        else if (k === "html") n.innerHTML = v;
        else if (k.indexOf("on") === 0 && typeof v === "function") n.addEventListener(k.slice(2), v);
        else if (v === true) n.setAttribute(k, "");
        else n.setAttribute(k, v);
      });
    }
    (hijos || []).forEach(function (h) {
      if (h === null || h === undefined || h === false) return;
      n.appendChild(typeof h === "string" ? document.createTextNode(h) : h);
    });
    return n;
  }

  function mezclar(lista) {
    var b = lista.slice();
    for (var i = b.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = b[i]; b[i] = b[j]; b[j] = t;
    }
    return b;
  }

  // Guarda en el dispositivo (localStorage). Si el navegador no lo permite, guarda solo mientras la app esté abierta.
  var Almacen = (function () {
    var memoria = {};
    var disponible = true;
    try {
      var k = "__resq_prueba";
      window.localStorage.setItem(k, "1");
      window.localStorage.removeItem(k);
    } catch (e) { disponible = false; }
    return {
      persistente: disponible,
      leer: function (clave, porDefecto) {
        try {
          var v = disponible ? window.localStorage.getItem(clave) : memoria[clave];
          return v === null || v === undefined ? porDefecto : JSON.parse(v);
        } catch (e) { return porDefecto; }
      },
      guardar: function (clave, valor) {
        var s = JSON.stringify(valor);
        if (disponible) { try { window.localStorage.setItem(clave, s); return; } catch (e) { /* lleno o bloqueado */ } }
        memoria[clave] = s;
      },
      borrar: function (clave) {
        if (disponible) { try { window.localStorage.removeItem(clave); } catch (e) { /* nada */ } }
        delete memoria[clave];
      }
    };
  })();

  var CLAVE_PROGRESO = "resq_progreso_v1";

  function registrar(juego, datos) {
    var lista = Almacen.leer(CLAVE_PROGRESO, []);
    var r = { juego: juego, fecha: new Date().toISOString() };
    Object.keys(datos || {}).forEach(function (k) { r[k] = datos[k]; });
    lista.push(r);
    while (lista.length > 500) lista.shift();
    Almacen.guardar(CLAVE_PROGRESO, lista);
  }

  function partidas() { return Almacen.leer(CLAVE_PROGRESO, []); }
  function borrarProgreso() { Almacen.borrar(CLAVE_PROGRESO); }

  function fechaCorta(iso) {
    var d = new Date(iso);
    function dos(x) { return (x < 10 ? "0" : "") + x; }
    return dos(d.getDate()) + "/" + dos(d.getMonth() + 1) + "/" + d.getFullYear();
  }

  window.RESQ_UTIL = {
    el: el, mezclar: mezclar, Almacen: Almacen,
    registrar: registrar, partidas: partidas, borrarProgreso: borrarProgreso, fechaCorta: fechaCorta
  };
})();
