// core.tools.ts
/**
 * Enumeración para definir la acción actual en una ficha/formulario.
 */
export var opcionFicha;
(function (opcionFicha) {
    opcionFicha["add"] = "add";
    opcionFicha["edit"] = "edit";
    opcionFicha["delete"] = "delete";
    opcionFicha["read"] = "read";
})(opcionFicha || (opcionFicha = {}));
