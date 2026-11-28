# App web ResQ – Misión Supervivencia

App web del proyecto ResQ (Escuadrón ResQ, Tecnología para el Emprendimiento). Funciona en el celular y en la computadora, se
abre desde un enlace y se puede instalar como app. No necesita servidor propio: se publica gratis y queda disponible las 24 horas.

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

## 1. Publicarla gratis (GitHub Pages)

1. Creen una cuenta gratuita en <https://github.com> (piden tener al menos 13 años).
2. Arriba a la derecha: **+ → New repository**. Nombre: `resq`. Márquenlo como **Public** y creen el repositorio.
3. En el repositorio: **Add file → Upload files**. Arrastren **todo el contenido** de esta carpeta `resq-app` (los archivos
   `index.html`, `sw.js`, `manifest.webmanifest` y las carpetas `css`, `js`, `img` e `ia`), no la carpeta misma. Luego **Commit changes**.
4. **Settings → Pages**. En «Build and deployment», elijan **Deploy from a branch**, rama **main** y carpeta **/ (root)**. Guarden.
5. En uno o dos minutos la app queda en `https://SU-USUARIO.github.io/resq/`. Esa es la dirección para la web y la app.

Otra opción igual de gratuita es Netlify (<https://app.netlify.com/drop>): se arrastra la carpeta y da un enlace. Conviene
crear una cuenta para que el sitio quede a su nombre.

## 2. Poner el botón en la página web de Canva

En el editor de Canva, seleccionen el botón (por ejemplo «Jugar» o «App ResQ»), toquen el ícono de enlace y peguen la dirección.
Pueden enlazar directo a una sección:

- los botones «CHATBOT» de la web → `https://SU-USUARIO.github.io/resq/#chat` (el chatbot queda disponible las 24 horas);
- un botón «Quiz» → `…/resq/#quiz`;
- un botón «Juegos» → `…/resq/` (la pantalla de inicio con todos los juegos).

Después, **Publicar los cambios** en Canva.

## 3. Conectarla con la app de App Inventor

Para seguir cumpliendo con App Inventor, su app puede abrir esta app web:

1. En la pantalla del juego, agreguen un **WebViewer** (paleta «Interfaz de usuario»).
2. En sus propiedades, pongan la dirección en **HomeUrl**.
3. Si quieren abrirla desde un botón: en Bloques, `cuando BotónJugar.Clic → llamar WebViewer1.IrAUrl` con la dirección.

Si el WebViewer no guarda los puntajes al cerrar la app, el juego sigue funcionando: solo se pierde el registro de esa sesión.

## 4. Configuración (`js/config.js`)

- `WEB_RESQ_URL`: enlace de su web de Canva. Con él aparece el botón «Infórmate en la web de ResQ».
- `IA_URL`: vacío = chatbot con las guías (opción 1). Con la dirección del intermediario = opción 2 (ver `ia/LEEME-IA.md`).
- `META_QUIZ`: porcentaje de la hipótesis H5 (70).

En GitHub se edita con el lápiz del archivo y **Commit changes**; la app se actualiza sola en uno o dos minutos.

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
