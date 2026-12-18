
const Nodo = require('./Nodo');

class Pila {
    constructor() {
        this.tope = null;
        this.cantidad = 0;
    }

    apilar(dato) {
        const nuevoNodo = new Nodo(dato);

        // El nuevo nodo apunta al antiguo tope.
        nuevoNodo.siguiente = this.tope;

        // Actualizar el tope.
        this.tope = nuevoNodo;

        this.cantidad++;
    }

    desapilar() {
        if (this.estaVacia()) {
            return null;
        }

        // Guardar el dato del nodo superior.
        const dato = this.tope.dato;

        // Mover el tope al siguiente nodo.
        this.tope = this.tope.siguiente;

        this.cantidad--;

        return dato;
    }

    verTope() {
        if (this.estaVacia()) {
            return null;
        }

        return this.tope.dato;
    }

    estaVacia() {
        return this.cantidad === 0;
    }

    tamanio() {
        return this.cantidad;
    }
}

module.exports = Pila;
