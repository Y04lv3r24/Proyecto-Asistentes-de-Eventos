export default class Cl_controlador {
    constructor(modelo, vista) {
        this.modelo = modelo;
        this.vista = vista;
    }
    iniciar() {
        this.modelo.cargarDatos((err) => {
            if (err)
                alert(err);
            this.activarVistaPrincipal();
        });
    }
    activarVistaPrincipal() {
        this.vista.mostrarPrincipal();
        this.vista.mostrarTablas(this.modelo.participantes.map(p => p.toJSON()));
        this.vista.actualizarReporte(this.modelo.obtenerEstadisticas());
        this.vista.vReporte.show({ ver: false });
    }
    agregarParticipante(data) {
        this.modelo.agregarParticipante(data, (error) => {
            if (error) {
                alert("Error al agregar: " + error);
            }
            else {
                alert("Participante agregado con éxito.");
                this.activarVistaPrincipal();
            }
        });
    }
    editarParticipante(correoOriginal, data) {
        this.modelo.editarParticipante(correoOriginal, data, (error) => {
            if (error) {
                alert("Error al editar: " + error);
            }
            else {
                alert("Participante actualizado con éxito.");
                this.activarVistaPrincipal();
            }
        });
    }
    eliminarParticipante(correo) {
        this.modelo.eliminarParticipante(correo, (error) => {
            if (error) {
                alert("Error al eliminar: " + error);
            }
            else {
                alert("Participante eliminado.");
                this.activarVistaPrincipal();
            }
        });
    }
    buscarParticipante(correo) {
        return this.modelo.buscarParticipante(correo);
    }
    obtenerEstadisticas() {
        return this.modelo.obtenerEstadisticas();
    }
    obtenerParticipantes() {
        return this.modelo.participantes.map(p => p.toJSON());
    }
}
