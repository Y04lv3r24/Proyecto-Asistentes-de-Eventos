// tools/string.tools.ts

async function copyToClipboard(text: string): Promise<void> {
  // Lógica para copiar texto al portapapeles
  try {
    await navigator.clipboard.writeText(text);
    alert("¡Texto copiado al portapapeles!");
  } catch (err) {
    console.error("Error al copiar texto:", err);
    alert(`Error al copiar texto. Consulte la consola.`);
  }
}

export { copyToClipboard };