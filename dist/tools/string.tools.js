// tools/string.tools.ts
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
function copyToClipboard(text) {
    return __awaiter(this, void 0, void 0, function* () {
        // Lógica para copiar texto al portapapeles
        try {
            yield navigator.clipboard.writeText(text);
            alert("¡Texto copiado al portapapeles!");
        }
        catch (err) {
            console.error("Error al copiar texto:", err);
            alert(`Error al copiar texto. Consulte la consola.`);
        }
    });
}
export { copyToClipboard };
