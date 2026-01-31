document.addEventListener("DOMContentLoaded", () => {
  const contenedor = document.getElementById("listaMisEventos");
  const eventos = obtenerEventos();

  if (!contenedor) return;

  contenedor.innerHTML = "";

  if (eventos.length === 0) {
    contenedor.innerHTML = "<p>No has creado eventos.</p>";
    return;
  }

  eventos.forEach(evento => {
    contenedor.innerHTML += `
      <div class="card">
        <h3>${evento.titulo}</h3>
        <p>📅 ${evento.fecha}</p>
        <p>🎟️ Cupos: ${evento.cupos}</p>

        <button class="editar" data-id="${evento.id}">✏️ Editar</button>
        <button class="eliminar" data-id="${evento.id}">🗑️ Eliminar</button>
      </div>
    `;
  });
});

document.addEventListener("click", (e) => {
  const id = e.target.dataset.id;
  if (!id) return;

  // ELIMINAR
  if (e.target.classList.contains("eliminar")) {
    let eventos = obtenerEventos();
    eventos = eventos.filter(ev => ev.id !== id);
    guardarEventos(eventos);
    location.reload();
  }

  // EDITAR
  if (e.target.classList.contains("editar")) {
    localStorage.setItem("eventoEditar", id);
    window.location.href = "crear-evento.html";
  }
});
