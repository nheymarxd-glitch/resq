# Opción 2 del chatbot: inteligencia artificial sin depender de una PC

El archivo `worker.js` es un intermediario que se publica gratis en Cloudflare Workers. La app web le manda la pregunta, el
intermediario revisa que sea del tema, se la pasa a la IA (Groq o Gemini) con la clave guardada como secreto y devuelve la
respuesta. Si la IA falla o tarda más de 9 segundos, la app responde con las guías de ResQ (opción 1).

## Antes de empezar

- **La clave de la IA debe crearla un adulto**, por ejemplo su profesor: estos servicios suelen pedir ser mayor de edad.
  Revisen las condiciones del servicio que elijan.
- **La clave nunca va en la app web** ni en GitHub: solo como secreto en Cloudflare.
- Los planes gratuitos tienen límites de uso y pueden cambiar. La app sigue funcionando con la opción 1 aunque la IA se quede sin
  uso.

## 1. Conseguir la clave (una de las dos)

- **Groq** (respuestas muy rápidas): <https://console.groq.com> → API Keys → Create API Key.
- **Gemini** (Google): <https://aistudio.google.com> → Get API key.

## 2. Publicar el intermediario en Cloudflare

1. Creen una cuenta gratuita en <https://dash.cloudflare.com>.
2. **Workers & Pages → Create → Create Worker**. Nombre: `resq-ia`. **Deploy**.
3. **Edit code**: borren el ejemplo, peguen todo el contenido de `worker.js` y pulsen **Deploy**.
4. **Settings → Variables and Secrets → Add**:
   - `PROVEEDOR`: `groq` o `gemini` (tipo texto);
   - `CLAVE_API`: la clave (tipo **Secret**);
   - `MODELO` (opcional): si la IA responde con error, revisen en la web del proveedor el nombre de un modelo vigente y
     pónganlo aquí. Por defecto usa `llama-3.1-8b-instant` (Groq) o `gemini-2.0-flash` (Gemini).
5. **Deploy** otra vez. La dirección queda así: `https://resq-ia.SU-USUARIO.workers.dev`.

## 3. Probarlo

En PowerShell (sin tildes en la pregunta para evitar problemas de codificación):

```powershell
Invoke-RestMethod -Method Post -Uri "https://resq-ia.SU-USUARIO.workers.dev" -ContentType "application/json" -Body '{"mensaje":"Que hago durante un sismo?"}'
```

Debe devolver `respuesta` con consejos. Con `{"mensaje":"Cual es la capital de Francia?"}` debe devolver el mensaje de que
solo habla de desastres naturales.

## 4. Cerrar el acceso a su app y conectarlo

1. En Cloudflare, agreguen la variable `ORIGEN_PERMITIDO` con la dirección de su app, sin la carpeta: por ejemplo
   `https://su-usuario.github.io`. Así otras páginas web no pueden usar su IA. (Después de esto, la prueba del paso 3 da
   «Origen no permitido»; es lo esperado.)
2. En la app, en `js/config.js`, pongan `IA_URL: "https://resq-ia.SU-USUARIO.workers.dev"`.
3. En el chatbot aparece la casilla «Usar IA (en prueba)», con el aviso de no escribir datos personales.

## Cómo limita el tema

1. Antes de llamar a la IA, revisa que la pregunta (o la conversación reciente) tenga palabras del tema; si no, responde que solo
   habla de desastres naturales, sin gastar uso de la IA.
2. Las instrucciones del modelo le prohíben salir del tema, inventar teléfonos o cifras y dar indicaciones médicas, y le piden
   respuestas cortas basadas en la guía de ResQ.
3. Limita a 12 preguntas por minuto por persona y recorta los mensajes a 500 caracteres.

Aun así, una IA puede equivocarse: por eso la app marca sus respuestas como «generadas con IA» y la opción 1 sigue disponible.
