export const LISTA_TIPOS = ["Estudiante", "Docente", "Familiar", "Otro"];
export const LISTA_ESTADOS = ["Invitado", "Confirmado", "Asistente"];
export default class Cl_mParticipante {
    constructor(data) {
        this._nombre = data.nombre.trim();
        this._telefono = data.telefono.trim();
        this._correo = data.correo.trim().toLowerCase();
        this._tipo = data.tipo;
        this._estado = data.estado;
        this._observaciones = data.observaciones;
    }
    // Setters y Getters
    set nombre(n) { this._nombre = n.trim(); }
    get nombre() { return this._nombre; }
    set telefono(t) { this._telefono = t.trim(); }
    get telefono() { return this._telefono; }
    set correo(c) { this._correo = c.trim().toLowerCase(); }
    get correo() { return this._correo; }
    set tipo(t) { this._tipo = t; }
    get tipo() { return this._tipo; }
    set estado(e) { this._estado = e; }
    get estado() { return this._estado; }
    set observaciones(o) { this._observaciones = o; }
    get observaciones() { return this._observaciones; }
    // --- VALIDACIONES SEGÚN ENUNCIADO ---
    get nombreOk() {
        // Debe contener al menos un espacio para asumir nombre y apellido
        return this.nombre.length > 0 && this.nombre.includes(" ");
    }
    get telefonoOk() {
        // Formato 04XX-XXXXXXX
        const regex = /^04\d{2}-\d{7}$/;
        return regex.test(this.telefono);
    }
    get correoOk() {
        // Formato email válido
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(this.correo);
    }
    // Validación global del objeto
    get isValid() {
        if (!this.nombreOk)
            return "El nombre debe incluir Nombre y Apellido.";
        if (!this.telefonoOk)
            return "El teléfono debe seguir el formato 04XX-XXXXXXX.";
        if (!this.correoOk)
            return "El correo electrónico no es válido.";
        if (!LISTA_TIPOS.includes(this.tipo))
            return "Tipo de participante inválido.";
        if (!LISTA_ESTADOS.includes(this.estado))
            return "Estado de participación inválido.";
        return true;
    }
    toJSON() {
        return {
            nombre: this._nombre,
            telefono: this._telefono,
            correo: this._correo,
            tipo: this._tipo,
            estado: this._estado,
            observaciones: this._observaciones
        };
    }
}
