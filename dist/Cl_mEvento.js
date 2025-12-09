// Cl_mEvento.ts (VERSIÓN FINAL Y ROBUSTA)
import Cl_mParticipante from "./Cl_mParticipante.js";
import Cl_mReporte from "./Cl_mReporte.js";
export default class Cl_mEvento {
    constructor() {
        this.KEY_STORAGE = "evento_participantes_data";
        this._participantes = [];
        this._reportador = new Cl_mReporte();
    }
    get participantes() {
        return this._participantes;
    }
    // --- Persistencia (LocalStorage) ---
    cargarDatos(callback) {
        try {
            const data = localStorage.getItem(this.KEY_STORAGE);
            if (data) {
                const json = JSON.parse(data);
                this._participantes = json.map(p => new Cl_mParticipante(p));
            }
            else {
                // Datos de prueba si localStorage está vacío
                this._participantes = [
                    new Cl_mParticipante({
                        nombre: "Ana Pérez",
                        telefono: "0414-1111111",
                        correo: "ana.perez@example.com",
                        tipo: "Estudiante",
                        estado: "Asistente",
                        observaciones: "Llegó temprano"
                    }),
                    new Cl_mParticipante({
                        nombre: "Luis Gómez",
                        telefono: "0414-1111112",
                        correo: "luis.gomez@example.com",
                        tipo: "Docente",
                        estado: "Asistente",
                        observaciones: "Viene con acompañante"
                    }),
                    new Cl_mParticipante({
                        nombre: "Maria Rojas",
                        telefono: "0414-1111113",
                        correo: "maria.rojas@example.com",
                        tipo: "Familiar",
                        estado: "Asistente",
                        observaciones: "Requiere atención especial"
                    }),
                    new Cl_mParticipante({
                        nombre: "Carlos Díaz",
                        telefono: "0414-1111114",
                        correo: "carlos.diaz@example.com",
                        tipo: "Estudiante",
                        estado: "Invitado",
                        observaciones: "Aún sin responder"
                    }),
                    new Cl_mParticipante({
                        nombre: "José Martínez",
                        telefono: "0414-1111115",
                        correo: "jose.martinez@example.com",
                        tipo: "Otro",
                        estado: "Confirmado",
                        observaciones: "Confirmó por WhatsApp"
                    }),
                    new Cl_mParticipante({
                        nombre: "Laura Sánchez",
                        telefono: "0414-1111116",
                        correo: "laura.sanchez@example.com",
                        tipo: "Estudiante",
                        estado: "Asistente",
                        observaciones: "Participa en dinámica inicial"
                    }),
                    new Cl_mParticipante({
                        nombre: "Pedro López",
                        telefono: "0414-1111117",
                        correo: "pedro.lopez@example.com",
                        tipo: "Docente",
                        estado: "Asistente",
                        observaciones: "Trae material de apoyo"
                    }),
                    new Cl_mParticipante({
                        nombre: "Andrea Torres",
                        telefono: "0414-1111118",
                        correo: "andrea.torres@example.com",
                        tipo: "Familiar",
                        estado: "Asistente",
                        observaciones: "Llega 15 min tarde"
                    }),
                    new Cl_mParticipante({
                        nombre: "Miguel Ruiz",
                        telefono: "0414-1111119",
                        correo: "miguel.ruiz@example.com",
                        tipo: "Estudiante",
                        estado: "Confirmado",
                        observaciones: "Pendiente transporte"
                    })
                ];
                this.guardarDatos();
            }
            callback(null);
        }
        catch (e) {
            callback("Error al leer localStorage. Los datos almacenados no tienen el formato JSON correcto.");
        }
    }
    guardarDatos() {
        const data = this._participantes.map(p => p.toJSON());
        localStorage.setItem(this.KEY_STORAGE, JSON.stringify(data));
    }
    // --- CRUD --
    agregarParticipante(data, callback) {
        // 🚨 CORRECCIÓN DEFINITIVA: SANITIZAR LA ENTRADA
        data.correo = data.correo.trim(); // Aseguramos que el correo no tenga espacios al inicio/fin antes de guardarlo.
        // Validación de unicidad
        if (this._participantes.some(p => p.correo.toLowerCase().trim() === data.correo.toLowerCase().trim())) {
            callback("Ya existe un participante con este correo electrónico.");
            return;
        }
        const nuevo = new Cl_mParticipante(data);
        const validacion = nuevo.isValid;
        if (validacion === true) {
            this._participantes.push(nuevo);
            this.guardarDatos();
            callback(null);
        }
        else {
            callback(validacion);
        }
    }
    editarParticipante(correoOriginal, data, callback) {
        // Búsqueda robusta con .trim()
        const normalizedOriginal = correoOriginal.toLowerCase().trim();
        const index = this._participantes.findIndex(p => p.correo.toLowerCase().trim() === normalizedOriginal);
        if (index === -1) {
            callback("Participante no encontrado.");
            return;
        }
        // Validación de cambio de correo
        const normalizedNew = data.correo.toLowerCase().trim();
        if (normalizedOriginal !== normalizedNew &&
            this._participantes.some(p => p.correo.toLowerCase().trim() === normalizedNew)) {
            callback("El nuevo correo ya pertenece a otro participante.");
            return;
        }
        const editado = new Cl_mParticipante(data);
        const validacion = editado.isValid;
        if (validacion === true) {
            this._participantes[index] = editado;
            this.guardarDatos();
            callback(null);
        }
        else {
            callback(validacion);
        }
    }
    eliminarParticipante(correo, callback) {
        // Búsqueda robusta con .trim()
        const normalizedCorreo = correo.toLowerCase().trim();
        const index = this._participantes.findIndex(p => p.correo.toLowerCase().trim() === normalizedCorreo);
        if (index !== -1) {
            this._participantes.splice(index, 1);
            this.guardarDatos();
            callback(null);
        }
        else {
            callback("Participante no encontrado.");
        }
    }
    buscarParticipante(correo) {
        // Búsqueda robusta con .trim()
        const normalizedCorreo = correo.toLowerCase().trim();
        return this._participantes.find(p => p.correo.toLowerCase().trim() === normalizedCorreo);
    }
    // --- REPORTES ---
    obtenerEstadisticas() {
        return this._reportador.generarReporte(this._participantes.map(p => p.toJSON()));
    }
}
