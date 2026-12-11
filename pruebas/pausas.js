/*
 * Pausas: tu mascota te recuerda cuidarte (agua, espalda, vista, pararte) sin molestar.
 *
 * - Guarda la HORA DEL PRÓXIMO RECORDATORIO y la revisa cada 30 segundos con Date.now()
 *   (no hay un setTimeout de 45 minutos): si cambias el intervalo, la pestaña se frena
 *   o la mascota se duerme, la cuenta sigue siendo la real.
 * - El botón "💧 Pausas" cambia el intervalo: 45 → 30 → 60 → apagadas → 45. Se guarda.
 * - No molesta: nunca durante un pomodoro (si le tocaba, recuerda 1 minuto después de que
 *   termine), nunca si la mascota duerme, y al despertar la cuenta empieza de nuevo.
 * - Prueba rápida sin esperar 45 minutos: abre index.html?pausas=1 (cada 1 minuto, sin
 *   guardarlo).
 * - Las reglas (sin pantalla) se prueban en pruebas.html (pruebas/pausas.prueba.js).
 */
Mascota.agregarFuncion({
  nombre: "pausas",

  reglas: {
    OPCIONES: [45, 30, 60, 0], // 0 = apagadas
    MS_MINUTO: 60 * 1000,
    MS_DESPUES_POMODORO: 60 * 1000,

    // El valor que sigue al pulsar el botón. Si el actual no está en la lista, vuelve a 45.
    siguienteIntervalo(actual) {
      const i = this.OPCIONES.indexOf(actual);
      return this.OPCIONES[(i + 1) % this.OPCIONES.length];
    },

    // Texto del botón.
    etiqueta(minutos, prueba) {
      if (prueba) return "💧 Pausas: cada 1 min (prueba)";
      return minutos > 0 ? `💧 Pausas: cada ${minutos} min` : "💧 Pausas: apagadas";
    },

    // Hora del próximo recordatorio contando desde "ahora". Apagadas → null.
    proximoDesde(ahora, minutos) {
      return minutos > 0 ? ahora + minutos * this.MS_MINUTO : null;
    },

    // ¿Hay que recordar ya? Sólo si está encendida, ya llegó la hora, no hay
    // pomodoro y la mascota está despierta.
    debeRecordar({ ahora, proximo, enPomodoro, dormida }) {
      if (proximo == null) return false;
      if (enPomodoro || dormida) return false;
      return ahora >= proximo;
    },

    // Al terminar un pomodoro: si el recordatorio ya tocaba (o toca en menos de un
    // minuto), se corre a "un minuto después de ahora". Si falta más, se deja igual.
    alTerminarPomodoro(proximo, ahora) {
      if (proximo == null) return null;
      const pronto = ahora + this.MS_DESPUES_POMODORO;
      return proximo < pronto ? pronto : proximo;
    },

    // Un recordatorio al azar, distinto del anterior si hay más de uno.
    elegirRecordatorio(lista, anterior, azar) {
      if (!Array.isArray(lista) || lista.length === 0) return "";
      const opciones = lista.length > 1 ? lista.filter((t) => t !== anterior) : lista;
      const i = Math.min(opciones.length - 1, Math.floor(azar() * opciones.length));
      return opciones[i];
    },
  },

  iniciar(M, reglas) {
    const RECORDATORIOS = [
      "💧 ¿Un vaso de agua? Tu cuerpo te lo agradece.",
      "🧘 Estira la espalda un momento, yo te espero.",
      "👀 Mira lejos unos segundos para descansar la vista.",
      "🚶 Párate un minuto y camina un poquito.",
    ];
    const prueba = new URLSearchParams(location.search).get("pausas") === "1";

    let minutos = prueba ? 1 : M.leer("pausas", 45);
    if (!reglas.OPCIONES.includes(minutos) && !prueba) minutos = 45;
    // pomodoro.js carga antes: si ya hay uno corriendo (por ejemplo, al recargar), lo sabemos así.
    let enPomodoro = Boolean(M.leer("pomodoro", null));
    let proximo = reglas.proximoDesde(Date.now(), minutos);
    let ultimo = null;

    const boton = M.boton({
      etiqueta: reglas.etiqueta(minutos, prueba),
      titulo: "Cada cuánto te recuerdo hacer una pausa",
      alPulsar: () => {
        minutos = reglas.siguienteIntervalo(prueba ? -1 : minutos);
        // Al cambiar a mano se sale del modo de prueba y la elección sí se guarda.
        M.guardar("pausas", minutos);
        boton.textContent = reglas.etiqueta(minutos, false);
        proximo = reglas.proximoDesde(Date.now(), minutos);
        M.decir(minutos > 0 ? `Te recuerdo una pausa cada ${minutos} minutos.` : "Listo, no te recuerdo pausas.");
      },
    });

    function revisar() {
      const ahora = Date.now();
      if (!reglas.debeRecordar({ ahora, proximo, enPomodoro, dormida: M.estaDormida() })) return;
      ultimo = reglas.elegirRecordatorio(RECORDATORIOS, ultimo, Math.random);
      M.sonar("aviso");
      M.decir(ultimo, { ms: 8000 });
      proximo = reglas.proximoDesde(ahora, minutos);
    }

    M.en("pomodoro:inicio", () => {
      enPomodoro = true;
    });
    M.en("pomodoro:fin", () => {
      enPomodoro = false;
      proximo = reglas.alTerminarPomodoro(proximo, Date.now());
    });
    M.en("despierta", () => {
      proximo = reglas.proximoDesde(Date.now(), minutos);
    });

    setInterval(revisar, 30 * 1000);
    // Al volver a la pestaña, revisar en el acto (los temporizadores pudieron ir lentos).
    document.addEventListener("visibilitychange", () => {
      if (!document.hidden) revisar();
    });
  },
});
