const Cola = require("../estructuras/Cola");


class Recepcion {
    constructor() {
        this.urgencias = new Cola();
        this.generales = new Cola();
    }

    registrarLlegada(turno) {
        if (turno.tipo === 'Urgencia') {
            this.urgencias.encolar(turno);
        } else if (turno.tipo === 'General') {
            this.generales.encolar(turno);
        } else {
            throw new Error(`Tipo de turno no válido: ${turno.tipo}`);
        }
    }

    llamarSiguiente() {
        if (!this.urgencias.estaVacia()) {
            return this.urgencias.desencolar();
        }

        if (!this.generales.estaVacia()) {
            return this.generales.desencolar();
        }

        console.log('No hay mascotas esperando en la sala.');
        return null;
    }
}

module.exports = Recepcion;
