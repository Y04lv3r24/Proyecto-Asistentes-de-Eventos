// Cl_vEvento.ts
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
import Cl_vParticipante from "./Cl_vParticipante.js";
import Cl_vReporte from "./Cl_vReporte.js";
import { opcionFicha } from "./tools/core.tools.js";
export default class Cl_vEvento extends Cl_vGeneral {
    constructor() {
        super({ formName: "evento" });
        this.filtroActivo = false;
        this.participantesOriginal = [];
        this.vParticipante = new Cl_vParticipante();
        this.vReporte = new Cl_vReporte();
        this.divPrincipal = document.getElementById("evento");
        this.divTabla = this.crearHTMLElement("evento_divTabla", { type: tHTMLElement.CONTAINER });
        this.btAgregar = this.crearHTMLButtonElement("evento_btAgregar", {
            onclick: () => this.irAAgregar()
        });
        this.btVerReporte = this.crearHTMLButtonElement("evento_btVerReporte", {
            onclick: () => this.irAReporte()
        });
        this.btBuscar = this.crearHTMLButtonElement("evento_btBuscar", {
            onclick: () => this.abrirModalBuscar()
        });
        this.btQuitarFiltro = this.crearHTMLButtonElement("evento_btQuitarFiltro", {
            onclick: () => this.quitarFiltro()
        });
        // Modal de búsqueda
        this.modalBuscar = this.crearHTMLElement("modalBuscar");
        this.inBuscarValor = this.crearHTMLInputElement("inBuscarValor");
        this.btBuscarCancelar = this.crearHTMLButtonElement("btBuscarCancelar", {
            onclick: () => this.cerrarModalBuscar()
        });
        this.btBuscarAceptar = this.crearHTMLButtonElement("btBuscarAceptar", {
            onclick: () => this.ejecutarBusqueda()
        });
        // Elementos del resumen del evento
        this.lblResumenTotal = this.crearHTMLElement("lblResumen_Total");
        this.lblResumenAsistentes = this.crearHTMLElement("lblResumen_Asistentes");
        this.lblResumenConfirmados = this.crearHTMLElement("lblResumen_Confirmados");
        this.lblResumenAusentismo = this.crearHTMLElement("lblResumen_Ausentismo");
    }
    get controlador() {
        return super.controlador;
    }
    set controlador(controlador) {
        super.controlador = controlador;
        this.vParticipante.controlador = controlador;
        this.vReporte.controlador = controlador;
    }
    mostrarTablas(participantes) {
        // Guardar la lista original si no hay filtro activo
        if (!this.filtroActivo) {
            this.participantesOriginal = [...participantes];
        }
        this.crearTablaWeb({
            divId: "evento_divTabla",
            elementsSource: participantes,
            labels: ["Nombre", "Teléfono", "Correo", "Tipo", "Estado"],
            attributes: ["nombre", "telefono", "correo", "tipo", "estado"],
            clickExpresion: (item) => item.correo,
            onedit: ({ key }) => this.irAEditar(key),
            ondelete: ({ key }) => this.preguntarEliminar(key),
        });
    }
    actualizarReporte(datos) {
        // Actualizar el resumen del evento en la vista principal
        this.lblResumenTotal.innerText = datos.totalRegistros.toString();
        this.lblResumenAsistentes.innerText = datos.distribucionEstados["Asistente"] || "0.00%";
        this.lblResumenConfirmados.innerText = datos.distribucionEstados["Confirmado"] || "0.00%";
        this.lblResumenAusentismo.innerText = datos.porcentajeAusentismo;
        // Actualizar el reporte detallado
        this.vReporte.mostrarReporte(datos);
    }
    mostrarPrincipal() {
        this.show({ ver: true });
        this.vParticipante.show({ ver: false });
        this.vReporte.show({ ver: false });
    }
    irAAgregar() {
        this.show({ ver: false });
        this.vReporte.show({ ver: false });
        this.vParticipante.configurar({ opcion: opcionFicha.add });
    }
    irAEditar(correo) {
        const correoNormalizado = correo.trim().toLowerCase();
        const p = this.controlador.buscarParticipante(correoNormalizado);
        if (p) {
            this.show({ ver: false });
            this.vReporte.show({ ver: false });
            this.vParticipante.configurar({ opcion: opcionFicha.edit, data: p.toJSON() });
        }
        else {
            alert("Error: Participante no encontrado para edición.");
        }
    }
    preguntarEliminar(correo) {
        var _a;
        const correoNormalizado = correo.trim().toLowerCase();
        if (confirm(`¿Está seguro de eliminar al participante con correo: ${correoNormalizado}?`)) {
            (_a = this.controlador) === null || _a === void 0 ? void 0 : _a.eliminarParticipante(correoNormalizado);
        }
    }
    irAReporte() {
        this.show({ ver: false });
        this.vParticipante.show({ ver: false });
        this.vReporte.show({ ver: true });
    }
    show({ ver }) {
        if (this.divPrincipal) {
            this.divPrincipal.style.display = ver ? "flex" : "none";
        }
        if (ver) {
            this.refresh();
        }
    }
    abrirModalBuscar() {
        this.inBuscarValor.value = "";
        this.modalBuscar.style.display = "flex";
    }
    cerrarModalBuscar() {
        this.modalBuscar.style.display = "none";
    }
    ejecutarBusqueda() {
        const valor = this.inBuscarValor.value.trim().toLowerCase();
        const radioBuscar = document.querySelector('input[name="filtro"]:checked');
        const campo = radioBuscar ? radioBuscar.value : "nombre";
        if (!valor) {
            alert("Por favor ingresa un valor para buscar.");
            return;
        }
        // Filtrar participantes basados en el valor y campo seleccionado
        const participantes = this.participantesOriginal.filter((p) => {
            const valorCampo = String(p[campo] || "").toLowerCase();
            return valorCampo.includes(valor);
        });
        if (participantes.length === 0) {
            alert("No se encontraron participantes con ese criterio.");
            return;
        }
        this.filtroActivo = true;
        this.btBuscar.style.display = "none";
        this.btQuitarFiltro.style.display = "inline-block";
        this.crearTablaWeb({
            divId: "evento_divTabla",
            elementsSource: participantes,
            labels: ["Nombre", "Teléfono", "Correo", "Tipo", "Estado"],
            attributes: ["nombre", "telefono", "correo", "tipo", "estado"],
            clickExpresion: (item) => item.correo,
            onedit: ({ key }) => this.irAEditar(key),
            ondelete: ({ key }) => this.preguntarEliminar(key),
        });
        this.cerrarModalBuscar();
    }
    quitarFiltro() {
        this.filtroActivo = false;
        this.btBuscar.style.display = "inline-block";
        this.btQuitarFiltro.style.display = "none";
        this.refresh();
    }
}
