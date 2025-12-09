// tools/date.tools.ts

function formatearFecha(fechaObj: Date): string {
  // Formato YYYY-MM-DDTHH:MM (compatible con input[type=datetime-local])
  const anio = fechaObj.getFullYear();
  const mes = String(fechaObj.getMonth() + 1).padStart(2, "0");
  const dia = String(fechaObj.getDate()).padStart(2, "0");
  const hora = String(fechaObj.getHours()).padStart(2, "0");
  const minutos = String(fechaObj.getMinutes()).padStart(2, "0");

  return `${anio}-${mes}-${dia}T${hora}:${minutos}`;
}

function ahora(): Date {
  return new Date();
}

export { formatearFecha, ahora };