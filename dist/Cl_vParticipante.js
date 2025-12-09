// Cl_vParticipante.ts
import Cl_vGeneral from "./tools/Cl_vGeneral.js";
import { LISTA_TIPOS, LISTA_ESTADOS } from "./Cl_mParticipante.js";
import { opcionFicha } from "./tools/core.tools.js";
export default class Cl_vParticipante extends Cl_vGeneral {
    constructor() {
        // 1. CORRECCIÓN PRINCIPAL: El ID del contenedor en HTML es "vParticipante", no "frmParticipante".
        super({ formName: "vParticipante" });
        this.opcion = opcionFicha.add;
        this.correoOriginal = null; // Necesario para la edición
        // Elementos del DOM (IDs deben coincidir con tu HTML)
        // 2. CORRECCIÓN: El ID del título es "lblTituloFicha", no "lblTituloForm".
        this.lblTitulo = this.crearHTMLElement("lblTituloFicha");
        this.inNombre = this.crearHTMLInputElement("inNombre");
        this.inTelefono = this.crearHTMLInputElement("inTelefono");
        this.inCorreo = this.crearHTMLInputElement("inCorreo");
        this.inObservaciones = this.crearHTMLInputElement("inObservaciones");
        // Selects dinámicos
        this.slTipo = this.crearHTMLSelectElement("slTipo");
        this.slTipo.refill(LISTA_TIPOS.map(t => ({ value: t, text: t })));
        this.slEstado = this.crearHTMLSelectElement("slEstado");
        this.slEstado.refill(LISTA_ESTADOS.map(e => ({ value: e, text: e })));
        // 3. CORRECCIÓN: El ID del botón Aceptar es "btAceptar", no "btAceptarForm".
        this.btAceptar = this.crearHTMLButtonElement("btAceptar", {
            onclick: () => this.aceptar()
        });
        // 4. CORRECCIÓN: El ID del botón Cancelar es "btCancelar", no "btCancelarForm".
        this.btCancelar = this.crearHTMLButtonElement("btCancelar", {
            onclick: () => { var _a; return (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.activarVistaPrincipal(); }
        });
    }
    /**
     * Configura y muestra el formulario para agregar o editar.
     * @param opcion 'add' o 'edit'
     * @param data Los datos del participante a editar (si es 'edit')
     */
    configurar({ opcion, data }) {
        this.opcion = opcion;
        this.limpiarFormulario();
        this.inCorreo.disabled = false; // Por defecto habilitado
        this.correoOriginal = null;
        if (opcion === opcionFicha.add) {
            this.lblTitulo.innerText = "Registrar Nuevo Participante";
        }
        else if (opcion === opcionFicha.edit && data) {
            this.lblTitulo.innerText = "Editar Participante";
            this.inNombre.value = data.nombre;
            this.inTelefono.value = data.telefono;
            this.inCorreo.value = data.correo;
            this.slTipo.value = data.tipo;
            this.slEstado.value = data.estado;
            this.inObservaciones.value = data.observaciones;
            this.inCorreo.disabled = true; // Bloqueamos el correo (ID) al editar
            this.correoOriginal = data.correo;
        }
        this.show({ ver: true });
    }
    limpiarFormulario() {
        this.inNombre.value = "";
        this.inTelefono.value = "";
        this.inCorreo.value = "";
        this.slTipo.selectedIndex = 0;
        this.slEstado.selectedIndex = 0;
        this.inObservaciones.value = "";
    }
    getDatos() {
        return {
            nombre: this.inNombre.value,
            telefono: this.inTelefono.value,
            correo: this.inCorreo.value,
            tipo: this.slTipo.value,
            estado: this.slEstado.value,
            observaciones: this.inObservaciones.value
        };
    }
    aceptar() {
        var _a, _b;
        const datos = this.getDatos();
        if (this.opcion === opcionFicha.add) {
            (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.agregarParticipante(datos);
        }
        else if (this.opcion === opcionFicha.edit) {
            if (!this.correoOriginal) {
                alert("Error fatal: Correo original no definido en modo edición.");
                return;
            }
            (_b = this.controlador) === null || _b === void 0 ? void 0 : _b.editarParticipante(this.correoOriginal, datos);
        }
    }
    show({ ver }) {
        super.show({ ver });
    }
}
