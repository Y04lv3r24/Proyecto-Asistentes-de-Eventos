// index.ts
import Cl_mEvento from "./Cl_mEvento.js";
import Cl_vEvento from "./Cl_vEvento.js";
import Cl_controlador from "./Cl_controlador.js";

document.addEventListener("DOMContentLoaded", () => {
    const modelo = new Cl_mEvento();
    const vista = new Cl_vEvento();
    const ctrl = new Cl_controlador(modelo, vista);

    vista.controlador = ctrl; // Enlaza el controlador a la vista
    ctrl.iniciar();         // Inicia la aplicación
});