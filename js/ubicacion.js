// Mi ubicación (función de ResQ Pro): coordenadas del dispositivo, mensaje para pedir ayuda y puntos seguros guardados.
// La ubicación se queda en este dispositivo: la app no la envía a ningún servidor. ResQ no calcula el peligro de la zona;
// para eso enlaza al visor oficial del CENEPRED.
(function () {
  "use strict";
  var D = window.RESQ_DATOS, U = window.RESQ_UTIL, C = window.RESQ_CUENTAS, el = U.el, A = U.Almacen;
  var CLAVE = "resq_puntos_v1";
  var TIPOS = ["Punto de reunión", "Zona segura", "Inicio de la ruta de evacuación"];

  function limpiar(n) { while (n.firstChild) n.removeChild(n.firstChild); }
  function dec(n, d) { return Number(n).toFixed(d); }
  function enlaceMapa(lat, lng) { return "https://www.openstreetmap.org/?mlat=" + dec(lat, 6) + "&mlon=" + dec(lng, 6) + "#map=18/" + dec(lat, 6) + "/" + dec(lng, 6); }
  function mensajeAyuda(p) {
    return "Necesito ayuda. Mi ubicación: " + dec(p.lat, 6) + ", " + dec(p.lng, 6) + " (precisión de unos " + Math.round(p.precision) + " m). Mapa: " + enlaceMapa(p.lat, p.lng);
  }

  function montar(vista) {
    vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Mi ubicación" }), el("p", { class: "sub", text: "Función de ResQ Pro." })]));
    if (!C.esPro()) {
      vista.appendChild(C.bloqueo("Mi ubicación es parte de ResQ Pro", "Obtén tus coordenadas, copia un mensaje para pedir ayuda y guarda tu punto de reunión y tus zonas seguras."));
      return;
    }
    var actual = null;
    var estado = el("p", { class: "mensaje", role: "status", "aria-live": "polite" });
    var datos = el("div");
    var acciones = el("div");
    var lista = el("div");

    function msg(t, ok) { estado.textContent = t; estado.className = "mensaje " + (ok ? "mensaje-ok" : "mensaje-error"); }

    function mostrar() {
      limpiar(datos); limpiar(acciones);
      if (!actual) return;
      datos.appendChild(el("ul", { class: "datos-ubicacion" }, [
        el("li", { text: "Latitud: " + dec(actual.lat, 6) }),
        el("li", { text: "Longitud: " + dec(actual.lng, 6) }),
        el("li", { text: "Precisión: unos " + Math.round(actual.precision) + " metros" }),
        actual.altitud !== null ? el("li", { text: "Altitud: " + Math.round(actual.altitud) + " metros" }) : null,
        el("li", { text: "Hora: " + new Date(actual.hora).toLocaleTimeString("es-PE") })
      ]));
      acciones.appendChild(el("a", { class: "boton boton-sec", href: enlaceMapa(actual.lat, actual.lng), target: "_blank", rel: "noopener", text: "Ver en el mapa" }));
      acciones.appendChild(el("button", { class: "boton", type: "button", text: "Copiar mensaje para pedir ayuda", onclick: function () {
        var t = mensajeAyuda(actual);
        if (navigator.share) { navigator.share({ text: t }).catch(function () { /* cancelado */ }); return; }
        if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(function () { msg("Mensaje copiado. Pégalo en un mensaje de texto.", true); }, function () { msg("No se pudo copiar: " + t, false); });
        else msg(t, true);
      } }));
      acciones.appendChild(el("p", { class: "nota", text: "Guardar esta ubicación como:" }));
      TIPOS.forEach(function (t) {
        acciones.appendChild(el("button", { class: "boton boton-sec", type: "button", text: t, onclick: function () {
          var puntos = A.leer(CLAVE, []);
          puntos.push({ tipo: t, lat: actual.lat, lng: actual.lng, precision: actual.precision, fecha: new Date().toISOString() });
          A.guardar(CLAVE, puntos); msg(t + " guardado.", true); dibujarLista();
        } }));
      });
    }

    function dibujarLista() {
      limpiar(lista);
      var puntos = A.leer(CLAVE, []);
      lista.appendChild(el("h3", { text: "Mis puntos guardados" }));
      if (!puntos.length) { lista.appendChild(el("p", { class: "nota", text: "Todavía no guardaste ninguno." })); return; }
      var ul = el("ul", { class: "puntos" });
      puntos.forEach(function (p, k) {
        ul.appendChild(el("li", null, [
          el("strong", { text: p.tipo }), " (" + U.fechaCorta(p.fecha) + "): " + dec(p.lat, 5) + ", " + dec(p.lng, 5) + " ",
          el("a", { href: enlaceMapa(p.lat, p.lng), target: "_blank", rel: "noopener", text: "mapa" }), " ",
          el("button", { class: "enlace-boton", type: "button", text: "borrar", onclick: function () {
            var l = A.leer(CLAVE, []); l.splice(k, 1); A.guardar(CLAVE, l); dibujarLista();
          } })
        ]));
      });
      lista.appendChild(ul);
    }

    var boton = el("button", { class: "boton", type: "button", text: "Obtener mi ubicación", onclick: function () {
      if (!navigator.geolocation) { msg("Este dispositivo no permite obtener la ubicación.", false); return; }
      boton.disabled = true; msg("Buscando tu ubicación...", true);
      navigator.geolocation.getCurrentPosition(function (pos) {
        boton.disabled = false;
        actual = { lat: pos.coords.latitude, lng: pos.coords.longitude, precision: pos.coords.accuracy, altitud: pos.coords.altitude === null || pos.coords.altitude === undefined ? null : pos.coords.altitude, hora: pos.timestamp };
        msg("Ubicación obtenida.", true); mostrar();
      }, function (err) {
        boton.disabled = false;
        msg(err && err.code === 1 ? "No diste permiso para usar la ubicación. Actívalo en el navegador y vuelve a intentar." : "No se pudo obtener la ubicación. Sal a un lugar abierto y vuelve a intentar.", false);
      }, { enableHighAccuracy: true, timeout: 15000, maximumAge: 0 });
    } });

    vista.appendChild(el("div", { class: "tarjeta" }, [
      el("p", { text: "Tu ubicación se queda en este dispositivo: ResQ no la envía a ningún servidor." }),
      boton, estado, datos, acciones
    ]));
    vista.appendChild(el("div", { class: "tarjeta" }, [lista]));
    dibujarLista();
    vista.appendChild(el("div", { class: "tarjeta fuente-inst" }, [
      el("h3", { text: "Peligros de tu zona" }),
      el("p", { text: "ResQ no calcula qué peligros hay donde estás. Para eso, consulta el visor de mapas oficial del CENEPRED." }),
      el("a", { class: "boton boton-sec", href: D.pro.visorRiesgo.url, target: "_blank", rel: "noopener", text: "Abrir " + D.pro.visorRiesgo.nombre })
    ]));
  }

  window.RESQ_UBICACION = { montar: montar };
})();
