document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("listaEventos");
  const eventos = obtenerEventos().filter(e => e.destacado);

  if (!contenedor) return;

  contenedor.innerHTML = "";

  eventos.forEach(evento => {
    contenedor.innerHTML += `
      <div class="card">
        <h3>${evento.titulo}</h3>
        <p>📅 ${evento.fecha}</p>
        <p>🎟️ Cupos: ${evento.cupos}</p>
        <button>Ver</button>
      </div>
    `;
  });
});

