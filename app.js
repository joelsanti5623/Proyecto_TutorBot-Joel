const BASE_URL = "https://glaring-payback-borough.ngrok-free.dev/webhook";
const WEBHOOK_LISTAR = BASE_URL + "/tutorias";
const WEBHOOK_AGENDAR = BASE_URL + "/agendar-tutoria";
const WEBHOOK_CANCELAR = BASE_URL + "/cancelar-tutoria";

const formTutoria = document.getElementById("formTutoria");
const tablaTutorias = document.getElementById("tablaTutorias");
const mensajeEstado = document.getElementById("mensajeEstado");

let tutorias = [];

function normalizarFila(fila, indice) {
  const fechaHora =
    fila.fechaHora ||
    [fila.fecha || "", fila.hora || ""].join(" ").trim() ||
    "—";

  return {
    id: fila.id_tutoria || fila.id || "TUT-00" + (indice + 1),
    estudiante: fila.id_estudiante || fila.estudiante || "—",
    materia: fila.materia || "—",
    fechaHora: fechaHora,
    estado: fila.estado || "Asignada",
  };
}

function renderizarTutorias() {
  if (!tutorias.length) {
    tablaTutorias.innerHTML =
      '<tr><td colspan="6">No hay tutorías registradas.</td></tr>';
    return;
  }

  tablaTutorias.innerHTML = tutorias
    .map(function (item) {
      const esCancelada = item.estado === "Cancelada";
      const badge = esCancelada
        ? '<span class="badge-cancel">Cancelada</span>'
        : '<span class="badge-ok">' + item.estado + "</span>";

      const accion = esCancelada
        ? "—"
        : '<button class="btn-cancel" type="button" onclick="cancelarTutoria(\'' +
          item.id +
          "')\">Cancelar</button>";

      return (
        "<tr>" +
        "<td>" + item.id + "</td>" +
        "<td>" + item.estudiante + "</td>" +
        "<td>" + item.materia + "</td>" +
        "<td>" + item.fechaHora + "</td>" +
        "<td>" + badge + "</td>" +
        "<td>" + accion + "</td>" +
        "</tr>"
      );
    })
    .join("");
}

async function cargarTutorias() {
  mensajeEstado.textContent = "Cargando tutorías desde n8n...";
  try {
    const res = await fetch(WEBHOOK_LISTAR, {
      headers: { "ngrok-skip-browser-warning": "true" },
    });
    if (!res.ok) throw new Error("Error HTTP " + res.status);

    const data = await res.json();
    const lista = Array.isArray(data) ? data : data.tutorias || data.data || [];
    tutorias = lista.map(normalizarFila);
    renderizarTutorias();
    mensajeEstado.textContent = "Sincronizado con Google Sheets.";
  } catch (err) {
    renderizarTutorias();
    mensajeEstado.textContent =
      "No se pudo conectar a GET /tutorias (" + err.message + "). Revisa n8n y ngrok.";
  }
}

async function cancelarTutoria(id) {
  mensajeEstado.textContent = "Cancelando " + id + " en n8n...";
  try {
    const res = await fetch(WEBHOOK_CANCELAR, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify({ id: id, id_tutoria: id, estado: "Cancelada" }),
    });
    if (!res.ok) throw new Error("Error HTTP " + res.status);
    mensajeEstado.textContent = "Tutoría " + id + " cancelada en Google Sheets.";
    await cargarTutorias();
  } catch (err) {
    mensajeEstado.textContent =
      "Error al cancelar en n8n (" + err.message + ").";
  }
}

formTutoria.addEventListener("submit", async function (event) {
  event.preventDefault();

  const estudiante = document.getElementById("estudiante").value.trim();
  const materia = document.getElementById("materia").value.trim();
  const fecha = document.getElementById("fecha").value;
  const hora = document.getElementById("hora").value;

  if (!estudiante || !materia || !fecha || !hora) return;

  const nuevaTutoria = {
    id: "TUT-" + Math.floor(100 + Math.random() * 900),
    estudiante: estudiante,
    materia: materia,
    fecha: fecha,
    hora: hora,
    estado: "Asignada",
  };

  mensajeEstado.textContent = "Enviando tutoría a n8n...";
  try {
    const res = await fetch(WEBHOOK_AGENDAR, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "ngrok-skip-browser-warning": "true",
      },
      body: JSON.stringify(nuevaTutoria),
    });
    if (!res.ok) throw new Error("Error HTTP " + res.status);

    formTutoria.reset();
    mensajeEstado.textContent = "Tutoría " + nuevaTutoria.id + " guardada en Google Sheets.";
    await cargarTutorias();
  } catch (err) {
    mensajeEstado.textContent =
      "Error al agendar en n8n (" + err.message + "). Revisa el webhook POST.";
  }
});

cargarTutorias();