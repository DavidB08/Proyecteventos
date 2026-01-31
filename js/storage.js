const STORAGE_KEY = "eventos";

function obtenerEventos() {
  return JSON.parse(localStorage.getItem(STORAGE_KEY)) || [];
}

function guardarEventos(eventos) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(eventos));
}

function generarID() {
  return Date.now().toString();
}
