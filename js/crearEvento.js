document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("formCrearEvento");

  if (!form) return;

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    const titulo = document.getElementById("titulo").value;
    const fecha = document.getElementById("fecha").value;
    const cupos = document.getElementById("cupos").value;
    const destacado = document.getElementById("destacado").checked;

    const eventos = obtenerEventos();

    eventos.push({
      id: generarID(),
      titulo,
      fecha,
      cupos,
      inscritos: 0,
      destacado
    });

    guardarEventos(eventos);
    alert("Evento creado correctamente");

    window.location.href = "mis-eventos.html";
  });
});


