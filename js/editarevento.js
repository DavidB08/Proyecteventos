document.addEventListener("DOMContentLoaded", () => {
  const id = localStorage.getItem("eventoEditar");
  if (!id) return;

  const eventos = obtenerEventos();
  const evento = eventos.find(e => e.id === id);
  if (!evento) return;

  document.getElementById("titulo").value = evento.titulo;
  document.getElementById("fecha").value = evento.fecha;
  document.getElementById("cupos").value = evento.cupos;
  document.getElementById("destacado").checked = evento.destacado;

  const form = document.getElementById("formCrearEvento");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    evento.titulo = document.getElementById("titulo").value;
    evento.fecha = document.getElementById("fecha").value;
    evento.cupos = document.getElementById("cupos").value;
    evento.destacado = document.getElementById("destacado").checked;

    guardarEventos(eventos);
    localStorage.removeItem("eventoEditar");

    alert("Evento actualizado");
    window.location.href = "mis-eventos.html";
  });
});
