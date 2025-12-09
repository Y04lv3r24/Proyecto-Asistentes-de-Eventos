// external.ts

// --- 2. DECLARACIÓN DEL MÓDULO REMOTO ---

// Declaramos la estructura del módulo importado por su URL
declare module "https://example.com/dcyt-db-library" {
    
    // --- 1. INTERFACES DE RESULTADO (MOVIDAS DENTRO DEL MÓDULO) ---

    // Interfaz genérica para la respuesta de una lista
    interface iResultObjects {
        objects: any[]; // Lista de objetos devueltos (registros)
        error: string | false; // Error (string) o éxito (false)
    }

    // Interfaz para el resultado de añadir un registro
    interface iResultAddObject {
        id: number | null; // El ID del nuevo registro insertado
        objects: any[];    // Lista de objetos devueltos
        error: string | false;
    }

    // Interfaz para el resultado de editar o eliminar un registro
    interface iResultEditObject {
        objects: any[];    // Lista de objetos devueltos
        error: string | false;
    }
    
    /**
     * Declaración de la clase Cl_dcytDb (Simulación de la librería de conexión a base de datos)
     */
    class Cl_dcytDb {
        constructor({ aliasCuenta }?: { aliasCuenta?: string })

        /**
         * Añade un nuevo registro a la tabla especificada.
         */
        addRecord({
            tabla,
            registroAlias,
            object,
            callback,
        }: {
            tabla: string;
            registroAlias?: string | null;
            object: {};
            callback: ({ id, objects, error }: iResultAddObject) => void;
        }): void

        /**
         * Edita un registro existente. Requiere que 'object' contenga el campo 'id'.
         */
        editRecord({
            tabla,
            object,
            callback,
        }: {
            tabla: string;
            object: { id: number | null };
            callback: ({ objects, error }: iResultEditObject) => void;
        }): void

        /**
         * Elimina un registro existente. Requiere que 'object' contenga el campo 'id'.
         */
        deleteRecord({
            tabla,
            object,
            callback,
        }: {
            tabla: string;
            object: { id: number | null };
            callback: ({ objects, error }: iResultEditObject) => void;
        }): void

        /**
         * Lista todos los registros de la tabla especificada.
         */
        listRecords({
            tabla,
            callback,
        }: {
            tabla: string;
            callback: ({ objects, error }: iResultObjects) => void;
        }): void
    }

    // Exportar la clase por defecto si se requiere importar la clase completa:
    export default Cl_dcytDb; 
}