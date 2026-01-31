const contenedor = document.getElementById("detalleEvento");
const eventos = JSON.parse(localStorage.getItem("eventos")) || [];
const id = localStorage.getItem("eventoSeleccionado");

const evento = eventos.find(e => e.id == id);

if (!evento) {
  contenedor.innerHTML = "<p style='color:white'>Evento no encontrado</p>";
} else {
  contenedor.innerHTML = `
    <div class="evento-card">
      ${evento.destacado ? "<span class='destacado'>⭐ DESTACADO</span>" : ""}
      <img src="${evento.imagen}">
      <h2>${evento.titulo}</h2>
      <p>${evento.descripcion}</p>
      <p>📅 ${evento.fecha}</p>
      <p>👥 ${evento.inscritos || 0} / ${evento.cupos}</p>
    </div>
  `;
}
