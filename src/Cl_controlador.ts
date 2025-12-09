// Cl_controlador.ts
import Cl_mEvento from "./Cl_mEvento.js";
import Cl_vEvento from "./Cl_vEvento.js";
import Cl_mParticipante, { iParticipante } from "./Cl_mParticipante.js";
import { iReporte } from "./Cl_mReporte.js";

export default class Cl_controlador {
    private modelo: Cl_mEvento;
    private vista: Cl_vEvento;

    constructor(modelo: Cl_mEvento, vista: Cl_vEvento) {
        this.modelo = modelo;
        this.vista = vista;
    }

    public iniciar() {
        this.modelo.cargarDatos((err) => {
            if (err) alert(err);
            this.activarVistaPrincipal();
        });
    }

    public activarVistaPrincipal() {
        this.vista.mostrarPrincipal();
        this.vista.mostrarTablas(this.modelo.participantes.map(p => p.toJSON()));
        this.vista.actualizarReporte(this.modelo.obtenerEstadisticas());
        this.vista.vReporte.show({ ver: false });
    }

    public agregarParticipante(data: iParticipante) {
        this.modelo.agregarParticipante(data, (error) => {
            if (error) {
                alert("Error al agregar: " + error);
            } else {
                alert("Participante agregado con éxito.");
                this.activarVistaPrincipal();
            }
        });
    }

    public editarParticipante(correoOriginal: string, data: iParticipante) {
        this.modelo.editarParticipante(correoOriginal, data, (error) => {
            if (error) {
                alert("Error al editar: " + error);
            } else {
                alert("Participante actualizado con éxito.");
                this.activarVistaPrincipal();
            }
        });
    }

    public eliminarParticipante(correo: string) {
        this.modelo.eliminarParticipante(correo, (error) => {
            if (error) {
                alert("Error al eliminar: " + error);
            } else {
                alert("Participante eliminado.");
                this.activarVistaPrincipal();
            }
        });
    }

    public buscarParticipante(correo: string): Cl_mParticipante | undefined {
        return this.modelo.buscarParticipante(correo);
    }
    
    public obtenerEstadisticas(): iReporte {
        return this.modelo.obtenerEstadisticas();
    }
    
    public obtenerParticipantes(): iParticipante[] {
        return this.modelo.participantes.map(p => p.toJSON());
    }
}
