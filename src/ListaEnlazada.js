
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
}

module.exports = ListaEnlazada;
