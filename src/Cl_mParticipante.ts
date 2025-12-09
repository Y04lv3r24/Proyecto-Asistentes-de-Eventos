// Cl_mParticipante.ts
export type TipoParticipante = "Estudiante" | "Docente" | "Familiar" | "Otro";
export type EstadoParticipacion = "Invitado" | "Confirmado" | "Asistente";

export const LISTA_TIPOS: TipoParticipante[] = ["Estudiante", "Docente", "Familiar", "Otro"];
export const LISTA_ESTADOS: EstadoParticipacion[] = ["Invitado", "Confirmado", "Asistente"];

export interface iParticipante {
    nombre: string;
    telefono: string;
    correo: string;
    tipo: TipoParticipante;
    estado: EstadoParticipacion;
    observaciones: string;
}

export default class Cl_mParticipante {
    private _nombre: string;
    private _telefono: string;
    private _correo: string;
    private _tipo: TipoParticipante;
    private _estado: EstadoParticipacion;
    private _observaciones: string;

    constructor(data: iParticipante) {
        this._nombre = data.nombre.trim();
        this._telefono = data.telefono.trim();
        this._correo = data.correo.trim().toLowerCase();
        this._tipo = data.tipo;
        this._estado = data.estado;
        this._observaciones = data.observaciones;
    }

    // Setters y Getters
    set nombre(n: string) { this._nombre = n.trim(); }
    get nombre() { return this._nombre; }

    set telefono(t: string) { this._telefono = t.trim(); }
    get telefono() { return this._telefono; }

    set correo(c: string) { this._correo = c.trim().toLowerCase(); }
    get correo() { return this._correo; }

    set tipo(t: TipoParticipante) { this._tipo = t; }
    get tipo() { return this._tipo; }

    set estado(e: EstadoParticipacion) { this._estado = e; }
    get estado() { return this._estado; }

    set observaciones(o: string) { this._observaciones = o; }
    get observaciones() { return this._observaciones; }

    // --- VALIDACIONES SEGÚN ENUNCIADO ---
    
    get nombreOk(): boolean {
        // Debe contener al menos un espacio para asumir nombre y apellido
        return this.nombre.length > 0 && this.nombre.includes(" ");
    }

    get telefonoOk(): boolean {
        // Formato 04XX-XXXXXXX
        const regex = /^04\d{2}-\d{7}$/;
        return regex.test(this.telefono);
    }

    get correoOk(): boolean {
        // Formato email válido
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(this.correo);
    }

    // Validación global del objeto
    get isValid(): boolean | string {
        if (!this.nombreOk) return "El nombre debe incluir Nombre y Apellido.";
        if (!this.telefonoOk) return "El teléfono debe seguir el formato 04XX-XXXXXXX.";
        if (!this.correoOk) return "El correo electrónico no es válido.";
        if (!LISTA_TIPOS.includes(this.tipo)) return "Tipo de participante inválido.";
        if (!LISTA_ESTADOS.includes(this.estado)) return "Estado de participación inválido.";
        return true;
    }

    toJSON(): iParticipante {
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