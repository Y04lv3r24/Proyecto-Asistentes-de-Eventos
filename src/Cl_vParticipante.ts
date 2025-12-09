// Cl_vParticipante.ts
import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
import { LISTA_TIPOS, LISTA_ESTADOS, iParticipante } from "./Cl_mParticipante.js";
import { opcionFicha } from "./tools/core.tools.js";
import Cl_controlador from "./Cl_controlador.js"; 

export default class Cl_vParticipante extends Cl_vGeneral {
    private inNombre: HTMLInputElement;
    private inTelefono: HTMLInputElement;
    private inCorreo: HTMLInputElement;
    private slTipo: HTMLSelectElement;
    private slEstado: HTMLSelectElement;
    private inObservaciones: HTMLInputElement;
    private btAceptar: HTMLButtonElement;
    private btCancelar: HTMLButtonElement;
    private lblTitulo: HTMLElement;
    
    private opcion: opcionFicha = opcionFicha.add;
    private correoOriginal: string | null = null; // Necesario para la edición

    constructor() {
        // 1. CORRECCIÓN PRINCIPAL: El ID del contenedor en HTML es "vParticipante", no "frmParticipante".
        super({ formName: "vParticipante" });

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
            onclick: () => this.controlador?.activarVistaPrincipal() 
        });
    }

    /**
     * Configura y muestra el formulario para agregar o editar.
     * @param opcion 'add' o 'edit'
     * @param data Los datos del participante a editar (si es 'edit')
     */
    public configurar({ opcion, data }: { opcion: opcionFicha, data?: iParticipante }) {
        this.opcion = opcion;
        this.limpiarFormulario();
        this.inCorreo.disabled = false; // Por defecto habilitado
        this.correoOriginal = null;
        
        if (opcion === opcionFicha.add) {
            this.lblTitulo.innerText = "Registrar Nuevo Participante";
        } else if (opcion === opcionFicha.edit && data) {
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

    private limpiarFormulario() {
        this.inNombre.value = "";
        this.inTelefono.value = "";
        this.inCorreo.value = "";
        this.slTipo.selectedIndex = 0;
        this.slEstado.selectedIndex = 0;
        this.inObservaciones.value = "";
    }

    private getDatos(): iParticipante {
        return {
            nombre: this.inNombre.value,
            telefono: this.inTelefono.value,
            correo: this.inCorreo.value,
            tipo: this.slTipo.value as any,
            estado: this.slEstado.value as any,
            observaciones: this.inObservaciones.value
        };
    }

    private aceptar() {
        const datos: iParticipante = this.getDatos();

        if (this.opcion === opcionFicha.add) {
            this.controlador?.agregarParticipante(datos);
        } else if (this.opcion === opcionFicha.edit) {
            if (!this.correoOriginal) {
                alert("Error fatal: Correo original no definido en modo edición.");
                return;
            }
            this.controlador?.editarParticipante(this.correoOriginal, datos);
        }
    }
    
    public show({ ver }: { ver: boolean }) {
        super.show({ ver });
    }
}