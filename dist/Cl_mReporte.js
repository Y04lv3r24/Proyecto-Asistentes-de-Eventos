// Cl_mReporte.ts
import { LISTA_TIPOS, LISTA_ESTADOS } from "./Cl_mParticipante.js";
export default class Cl_mReporte {
    generarReporte(participantes) {
        const total = participantes.length;
        // Inicializar contadores
        let conteoTipos = {};
        LISTA_TIPOS.forEach(tipo => conteoTipos[tipo] = 0);
        let conteoEstados = {};
        LISTA_ESTADOS.forEach(estado => conteoEstados[estado] = 0);
        let asistentesReales = [];
        // Recorrer data una sola vez
        participantes.forEach(p => {
            // Conteo por Tipo
            if (conteoTipos[p.tipo] !== undefined)
                conteoTipos[p.tipo]++;
            // Conteo por Estado
            if (conteoEstados[p.estado] !== undefined)
                conteoEstados[p.estado]++;
            // Lista de Asistentes Reales
            if (p.estado === "Asistente") {
                asistentesReales.push({ nombre: p.nombre, tipo: p.tipo });
            }
        });
        // Cálculos de Porcentajes
        const calcPorcentaje = (val) => total > 0 ? ((val / total) * 100).toFixed(2) + "%" : "0.00%";
        // Distribución de Estados
        const distribucionEstados = {};
        LISTA_ESTADOS.forEach(estado => {
            distribucionEstados[estado] = calcPorcentaje(conteoEstados[estado]);
        });
        // Porcentaje de Ausentismo (Según enunciado: "Invitado" = sin confirmar ni asistir)
        const porcentajeAusentismo = calcPorcentaje(conteoEstados["Invitado"]);
        return {
            totalRegistros: total, // Total de registros procesados
            asistentesReales: asistentesReales,
            porcentajeAusentismo: porcentajeAusentismo,
            distribucionEstados: distribucionEstados,
            conteoTipos: conteoTipos,
        };
    }
}
