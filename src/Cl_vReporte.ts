// Cl_vReporte.ts

import Cl_vGeneral, { tHTMLElement } from "./tools/Cl_vGeneral.js";
import { iReporte } from "./Cl_mReporte.js";
import { LISTA_TIPOS } from "./Cl_mParticipante.js"; 
import Cl_controlador from "./Cl_controlador.js";

export default class Cl_vReporte extends Cl_vGeneral {
    
    // Contenedor principal
    private divVista: HTMLElement;

    // Elementos de Reporte Estadístico (Asume IDs en tu HTML)
    private lblTotal: HTMLElement;      
    private lblAsistentesReales: HTMLElement;
    private lblConfirmados: HTMLElement;
    private lblAusentismo: HTMLElement; 
    private ulAsistentesReales: HTMLElement; // Lista de asistentes reales
    private divDistribucion: HTMLElement; // Distribución por Estado
    private divConteoTipos: HTMLElement; // Conteo por Tipo
    private btVolver: HTMLButtonElement;

    constructor() {
        // ✅ CORRECCIÓN 1: Usamos "vReporte" como ID principal de la vista
        super({ formName: "vReporte" }); 

        // ✅ CORRECCIÓN 2: Buscamos el contenedor principal por el ID corregido
        this.divVista = this.crearHTMLElement("vReporte");
        
        // Elementos de la interfaz (Asegúrate que estos IDs existan en tu HTML)
        this.lblTotal = this.crearHTMLElement("lblR_Total");
        this.lblAsistentesReales = this.crearHTMLElement("lblR_AsistentesReales");
        this.lblConfirmados = this.crearHTMLElement("lblR_Confirmados");
        this.lblAusentismo = this.crearHTMLElement("lblR_Ausentismo");
        this.ulAsistentesReales = this.crearHTMLElement("ulR_AsistentesReales", { type: tHTMLElement.CONTAINER });
        this.divDistribucion = this.crearHTMLElement("divR_Distribucion", { type: tHTMLElement.CONTAINER });
        this.divConteoTipos = this.crearHTMLElement("divR_ConteoTipos", { type: tHTMLElement.CONTAINER });
        
        this.btVolver = this.crearHTMLButtonElement("btR_Volver", {
        // Al hacer clic, le pedimos al controlador que active la vista principal
        onclick: () => this.controlador!.activarVistaPrincipal(),
    });
    }

    public mostrarReporte(datos: iReporte) {
        if(!datos) return;

        // 1. Totales y Porcentajes
        this.lblTotal.innerText = datos.totalRegistros.toString(); // Total de registros procesados
        this.lblAsistentesReales.innerText = datos.distribucionEstados["Asistente"] || "0.00%"; // Asistentes reales
        this.lblConfirmados.innerText = datos.distribucionEstados["Confirmado"] || "0.00%"; // Confirmados
        this.lblAusentismo.innerText = datos.porcentajeAusentismo; // Porcentaje de Ausentismo
        
        // 2. Lista de Asistentes Reales
        this.ulAsistentesReales.innerHTML = "";
        if (datos.asistentesReales.length > 0) {
             datos.asistentesReales.forEach(a => {
                const li = document.createElement("li");
                // Mostrar nombre y tipo
                li.innerText = `${a.nombre} (${a.tipo})`; 
                this.ulAsistentesReales.appendChild(li);
            });
        } else {
             this.ulAsistentesReales.innerHTML = "<li>Ningún participante tiene estado 'Asistente'.</li>";
        }

        // 3. Distribución por Estado
        this.divDistribucion.innerHTML = "<h4>Distribución por Estado:</h4>";
        const ulEstados = document.createElement("ul");
        for (const estado in datos.distribucionEstados) {
            const li = document.createElement("li");
            li.innerText = `${estado}: ${datos.distribucionEstados[estado as keyof typeof datos.distribucionEstados]}`;
            ulEstados.appendChild(li);
        }
        this.divDistribucion.appendChild(ulEstados);


        // 4. Conteo por Tipo
        this.divConteoTipos.innerHTML = "<h4>Conteo por Tipo de Participante:</h4>";
        const ulTipos = document.createElement("ul");
        LISTA_TIPOS.forEach(tipo => {
            const li = document.createElement("li");
            const conteo = datos.conteoTipos[tipo] || 0;
            li.innerText = `${tipo}: ${conteo}`;
            ulTipos.appendChild(li);
        });
        this.divConteoTipos.appendChild(ulTipos);
    }
    
    // Sobreescribir show para asegurar que se refresque el reporte al mostrar
    public show({ ver }: { ver: boolean }) {
        super.show({ ver });
        if(ver && this.controlador) {
            this.mostrarReporte(this.controlador.obtenerEstadisticas());
        }
    }
}