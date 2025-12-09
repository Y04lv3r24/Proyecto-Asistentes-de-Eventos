// tools/Cl_vGeneral.ts
export const tHTMLElement = {
    CONTAINER: "container",
    INPUT: "input",
    SELECT: "select",
    BUTTON: "button",
    LABEL: "label",
    TABLE: "table",
};
Object.freeze(tHTMLElement);
export default class Cl_vGeneral {
    constructor({ formName }) {
        this._formName = "";
        this._vista = null;
        this._controlador = null;
        this.objects = []; // Elementos con refresh/refill
        this.formName = formName;
        this._vista = this.crearHTMLElement(this.formName, { isForm: true });
        this.show({ ver: false }); // Oculta por defecto
    }
    set formName(formName) {
        this._formName = formName;
    }
    get formName() {
        return this._formName;
    }
    set controlador(controlador) {
        this._controlador = controlador;
    }
    get controlador() {
        return this._controlador;
    }
    get vista() {
        if (!this._vista)
            throw new Error(`La vista ${this.formName} no ha sido inicializada.`);
        return this._vista;
    }
    /** Muestra u oculta la vista principal */
    show({ ver }) {
        this.vista.style.display = ver ? "flex" : "none";
        if (ver) {
            this.refresh();
        }
    }
    /** Ejecuta el refresh en todos los elementos ligados */
    refresh() {
        this.objects.forEach(obj => {
            if (typeof obj.refresh === 'function') {
                obj.refresh();
            }
        });
    }
    // --- MÉTODOS DE CREACIÓN Y BINDING DE ELEMENTOS ---
    // Base
    _crearElemento(id, elementType, options = {}) {
        const el = document.getElementById(id);
        if (!el)
            throw new Error(`Elemento con ID '${id}' no encontrado en el DOM.`);
        if (options.refresh && typeof options.refresh === 'function') {
            el.refresh = options.refresh;
            this.objects.push(el);
        }
        return el;
    }
    // Elementos específicos
    crearHTMLElement(id, options = {}) {
        return this._crearElemento(id, tHTMLElement.CONTAINER, options);
    }
    crearHTMLInputElement(id, options = {}) {
        const el = this._crearElemento(id, tHTMLElement.INPUT, options);
        if (options.oninput && typeof options.oninput === 'function') {
            el.oninput = options.oninput;
        }
        return el;
    }
    crearHTMLButtonElement(id, options = {}) {
        const el = this._crearElemento(id, tHTMLElement.BUTTON, options);
        if (options.onclick && typeof options.onclick === 'function') {
            el.onclick = options.onclick;
        }
        return el;
    }
    crearHTMLLabelElement(id, options = {}) {
        return this._crearElemento(id, tHTMLElement.LABEL, options);
    }
    crearHTMLSelectElement(id, options = {}) {
        const el = this._crearElemento(id, tHTMLElement.SELECT, options);
        // Método 'refill' inyectado
        el.refill = (elementsSource) => {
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
    crearTablaWeb({ divId, elementsSource, labels, attributes, clickExpresion = (item) => item.correo, // Usa correo como clave por defecto
    onedit = () => { }, ondelete = () => { }, }) {
        const divContainer = document.getElementById(divId);
        if (!divContainer)
            throw new Error(`Contenedor de tabla con ID '${divId}' no encontrado.`);
        divContainer.innerHTML = '';
        if (!elementsSource || elementsSource.length === 0) {
            divContainer.innerHTML = '<div>No hay registros para mostrar.</div>';
            return document.createElement('table'); // Devuelve una tabla vacía
        }
        const tabla = document.createElement('table');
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
                cell.textContent = String(item[attr]);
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
