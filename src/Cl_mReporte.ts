// Cl_mReporte.ts
import { TipoParticipante, EstadoParticipacion, iParticipante, LISTA_TIPOS, LISTA_ESTADOS } from "./Cl_mParticipante.js";

export interface iReporte {
    totalRegistros: number;
    asistentesReales: { nombre: string, tipo: TipoParticipante }[];
    porcentajeAusentismo: string; // "XX.XX%"
    distribucionEstados: { [key in EstadoParticipacion]?: string }; // "Asistente": "XX%"
    conteoTipos: { [key in TipoParticipante]?: number }; // Conteo numérico por tipo
}

export default class Cl_mReporte {
    
    public generarReporte(participantes: iParticipante[]): iReporte {
        const total = participantes.length;
        
        // Inicializar contadores
        let conteoTipos: { [key in TipoParticipante]?: number } = {};
        LISTA_TIPOS.forEach(tipo => conteoTipos[tipo] = 0);
        
        let conteoEstados: { [key in EstadoParticipacion]?: number } = {};
        LISTA_ESTADOS.forEach(estado => conteoEstados[estado] = 0);
        
        let asistentesReales: { nombre: string, tipo: TipoParticipante }[] = [];

        // Recorrer data una sola vez
        participantes.forEach(p => {
            // Conteo por Tipo
            if (conteoTipos[p.tipo] !== undefined) conteoTipos[p.tipo]!++;
            
            // Conteo por Estado
            if (conteoEstados[p.estado] !== undefined) conteoEstados[p.estado]!++;

            // Lista de Asistentes Reales
            if (p.estado === "Asistente") {
                asistentesReales.push({ nombre: p.nombre, tipo: p.tipo });
            }
        });

        // Cálculos de Porcentajes
        const calcPorcentaje = (val: number) => total > 0 ? ((val / total) * 100).toFixed(2) + "%" : "0.00%";
        
        // Distribución de Estados
        const distribucionEstados: { [key in EstadoParticipacion]?: string } = {};
        LISTA_ESTADOS.forEach(estado => {
            distribucionEstados[estado] = calcPorcentaje(conteoEstados[estado]!);
        });
        
        // Porcentaje de Ausentismo (Según enunciado: "Invitado" = sin confirmar ni asistir)
        const porcentajeAusentismo = calcPorcentaje(conteoEstados["Invitado"]!);
        
        return {
            totalRegistros: total, // Total de registros procesados
            asistentesReales: asistentesReales as any,
            porcentajeAusentismo: porcentajeAusentismo, 
            distribucionEstados: distribucionEstados as any,
            conteoTipos: conteoTipos as any,
        };
    }
}