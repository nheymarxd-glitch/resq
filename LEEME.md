# App web ResQ – Misión Supervivencia

App web del proyecto ResQ (Escuadrón ResQ, Tecnología para el Emprendimiento). Funciona en el celular y en la computadora, se
abre desde un enlace y se puede instalar como app. Está publicada gratis en GitHub Pages y disponible las 24 horas:

- **Dirección de la app:** <https://nheymarxd-glitch.github.io/resq/>
- **Repositorio público:** <https://github.com/nheymarxd-glitch/resq>

## Qué tiene

| Sección | Qué hace | Dirección |
| --- | --- | --- |
| Quiz | 16 situaciones con explicación; 10 por partida o por tema | `#quiz` (o `#quiz/sismos`, `#quiz/inundaciones`, `#quiz/incendios`, `#quiz/deslizamientos`, `#quiz/mochila`) |
| Arma tu mochila | Elegir en 40 segundos lo que va en la mochila, con trampas | `#mochila` |
| ¿Antes, durante o después? | Decidir en qué momento se hace cada acción | `#fases` |
| Verdadero o falso | 60 segundos, con rachas | `#vf` |
| Memoria | Unir cada tema con lo que hay que hacer | `#memoria` |
| Chatbot ResQ | Responde con las guías de ResQ y solo habla de desastres naturales | `#chat` |
| Guías rápidas | Antes, durante y después de cada desastre, mochila, plan familiar y números | `#guias` |
| Mi progreso | Puntajes guardados en el dispositivo y un resumen para el portafolio | `#progreso` |

Las guías, el chatbot y los juegos salen del mismo archivo, `js/datos.js`, con el texto de la página web de ResQ. Para cambiar
un contenido, se edita ahí y se actualiza todo.

## 1. Dónde está publicada y cómo cambiarla

Se publicó el 28/11/2026 en el repositorio público `resq`, con GitHub Pages desde la rama `main` y la carpeta raíz. Lleva el
contenido de esta carpeta y el archivo vacío `.nojekyll`, que le pide a GitHub publicar los archivos tal cual.

Para cambiar algo hay dos caminos. Conviene usar siempre el mismo, para que esta carpeta y GitHub no queden distintos:

- **Desde el proyecto:** se cambia el archivo en esta carpeta y se le pide a Claude que la vuelva a subir.
- **Desde GitHub:** se abre el archivo en el repositorio, se toca el lápiz, se edita y se pulsa **Commit changes**. Después
  hay que pasar el mismo cambio a esta carpeta.

La app publicada se actualiza sola en unos minutos. En los celulares donde ya está instalada, el cambio aparece la próxima vez
que la abran con internet.

Si algún día hay que publicarla en otra cuenta: repositorio público nuevo, **Add file → Upload files** con **el contenido** de
esta carpeta (no la carpeta misma) y **Settings → Pages → Deploy from a branch**, rama `main`, carpeta `/ (root)`.

## 2. Poner el botón en la página web de Canva

En el editor de Canva, seleccionen el botón (por ejemplo «Jugar» o «App ResQ»), toquen el ícono de enlace y peguen la dirección.
Pueden enlazar directo a una sección:

- los botones «CHATBOT» de la web → `https://nheymarxd-glitch.github.io/resq/#chat` (el chatbot queda disponible las 24 horas);
- un botón «Quiz» → `https://nheymarxd-glitch.github.io/resq/#quiz`;
- un botón «Juegos» → `https://nheymarxd-glitch.github.io/resq/` (la pantalla de inicio con todos los juegos).

Después, **Publicar los cambios** en Canva.

## 3. Conectarla con la app de App Inventor

Para seguir cumpliendo con App Inventor, su app puede abrir esta app web:

1. En la pantalla del juego, agreguen un **WebViewer** (paleta «Interfaz de usuario»).
2. En sus propiedades, pongan `https://nheymarxd-glitch.github.io/resq/` en **HomeUrl**.
3. Si quieren abrirla desde un botón: en Bloques, `cuando BotónJugar.Clic → llamar WebViewer1.IrAUrl` con la dirección.

Si el WebViewer no guarda los puntajes al cerrar la app, el juego sigue funcionando: solo se pierde el registro de esa sesión.

## 4. Configuración (`js/config.js`)

- `WEB_RESQ_URL`: enlace de su web de Canva. Con él aparece el botón «Infórmate en la web de ResQ».
- `IA_URL`: vacío = chatbot con las guías (opción 1). Con la dirección del intermediario = opción 2 (ver `ia/LEEME-IA.md`).
- `META_QUIZ`: porcentaje de la hipótesis H5 (70).

Se cambia como cualquier otro archivo (ver la sección 1).

## 5. Sin conexión e instalación

La primera vez que se abre con internet, la app se guarda en el dispositivo y después funciona sin conexión (menos la IA de la
opción 2). En Chrome para Android aparece «Instalar app» o «Agregar a la pantalla de inicio», con el ícono de ResQ.

## 6. Para la evaluación con usuarios

En **Mi progreso** está el resumen de las partidas de ese dispositivo: cuántas veces se jugó, el promedio del quiz y cuántas
partidas llegaron al 70 %. Con el botón «Copiar resumen» se pega en el portafolio (sección 2.2.5 y validación de la hipótesis H5).
Si varias personas juegan en el mismo celular, el resumen las junta.

## Probarla en la computadora

Abrir `index.html` con doble clic funciona en la mayoría de navegadores, pero el modo sin conexión solo se activa cuando la app
está publicada (o servida en `localhost`).

## ResQ Pro, cuentas y ubicación (prototipo)

La app tiene un plan **ResQ Pro (US$ 3)**, con cuentas de usuario. Es un **prototipo sin servidor**:

- **Cuentas.** Se crean y se guardan solo en el dispositivo (`js/cuentas.js`). La contraseña no se guarda: se guarda un hash
  (PBKDF2 con sal). Una cuenta creada en un celular no existe en otro.
- **Verificación.** El código de 6 dígitos se muestra en pantalla (modo de demostración), porque no hay servidor de correo.
  Vale 10 minutos y admite 5 intentos.
- **Pago.** El botón «Activar Pro de prueba» activa el plan sin cobrar. Para cobrar de verdad hace falta una pasarela de pago.
- **Qué incluye Pro.**
  - Mi ubicación (`js/ubicacion.js`): coordenadas del dispositivo, mensaje para pedir ayuda, puntos guardados y enlace al visor
    SIGRID del CENEPRED. La ubicación no sale del dispositivo.
  - Indicaciones ampliadas en cada guía (`guiasPro` en `js/datos.js`).
  - Quiz Pro con 12 preguntas más (`quizPro` en `js/datos.js`).
- **Contenido.** Todo sale de los documentos del IGP, INDECI y Minedu que ya cita cada guía.

Para cuentas y cobro reales hay que reemplazar `js/cuentas.js` por llamadas a un servidor (correo de verificación y pasarela de
pago), que debe crear un adulto responsable.
