
const Nodo = require('./Nodo');

class ListaEnlazada {
    constructor() {
        this.cabeza = null;
        this.cola = null;
        this.tamanio = 0;
    }

    agregarAlFinal(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            this.cola.siguiente = nuevoNodo;
            this.cola = nuevoNodo;
        }

        this.tamanio++;
    }

    agregarAlInicio(dato) {
        const nuevoNodo = new Nodo(dato);

        if (this.estaVacia()) {
            this.cabeza = nuevoNodo;
            this.cola = nuevoNodo;
        } else {
            nuevoNodo.siguiente = this.cabeza;
            this.cabeza = nuevoNodo;
        }

        this.tamanio++;
    }


    buscar(condicion, buscarUltimo = false) {
        let actual = this.cabeza;
        let encontrado = null;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                encontrado = actual.dato;

                if (!buscarUltimo) {
                    return encontrado;
                }
            }

            actual = actual.siguiente;
        }

        return encontrado;
    }

    insertarDespuesDe(condicion, dato) {
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                const nuevoNodo = new Nodo(dato);

                nuevoNodo.siguiente = actual.siguiente;
                actual.siguiente = nuevoNodo;

                if (actual === this.cola) {
                    this.cola = nuevoNodo;
                }

                this.tamanio++;
                return true;
            }

            actual = actual.siguiente;
        }

        return false;
    }

    eliminar(condicion) {
        let anterior = null;
        let actual = this.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {

                const datoEliminado = actual.dato;

                if (anterior === null) {
                    this.cabeza = actual.siguiente;

                    if (actual === this.cola) {
                        this.cola = null;
                    }
                } else {

                    anterior.siguiente = actual.siguiente;
                    if (actual === this.cola) {
                        this.cola = anterior;
                    }
                }

                actual.siguiente = null;
                this.tamanio--;
                return datoEliminado;
            }

            anterior = actual;
            actual = actual.siguiente;
        }

        return null;
    }

    // Recorrer la lista ejecutando un callback
    recorrer(callback) {
        let actual = this.cabeza;

        while (actual !== null) {
            callback(actual.dato);
            actual = actual.siguiente;
        }
    }


    aArreglo() {
        const resultado = [];

        this.recorrer((dato) => {
            resultado.push(dato);
        });

        return resultado;
    }


    estaVacia() {
        return this.tamanio === 0;
    }


    obtenerTamanio() {
        return this.tamanio;
    }

    tamanioRecursivo() {
        function contar(nodo) {
            // Caso base: no quedan nodos.
            if (nodo === null) {
                return 0;
            }

            // Reducción: contamos el nodo actual y avanzamos.
            return 1 + contar(nodo.siguiente);
        }

        return contar(this.cabeza);
    }

    costoTotalRecursivo() {
        function sumar(nodo) {
            // Caso base.
            if (nodo === null) {
                return 0;
            }

            // Combinación: costo actual + costos siguientes.
            return nodo.dato.costo + sumar(nodo.siguiente);
        }

        return sumar(this.cabeza);
    }

    buscarRecursivo(condicion) {
        function buscar(nodo) {
            // Caso base: llegamos al final sin encontrar coincidencias.
            if (nodo === null) {
                return null;
            }

            // Retorno temprano si encontramos el dato.
            if (condicion(nodo.dato)) {
                return nodo.dato;
            }

            // Continuamos con el siguiente nodo.
            return buscar(nodo.siguiente);
        }

        return buscar(this.cabeza);
    }

    imprimirAlReves() {
        function imprimir(nodo) {
            // Caso base.
            if (nodo === null) {
                return;
            }

            // Primero llegamos hasta el último nodo.
            imprimir(nodo.siguiente);

            // Después imprimimos al regresar de las llamadas.
            console.log(nodo.dato);
        }

        imprimir(this.cabeza);
    }
}

module.exports = ListaEnlazada;
