/*
 * Notas rápidas: tu mascota te guarda notas cortas.
 *
 * - El botón "📝 Notas" abre y cierra un panel con un campo de texto, un botón
 *   Guardar y la lista de notas (cada una con su botón para borrarla).
 * - Se guarda con Enter o con el botón.
 * - Las notas viven en la memoria del navegador (M.guardar / M.leer): siguen al recargar.
 * - Lo que escribes se muestra con textContent: "<b>hola</b>" se ve tal cual.
 * - Las reglas (limpiar el texto, agregar y borrar) no tocan la pantalla y se
 *   prueban en pruebas.html (pruebas/notas.prueba.js).
 */
Mascota.agregarFuncion({
  nombre: "notas",

  reglas: {
    MAX_LARGO: 280,

    // Quita espacios de los bordes y recorta lo muy largo. Vacío → "".
    limpiarTexto(texto) {
      return String(texto == null ? "" : texto).trim().slice(0, this.MAX_LARGO);
    },

    // Devuelve una lista NUEVA con la nota al principio (la más reciente arriba).
    // Si el texto queda vacío, devuelve la lista igual, sin cambios.
    agregarNota(lista, texto, ahora) {
      const actual = Array.isArray(lista) ? lista : [];
      const limpio = this.limpiarTexto(texto);
      if (!limpio) return actual.slice();
      return [{ id: String(ahora), texto: limpio, fecha: ahora }, ...actual];
    },

    // Devuelve una lista NUEVA sin la nota de ese id.
    borrarNota(lista, id) {
      const actual = Array.isArray(lista) ? lista : [];
      return actual.filter((n) => n && n.id !== id);
    },
  },

  iniciar(M, reglas) {
    const CLAVE = "notas";
    const FRASES = ["¡Anotado!", "¡Lo guardé!", "Listo, no se me olvida.", "¿Ya lo agendaste? 😉"];
    let notas = M.leer(CLAVE, []);
    if (!Array.isArray(notas)) notas = [];

    // Estilos propios de la función (regla 10 de AGENTS.md).
    const estilo = document.createElement("style");
    estilo.textContent = `
      .notas-form { display: flex; gap: 6px; margin: 10px 0; }
      .notas-form input {
        flex: 1; min-width: 0; font: inherit; padding: 0.4em 0.7em;
        border: 2px solid var(--borde); border-radius: 10px;
        background: var(--superficie); color: var(--tinta);
      }
      .notas-lista { list-style: none; margin: 0; padding: 0; }
      .notas-lista li {
        display: flex; align-items: flex-start; justify-content: space-between; gap: 8px;
        padding: 6px 0; border-top: 1px solid var(--piso);
      }
      .notas-lista li span { flex: 1; overflow-wrap: anywhere; white-space: pre-wrap; }
      .notas-lista li button { padding: 0.1em 0.55em; }
      .notas-vacio { color: var(--tinta-suave); margin: 4px 0 0; }
    `;
    document.head.append(estilo);

    const p = M.panel("📝 Notas");

    const form = document.createElement("form");
    form.className = "notas-form";
    const campo = document.createElement("input");
    campo.type = "text";
    campo.placeholder = "Escribe una nota…";
    campo.maxLength = reglas.MAX_LARGO;
    campo.setAttribute("aria-label", "Nueva nota");
    const guardarB = document.createElement("button");
    guardarB.type = "submit";
    guardarB.textContent = "Guardar";
    form.append(campo, guardarB);

    const lista = document.createElement("ul");
    lista.className = "notas-lista";
    const vacio = document.createElement("p");
    vacio.className = "notas-vacio";
    vacio.textContent = "Todavía no hay notas.";

    p.cuerpo.append(form, vacio, lista);

    function pintar() {
      lista.replaceChildren();
      vacio.hidden = notas.length > 0;
      for (const nota of notas) {
        const li = document.createElement("li");
        const texto = document.createElement("span");
        texto.textContent = nota.texto; // nunca innerHTML con lo que escribe la persona
        const borrar = document.createElement("button");
        borrar.type = "button";
        borrar.textContent = "🗑";
        borrar.title = "Borrar esta nota";
        borrar.setAttribute("aria-label", `Borrar la nota: ${nota.texto}`);
        borrar.addEventListener("click", () => {
          notas = reglas.borrarNota(notas, nota.id);
          M.guardar(CLAVE, notas);
          pintar();
        });
        li.append(texto, borrar);
        lista.append(li);
      }
    }

    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const antes = notas.length;
      notas = reglas.agregarNota(notas, campo.value, Date.now());
      if (notas.length === antes) {
        M.decir("Escribe algo primero 🙂");
        campo.focus();
        return;
      }
      M.guardar(CLAVE, notas);
      campo.value = "";
      campo.focus();
      pintar();
      M.reaccionar("feliz", 1500);
      M.decir(FRASES[Math.floor(Math.random() * FRASES.length)]);
    });

    M.boton({
      etiqueta: "📝 Notas",
      alPulsar: () => {
        p.alternar();
        if (!p.elemento.hidden) campo.focus();
      },
    });

    pintar();
  },
});
