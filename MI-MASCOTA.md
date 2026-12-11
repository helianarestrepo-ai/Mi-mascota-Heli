# Lila

> Quién es tu mascota, qué sabe hacer y cómo se comprueba. La llenas en el bloque 7 del
> taller: tu IA puede hacer un borrador leyendo el código, y tú compruebas cada frase
> contra la mascota de verdad.

## Quién es

Lila es una jirafa (así la describe `personaje/personaje.js`). Según su ficha:

- **Cómo es:** alta y esbelta, con ojos muy expresivos. Cuerpo amarillo, orejas rosadas y
  manchas cafés con brillantes en forma de corazón por dentro. Lleva en el cuello un collar
  con la letra H. Está dibujada con estilo de lápices de colores.
- **Su forma de ser:** amable, sabia, tierna y muy motivadora. Combina dulzura, alegría,
  energía y sabiduría. Su voz es una mezcla de dulce, alegre, enérgica y sabia.
- **Su manía:** preguntar todo el tiempo «¿Ya lo agendaste?».
- **Para qué me acompaña:** en mi trabajo de planeación en el colegio, para recordarme la
  trascendencia del trabajo. Me llama "Nana".
- **Cuándo se duerme:** la ficha dice "cuando llevo una hora sin usar el PC". El código
  (`mascota/nucleo.js`) la duerme antes: tras 10 minutos sin actividad de día y tras
  2 minutos de noche (de 22:00 a 5:59). Nunca se duerme durante un pomodoro.

Algunas de sus frases (`personaje.js`):

| Momento | Frases |
|---|---|
| Al abrir la página | "Hola Nana, ¡qué alegría acompañarte!" · "¡Vamos a trabajar con propósito!" |
| Cuando la toco | "¡Aquí estoy, Nana!" · "¡Recuerda que tu trabajo trasciende!" |
| Charla sola (ocio) | "Debo reposar un poco." · "¡Nana, regalémonos una pausa!" |
| Al dormirse | "Ha pasado una hora, voy a descansar." · "Aquí estaré cuando regreses, Nana." |
| Al despertar | "¡Nana, qué alegría verte de nuevo!" · "¡Volvamos a nuestras metas!" |
| Empieza el pomodoro | "¡25 minutos para avanzar con propósito!" · "¡Tú puedes, Nana! ¡Vamos con toda!" |
| Termina el pomodoro | "¡Excelente trabajo, Nana!" · "Cada pequeño avance tiene una gran trascendencia." |

## Sus caras

Tiene las 7 caras que pide el proyecto: normal, parpadeo, hablando, feliz, dormida,
concentrada y arrastrada. Cómo se ve cada una: [pendiente] (están en el bloque de imágenes,
que no se abre).

Cuándo pone cada una, según `mascota/mascota.js` y las funciones:

| Cara | Cuándo la pone |
|---|---|
| Normal | Casi siempre, cuando no pasa nada especial. |
| Parpadeo | Un instante, de vez en cuando (salvo que el sistema pida menos movimiento). |
| Hablando | Mientras muestra un mensaje en la burbuja. |
| Feliz | Cuando la toco, cuando despierta, al terminar un pomodoro y al guardar una nota. |
| Dormida | Cuando se duerme por falta de actividad o porque pulso 🌙 Dormir. |
| Concentrada | Durante todo el pomodoro. |
| Arrastrada | Mientras la arrastro con el mouse (si la llevo a la izquierda, la página la voltea). |

## Lo que sabe hacer

| Función | Qué hace | Cómo compruebo que funciona |
|---|---|---|
| Pomodoro | 25 minutos de concentración, con la cuenta en el título de la pestaña | `index.html?minutos=0.2`, pulso 🍅 y a los 12 segundos me avisa |
| Dormir y despertar | Se duerme sola si no uso el computador (10 min de día, 2 min de noche) o con el botón 🌙 Dormir. Al despertar se pone feliz | Pulso 🌙 Dormir: cierra los ojos y el botón cambia a ☀️ Despertar. Lo pulso y despierta feliz |
| Sonido y charla | 🔔/🔕 activa o silencia sus sonidos. 💬 Charla cambia cada cuánto habla sola: poca (8 a 15 min), normal (3 a 6 min) o nunca | Pulso cada botón y la etiqueta cambia. Recargo y sigue igual |
| Flotar | Saca a Lila a una ventanita encima de todas las demás (Chrome y Edge 116+, Firefox 151+; en Safari el botón no aparece) | Pulso 🪟 Flotar, sale la ventanita y el botón dice ↩️ Traer de vuelta |
| Conversar | Chateo con Lila y me responde con su forma de ser, usando una IA gratis de Groq. Necesito mi propia clave (empieza con gsk_), que queda sólo en el navegador | Pulso 🗣️ Conversar, pego mi clave y le escribo. Si funciona: [pendiente] |
| Notas rápidas | Guarda notas cortas que siguen ahí al recargar. Al guardar una, se pone feliz y dice algo corto | Pulso 📝 Notas, escribo una nota y la guardo; recargo y sigue ahí; la borro con 🗑. Si escribo `<b>hola</b>` se ve con los símbolos |
| Pausas | Cada 45 min (o 30, 60, apagadas) me recuerda tomar agua, estirar la espalda, mirar lejos o pararme. No recuerda durante un pomodoro ni si está dormida | Abro `index.html?pausas=1`, muevo el mouse y en 1 a 1,5 minutos me recuerda algo. Con `?pausas=1&minutos=2` y 🍅, no recuerda hasta después del pomodoro |

## Sus pruebas

`pruebas.html` carga 3 archivos de pruebas (16 pruebas en total):

- **`pruebas/ejemplo.prueba.js`** (núcleo de la mascota): el reloj del pomodoro muestra
  minutos y segundos; nunca muestra 00:00 antes de terminar; de noche es de 22:00 a 5:59;
  de noche se duerme tras 2 minutos quieta y de día aguanta más.
- **`pruebas/notas.prueba.js`**: una nota nueva queda primera; no se guarda una nota vacía;
  se quitan los espacios de los bordes y se recorta lo muy largo; borrar quita sólo esa nota;
  el texto se guarda tal cual, con sus símbolos.
- **`pruebas/pausas.prueba.js`**: el botón va 45 → 30 → 60 → apagadas → 45; la etiqueta
  muestra el valor actual; recuerda cuando llega la hora y no antes; nunca recuerda durante
  un pomodoro ni dormida; apagadas, nunca recuerda; si le tocaba durante un pomodoro,
  recuerda 1 minuto después; el recordatorio al azar no repite el anterior.

Qué pasó cuando rompí una a propósito: [pendiente]

## Lo que mi IA hizo mal

Qué inventó o rompió, y cómo me di cuenta. Esta sección la escribo yo.

## Cómo abrirla

Doble clic en `index.html`. Para ver las pruebas, doble clic en `pruebas.html`.
