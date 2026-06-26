const form = document.getElementById("registroForm");
const resultado = document.getElementById("resultado");
const limpiarBtn = document.getElementById("limpiarBtn");

const campos = {
  producto: document.getElementById("producto"),
  cantidad: document.getElementById("cantidad"),
  unidad: document.getElementById("unidad"),
  fecha: document.getElementById("fecha"),
  responsable: document.getElementById("responsable"),
};

function limpiarEstado() {
  Object.values(campos).forEach((campo) => campo.classList.remove("campo-error"));
}

function marcarError(campo) {
  campo.classList.add("campo-error");
}

function mostrarMensaje(tipo, contenido) {
  resultado.className = `mensaje ${tipo}`;
  resultado.innerHTML = contenido;
}

function valorLimpio(campo) {
  return campo.value.trim();
}

function escaparHtml(texto) {
  const reemplazos = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;",
  };

  return String(texto).replace(/[&<>"']/g, (caracter) => reemplazos[caracter]);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  limpiarEstado();

  const producto = valorLimpio(campos.producto);
  const cantidadTexto = valorLimpio(campos.cantidad);
  const unidad = campos.unidad.value;
  const fecha = campos.fecha.value;
  const responsable = valorLimpio(campos.responsable);

  const errores = [];
  const advertencias = [];

  if (!producto) {
    errores.push("El producto es obligatorio.");
    marcarError(campos.producto);
  }

  if (!cantidadTexto) {
    errores.push("La cantidad es obligatoria.");
    marcarError(campos.cantidad);
  }

  if (!unidad) {
    errores.push("Debes seleccionar una unidad de medida.");
    marcarError(campos.unidad);
  }

  if (!fecha) {
    errores.push("El dia de registro es obligatorio.");
    marcarError(campos.fecha);
  }

  if (!responsable) {
    errores.push("El responsable es obligatorio.");
    marcarError(campos.responsable);
  }

  const cantidad = Number(cantidadTexto);
  const fechaRegistro = fecha ? new Date(`${fecha}T00:00:00`) : null;
  const hoy = new Date();
  hoy.setHours(0, 0, 0, 0);

  if (cantidadTexto && Number.isNaN(cantidad)) {
    errores.push("La cantidad debe ser un numero valido.");
    marcarError(campos.cantidad);
  } else if (cantidadTexto && cantidad <= 0) {
    errores.push("La cantidad debe ser mayor que cero.");
    marcarError(campos.cantidad);
  } else if (cantidadTexto && cantidad > 100000) {
    advertencias.push("La cantidad es muy alta. Revisa que el dato sea correcto.");
  }

  if (fechaRegistro && fechaRegistro > hoy) {
    errores.push("La fecha no puede estar en el futuro.");
    marcarError(campos.fecha);
  }

  console.log("Diagnostico de validacion:", {
    producto,
    cantidadTexto,
    cantidad,
    unidad,
    fecha,
    responsable,
    errores,
    advertencias,
  });

  if (errores.length > 0) {
    mostrarMensaje(
      "error",
      `<strong>Se encontraron errores:</strong><ul>${errores.map((error) => `<li>${error}</li>`).join("")}</ul>`
    );
    return;
  }

  const resumen = `
    <strong>Registro valido.</strong>
    <p><strong>Producto:</strong> ${escaparHtml(producto)}</p>
    <p><strong>Cantidad:</strong> ${cantidad} ${escaparHtml(unidad)}</p>
    <p><strong>Dia:</strong> ${escaparHtml(fecha)}</p>
    <p><strong>Responsable:</strong> ${escaparHtml(responsable)}</p>
    ${advertencias.length > 0 ? `<p><strong>Advertencia:</strong> ${advertencias.join(" ")}</p>` : ""}
  `;

  mostrarMensaje("exito", resumen);
});

limpiarBtn.addEventListener("click", () => {
  form.reset();
  limpiarEstado();
  mostrarMensaje(
    "neutro",
    "Formulario limpio. Completa nuevamente los datos para ejecutar otra validacion."
  );
});
