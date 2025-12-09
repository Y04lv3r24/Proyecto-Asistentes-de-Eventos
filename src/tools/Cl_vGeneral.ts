// tools/Cl_vGeneral.ts

import Cl_controlador from "../Cl_controlador.js";

// Declaraciones de interfaz global para métodos 'refill' y 'refresh'
declare global {
  interface HTMLSelectElement {
    refill: (elementsSource: any[] | undefined) => void;
  }
  interface HTMLElement {
    refresh: () => void;
  }
}

export const tHTMLElement = {
  CONTAINER: "container",
  INPUT: "input",
  SELECT: "select",
  BUTTON: "button",
  LABEL: "label",
  TABLE: "table",
};
Object.freeze(tHTMLElement);

// Interfaz para la definición de columnas de la tabla (usada en crearTablaWeb)
interface iTablaColumna {
    attribute: string;
    label: string;
    textExpresion?: (data: any) => string;
}

export default class Cl_vGeneral {
  private _formName: string = "";
  private _vista: HTMLElement | null = null;
  private _controlador: Cl_controlador | null = null;
  private objects: HTMLElement[] = []; // Elementos con refresh/refill

  constructor({ formName }: { formName: string }) {
    this.formName = formName;
    this._vista = this.crearHTMLElement(this.formName, { isForm: true });
    this.show({ ver: false }); // Oculta por defecto
  }

  set formName(formName: string) {
    this._formName = formName;
  }
  get formName(): string {
    return this._formName;
  }

  set controlador(controlador: Cl_controlador) {
    this._controlador = controlador;
  }
  get controlador(): Cl_controlador | null {
    return this._controlador;
  }
  get vista(): HTMLElement {
    if (!this._vista) throw new Error(`La vista ${this.formName} no ha sido inicializada.`);
    return this._vista;
  }

  /** Muestra u oculta la vista principal */
  public show({ ver }: { ver: boolean }) {
    this.vista.style.display = ver ? "flex" : "none";
    if (ver) {
      this.refresh();
    }
  }

  /** Ejecuta el refresh en todos los elementos ligados */
  public refresh() {
    this.objects.forEach(obj => {
      if (typeof (obj as any).refresh === 'function') {
        (obj as any).refresh();
      }
    });
  }

  // --- MÉTODOS DE CREACIÓN Y BINDING DE ELEMENTOS ---
  
  // Base
  private _crearElemento(id: string, elementType: string, options: any = {}): HTMLElement {
    const el = document.getElementById(id);
    if (!el) throw new Error(`Elemento con ID '${id}' no encontrado en el DOM.`);
    if (options.refresh && typeof options.refresh === 'function') {
      (el as any).refresh = options.refresh;
      this.objects.push(el);
    }
    return el;
  }

  // Elementos específicos
  public crearHTMLElement(id: string, options: any = {}): HTMLElement {
    return this._crearElemento(id, tHTMLElement.CONTAINER, options);
  }
  public crearHTMLInputElement(id: string, options: any = {}): HTMLInputElement {
    const el = this._crearElemento(id, tHTMLElement.INPUT, options) as HTMLInputElement;
    if (options.oninput && typeof options.oninput === 'function') {
        el.oninput = options.oninput;
    }
    return el;
  }
  public crearHTMLButtonElement(id: string, options: any = {}): HTMLButtonElement {
    const el = this._crearElemento(id, tHTMLElement.BUTTON, options) as HTMLButtonElement;
    if (options.onclick && typeof options.onclick === 'function') {
      el.onclick = options.onclick;
    }
    return el;
  }
  public crearHTMLLabelElement(id: string, options: any = {}): HTMLLabelElement {
    return this._crearElemento(id, tHTMLElement.LABEL, options) as HTMLLabelElement;
  }
  public crearHTMLSelectElement(id: string, options: any = {}): HTMLSelectElement {
    const el = this._crearElemento(id, tHTMLElement.SELECT, options) as HTMLSelectElement;
    
    // Método 'refill' inyectado
    el.refill = (elementsSource: any[] | undefined) => {
        el.innerHTML = "";
        if (elementsSource) {
            elementsSource.forEach(item => {
                const opt = document.createElement('option');
                opt.value = item.value;
                opt.textContent = item.text;
                el.appendChild(opt);
            });
        }
    };
    
    if (options.onchange && typeof options.onchange === 'function') {
        el.onchange = options.onchange;
    }
    return el;
  }
  
  // Tablas
  public crearTablaWeb({
      divId,
      elementsSource,
      labels,
      attributes,
      clickExpresion = (item) => item.correo, // Usa correo como clave por defecto
      onedit = () => {},
      ondelete = () => {},
  }: {
      divId: string;
      elementsSource: any[];
      labels: string[];
      attributes: string[];
      clickExpresion?: (data: any) => string;
      onedit?: (p: { key: string; data: any }) => void;
      ondelete?: (p: { key: string; data: any }) => void;
  }): HTMLTableElement {
      const divContainer = document.getElementById(divId);
      if (!divContainer) throw new Error(`Contenedor de tabla con ID '${divId}' no encontrado.`);

      divContainer.innerHTML = ''; 

      if (!elementsSource || elementsSource.length === 0) {
          divContainer.innerHTML = '<div>No hay registros para mostrar.</div>';
          return document.createElement('table'); // Devuelve una tabla vacía
      }

      const tabla = document.createElement('table') as HTMLTableElement;
      tabla.classList.add('tabla-listado');
      
      // Header
      const thead = tabla.createTHead();
      const rowHeader = thead.insertRow();
      labels.forEach(label => {
          const th = document.createElement('th');
          th.textContent = label;
          rowHeader.appendChild(th);
      });
      // Columna de Acciones
      const thActions = document.createElement('th');
      thActions.textContent = 'Acciones';
      rowHeader.appendChild(thActions);

      // Body
      const tbody = tabla.createTBody();
      elementsSource.forEach(item => {
          const row = tbody.insertRow();
          const key = clickExpresion(item);

          // Datos del elemento
          attributes.forEach(attr => {
              const cell = row.insertCell();
              cell.textContent = String((item as any)[attr]);
          });

          // Botones de acción
          const cellActions = row.insertCell();
          
          const btEdit = document.createElement('button');
          btEdit.textContent = '✏️ Editar';
          btEdit.onclick = (e) => { e.stopPropagation(); onedit({ key, data: item }); };
          cellActions.appendChild(btEdit);

          const btDelete = document.createElement('button');
          btDelete.textContent = '🗑️ Eliminar';
          btDelete.onclick = (e) => { e.stopPropagation(); ondelete({ key, data: item }); };
          cellActions.appendChild(btDelete);
      });

      divContainer.appendChild(tabla);
      return tabla;
  }
}