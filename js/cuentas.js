// Cuentas de ResQ (prototipo): registro, inicio de sesión, verificación y plan Pro.
// IMPORTANTE: esta versión no tiene servidor. Las cuentas existen solo en este dispositivo, el código de verificación
// se muestra en pantalla (modo de demostración) y el plan Pro se activa sin cobro. Para cuentas reales hace falta un
// servidor de correo y una pasarela de pago (ver LEEME.md).
(function () {
  "use strict";
  var D = window.RESQ_DATOS, U = window.RESQ_UTIL, el = U.el, A = U.Almacen;
  var CLAVE = "resq_cuentas_v1";
  var VIGENCIA_CODIGO = 10 * 60 * 1000;
  var INTENTOS_MAX = 5;

  function leer() { return A.leer(CLAVE, { usuarios: {}, sesion: null, pendiente: null }); }
  function guardar(est) { A.guardar(CLAVE, est); }
  function limpiar(n) { while (n.firstChild) n.removeChild(n.firstChild); }

  // ------------------------------------------------------------------ Seguridad: la contraseña nunca se guarda tal cual
  function aHex(buf) { return Array.prototype.map.call(new Uint8Array(buf), function (b) { return (b < 16 ? "0" : "") + b.toString(16); }).join(""); }
  function aleatorios(n) { var a = new Uint8Array(n); window.crypto.getRandomValues(a); return a; }
  function hayCripto() { return !!(window.crypto && window.crypto.subtle && window.crypto.getRandomValues); }
  function derivar(clave, saltHex) {
    var salt = new Uint8Array(saltHex.match(/../g).map(function (h) { return parseInt(h, 16); }));
    return window.crypto.subtle.importKey("raw", new TextEncoder().encode(clave), "PBKDF2", false, ["deriveBits"])
      .then(function (k) { return window.crypto.subtle.deriveBits({ name: "PBKDF2", salt: salt, iterations: 100000, hash: "SHA-256" }, k, 256); })
      .then(aHex);
  }
  function codigoNuevo() { return String(100000 + (new Uint32Array(window.crypto.getRandomValues(new Uint32Array(1)))[0] % 900000)); }
  function correoValido(c) { return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(c); }

  // ------------------------------------------------------------------ Estado
  function usuarioActual() {
    var est = leer();
    return est.sesion && est.usuarios[est.sesion] ? est.usuarios[est.sesion] : null;
  }
  function esPro() { var u = usuarioActual(); return !!(u && u.verificado && u.pro); }
  function etiquetaPlan() {
    var u = usuarioActual();
    if (!u) return "Sin sesión";
    if (!u.verificado) return "Cuenta sin verificar";
    return u.pro ? "Plan Pro" : "Plan gratuito";
  }

  // ------------------------------------------------------------------ Piezas de pantalla
  function campo(id, etiqueta, tipo, extra) {
    var atrs = { id: id, type: tipo || "text", class: "campo", autocomplete: "off" };
    Object.keys(extra || {}).forEach(function (k) { atrs[k] = extra[k]; });
    return el("div", { class: "grupo-campo" }, [el("label", { for: id, text: etiqueta }), el("input", atrs)]);
  }
  function aviso() { return el("p", { class: "mensaje", role: "alert", "aria-live": "polite" }); }
  function ponerMensaje(nodo, texto, ok) { nodo.textContent = texto; nodo.className = "mensaje " + (ok ? "mensaje-ok" : "mensaje-error"); }

  // Tarjeta que se muestra cuando una función Pro está bloqueada.
  function bloqueo(titulo, texto) {
    return el("div", { class: "tarjeta bloqueado" }, [
      el("span", { class: "insignia-pro", text: "Pro" }),
      el("h3", { text: titulo }),
      el("p", { text: texto }),
      el("a", { class: "boton", href: "#pro", text: "Ver ResQ Pro (" + D.pro.precio + ")" })
    ]);
  }

  // ------------------------------------------------------------------ Pantalla: Mi cuenta
  function cuenta(vista) {
    var u = usuarioActual();
    vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "Mi cuenta" }), el("p", { class: "sub", text: "Registro, inicio de sesión y verificación." })]));
    vista.appendChild(el("p", { class: "nota-demo", text: "Versión de prueba: esta app no tiene servidor. Tu cuenta se guarda solo en este dispositivo y el código de verificación se muestra en pantalla en lugar de enviarse por correo." }));
    if (!hayCripto()) {
      vista.appendChild(el("div", { class: "tarjeta" }, [el("p", { text: "Tu navegador no permite crear cuentas en esta página (necesita una conexión segura). Abre la app desde su dirección https." })]));
      return;
    }
    if (!u) return formularios(vista, "crear");
    if (!u.verificado) return verificacion(vista, u.correo);
    return resumen(vista, u);
  }

  function formularios(vista, modo) {
    var cont = el("div");
    vista.appendChild(cont);
    function dibujar(m) {
      limpiar(cont);
      var msg = aviso();
      var nombre = m === "crear" ? campo("cNombre", "Tu nombre", "text", { maxlength: "40", autocomplete: "name" }) : null;
      var correo = campo("cCorreo", "Correo electrónico", "email", { autocomplete: "email", inputmode: "email" });
      var clave = campo("cClave", "Contraseña (mínimo 8 caracteres)", "password", { autocomplete: m === "crear" ? "new-password" : "current-password" });
      var clave2 = m === "crear" ? campo("cClave2", "Repite la contraseña", "password", { autocomplete: "new-password" }) : null;
      var enviar = el("button", { class: "boton", type: "submit", text: m === "crear" ? "Crear mi cuenta" : "Iniciar sesión" });
      var form = el("form", { class: "tarjeta", novalidate: true, onsubmit: function (ev) {
        ev.preventDefault();
        enviar.disabled = true;
        var v = function (g) { return g ? g.querySelector("input").value : ""; };
        var p = m === "crear" ? registrar(v(nombre).trim(), v(correo).trim().toLowerCase(), v(clave), v(clave2)) : entrar(v(correo).trim().toLowerCase(), v(clave));
        p.then(function (r) {
          if (r.ok) { navegarCuenta(); return; }
          enviar.disabled = false; ponerMensaje(msg, r.error, false);
        }, function () { enviar.disabled = false; ponerMensaje(msg, "No se pudo completar. Inténtalo otra vez.", false); });
      } }, [
        el("h3", { text: m === "crear" ? "Crear cuenta" : "Iniciar sesión" }),
        nombre, correo, clave, clave2, msg, enviar
      ]);
      cont.appendChild(form);
      cont.appendChild(el("button", { class: "boton boton-sec", type: "button", text: m === "crear" ? "Ya tengo cuenta: iniciar sesión" : "No tengo cuenta: crear una", onclick: function () { dibujar(m === "crear" ? "entrar" : "crear"); } }));
    }
    dibujar(modo);
  }

  function navegarCuenta() { if (location.hash === "#cuenta") window.dispatchEvent(new Event("hashchange")); else location.hash = "#cuenta"; }

  function registrar(nombre, correo, clave, clave2) {
    if (nombre.length < 2) return Promise.resolve({ ok: false, error: "Escribe tu nombre." });
    if (!correoValido(correo)) return Promise.resolve({ ok: false, error: "Escribe un correo válido, por ejemplo nombre@correo.com." });
    if (clave.length < 8) return Promise.resolve({ ok: false, error: "La contraseña debe tener al menos 8 caracteres." });
    if (clave !== clave2) return Promise.resolve({ ok: false, error: "Las contraseñas no coinciden." });
    var est = leer();
    if (est.usuarios[correo]) return Promise.resolve({ ok: false, error: "Ya existe una cuenta con ese correo en este dispositivo. Inicia sesión." });
    var salt = aHex(aleatorios(16));
    return derivar(clave, salt).then(function (hash) {
      est.usuarios[correo] = { nombre: nombre, correo: correo, salt: salt, hash: hash, verificado: false, pro: false, creada: new Date().toISOString() };
      est.sesion = correo;
      est.pendiente = { correo: correo, codigo: codigoNuevo(), expira: Date.now() + VIGENCIA_CODIGO, intentos: 0 };
      guardar(est);
      return { ok: true };
    });
  }

  function entrar(correo, clave) {
    var est = leer(), u = est.usuarios[correo];
    var error = { ok: false, error: "Correo o contraseña incorrectos." };
    if (!u) return Promise.resolve(error);
    return derivar(clave, u.salt).then(function (hash) {
      if (hash !== u.hash) return error;
      est.sesion = correo;
      if (!u.verificado) est.pendiente = { correo: correo, codigo: codigoNuevo(), expira: Date.now() + VIGENCIA_CODIGO, intentos: 0 };
      guardar(est);
      return { ok: true };
    });
  }

  function verificacion(vista, correo) {
    var est = leer();
    if (!est.pendiente || est.pendiente.correo !== correo) {
      est.pendiente = { correo: correo, codigo: codigoNuevo(), expira: Date.now() + VIGENCIA_CODIGO, intentos: 0 };
      guardar(est);
    }
    var msg = aviso();
    var entrada = campo("cCodigo", "Código de 6 dígitos", "text", { inputmode: "numeric", maxlength: "6", pattern: "[0-9]*", autocomplete: "one-time-code" });
    vista.appendChild(el("div", { class: "tarjeta" }, [
      el("h3", { text: "Verifica tu cuenta" }),
      el("p", { text: "Cuenta: " + correo }),
      el("p", { class: "nota-demo", text: "Modo de demostración: como no hay servidor de correo, tu código es " + est.pendiente.codigo + ". Con un servidor, este código llegaría a tu bandeja de entrada. Vale 10 minutos." }),
      entrada, msg,
      el("button", { class: "boton", type: "button", text: "Verificar", onclick: function () {
        var e = leer(), p = e.pendiente, dato = entrada.querySelector("input").value.trim();
        if (!p || p.correo !== correo) { ponerMensaje(msg, "Pide un código nuevo.", false); return; }
        if (Date.now() > p.expira) { ponerMensaje(msg, "El código venció. Pide uno nuevo.", false); return; }
        if (p.intentos >= INTENTOS_MAX) { ponerMensaje(msg, "Demasiados intentos. Pide un código nuevo.", false); return; }
        if (dato !== p.codigo) { p.intentos++; guardar(e); ponerMensaje(msg, "Código incorrecto.", false); return; }
        e.usuarios[correo].verificado = true; e.pendiente = null; guardar(e);
        navegarCuenta();
      } }),
      el("button", { class: "boton boton-sec", type: "button", text: "Generar un código nuevo", onclick: function () {
        var e = leer(); e.pendiente = { correo: correo, codigo: codigoNuevo(), expira: Date.now() + VIGENCIA_CODIGO, intentos: 0 }; guardar(e); navegarCuenta();
      } }),
      el("button", { class: "boton boton-sec", type: "button", text: "Cerrar sesión", onclick: cerrarSesion })
    ]));
  }

  function cerrarSesion() { var e = leer(); e.sesion = null; guardar(e); navegarCuenta(); }

  function resumen(vista, u) {
    var confirmar = false;
    var borrar = el("button", { class: "boton boton-peligro", type: "button", text: "Borrar mi cuenta de este dispositivo", onclick: function () {
      if (!confirmar) { confirmar = true; borrar.textContent = "¿Seguro? Toca otra vez para borrarla"; return; }
      var e = leer(); delete e.usuarios[u.correo]; e.sesion = null; e.pendiente = null; guardar(e); navegarCuenta();
    } });
    vista.appendChild(el("div", { class: "tarjeta" }, [
      el("h3", { text: "Hola, " + u.nombre }),
      el("p", { text: "Correo: " + u.correo }),
      el("p", { text: "Estado: cuenta verificada" }),
      el("p", { text: "Plan: " + (u.pro ? "ResQ Pro" : "gratuito") }),
      el("a", { class: "boton", href: "#pro", text: u.pro ? "Ver mis funciones Pro" : "Ver ResQ Pro (" + D.pro.precio + ")" }),
      el("button", { class: "boton boton-sec", type: "button", text: "Cerrar sesión", onclick: cerrarSesion })
    ]));
    vista.appendChild(el("div", { class: "tarjeta" }, [borrar]));
  }

  // ------------------------------------------------------------------ Pantalla: ResQ Pro
  function pro(vista) {
    var u = usuarioActual();
    vista.appendChild(el("div", { class: "cabecera-juego" }, [el("h2", { text: "ResQ Pro" }), el("p", { class: "sub", text: "Más indicaciones, más juegos y tu ubicación a mano. " + D.pro.precio + "." })]));
    function item(t, s) { return el("li", null, [el("strong", { text: t + ". " }), s]); }
    vista.appendChild(el("div", { class: "tarjeta" }, [
      el("h3", { text: "Qué incluye" }),
      el("ul", { class: "beneficios" }, [
        item("Mi ubicación", "Obtén tus coordenadas, copia un mensaje para pedir ayuda, guarda tu punto de reunión y tus zonas seguras, y abre el visor oficial de peligros del CENEPRED."),
        item("Indicaciones ampliadas", "En cada guía, un paso a paso más detallado, sacado de los documentos del IGP, INDECI y Minedu."),
        item("Quiz Pro", "12 preguntas más de situaciones reales, con la explicación de la fuente oficial.")
      ]),
      el("p", { class: "nota", text: "Lo que ya es gratis sigue siendo gratis: guías, quiz, cuatro juegos y chatbot." })
    ]));
    var caja = el("div", { class: "tarjeta" });
    var msg = aviso();
    if (!u) {
      caja.appendChild(el("p", { text: "Para obtener Pro primero crea tu cuenta y verifícala." }));
      caja.appendChild(el("a", { class: "boton", href: "#cuenta", text: "Crear cuenta o iniciar sesión" }));
    } else if (!u.verificado) {
      caja.appendChild(el("p", { text: "Tu cuenta aún no está verificada." }));
      caja.appendChild(el("a", { class: "boton", href: "#cuenta", text: "Verificar mi cuenta" }));
    } else if (u.pro) {
      caja.appendChild(el("p", { class: "mensaje mensaje-ok", text: "Tienes ResQ Pro activo." }));
      caja.appendChild(el("a", { class: "boton", href: "#ubicacion", text: "Mi ubicación" }));
      caja.appendChild(el("a", { class: "boton boton-sec", href: "#quiz/pro", text: "Jugar el Quiz Pro" }));
      caja.appendChild(el("button", { class: "boton boton-sec", type: "button", text: "Quitar Pro de mi cuenta (prueba)", onclick: function () {
        var e = leer(); e.usuarios[u.correo].pro = false; guardar(e); window.dispatchEvent(new Event("hashchange"));
      } }));
    } else {
      caja.appendChild(el("p", { class: "nota-demo", text: "Versión de prueba: el pago real todavía no está conectado. Al tocar el botón, Pro se activa en este dispositivo sin cobrar nada." }));
      caja.appendChild(msg);
      caja.appendChild(el("button", { class: "boton", type: "button", text: "Activar Pro de prueba (" + D.pro.precio + ", sin cobro)", onclick: function () {
        var e = leer(); e.usuarios[u.correo].pro = true; e.usuarios[u.correo].proDesde = new Date().toISOString(); guardar(e); window.dispatchEvent(new Event("hashchange"));
      } }));
    }
    vista.appendChild(caja);
  }

  window.RESQ_CUENTAS = { cuenta: cuenta, pro: pro, esPro: esPro, bloqueo: bloqueo, usuarioActual: usuarioActual, etiquetaPlan: etiquetaPlan };
})();
