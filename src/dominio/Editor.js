const Pila = require("../estructuras/Pila");
const RegistroClinico = require("./RegistroClinico");

class Editor {
    constructor(registro = new RegistroClinico()) {
        this.registro = registro;

        this.pilaDeshacer = new Pila();
        this.pilaRehacer = new Pila();
    }

    // Buscar la atención y recordar el dato anterior.
    obtenerAnterior(historial, condicion) {
        let anterior = null;
        let actual = historial.cabeza;

        while (actual !== null) {
            if (condicion(actual.dato)) {
                return {
                    encontrado: actual.dato,
                    anterior: anterior
                };
            }

            anterior = actual.dato;
            actual = actual.siguiente;
        }

        return null;
    }

    // Restaurar una atención en su posición original.
    restaurarAtencion(mascota, atencion, anterior) {
        let historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            this.registro.registrarAtencion(mascota, atencion);
            return;
        }

        if (anterior === null) {
            historial.agregarAlInicio(atencion);
        } else {
            historial.insertarDespuesDe(
                (dato) => dato === anterior,
                atencion
            );
        }
    }

    // Agregar una atención.
    agregar(mascota, atencion) {
        this.registro.registrarAtencion(mascota, atencion);

        this.pilaDeshacer.apilar({
            tipo: 'agregar',
            mascota: mascota,
            atencion: atencion
        });

        // Una acción nueva elimina la posibilidad de rehacer.
        this.pilaRehacer = new Pila();

        return true;
    }

    // Eliminar la primera atención que cumpla la condición.
    eliminar(mascota, condicion) {
        const historial = this.registro.obtenerHistorial(mascota);

        if (historial === null) {
            return null;
        }

        const resultado = this.obtenerAnterior(historial, condicion);

        if (resultado === null) {
            return null;
        }

        const eliminada = historial.eliminar(
            (dato) => dato === resultado.encontrado
        );

        if (eliminada === null) {
            return null;
        }

        this.pilaDeshacer.apilar({
            tipo: 'eliminar',
            mascota: mascota,
            atencion: eliminada,
            anterior: resultado.anterior
        });

        this.pilaRehacer = new Pila();

        return eliminada;
    }

    // Revertir la última acción.
    deshacer() {
        if (this.pilaDeshacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaDeshacer.desapilar();

        if (accion.tipo === 'agregar') {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (historial !== null) {
                historial.eliminar(
                    (dato) => dato === accion.atencion
                );
            }
        } else if (accion.tipo === 'eliminar') {
            this.restaurarAtencion(
                accion.mascota,
                accion.atencion,
                accion.anterior
            );
        }

        this.pilaRehacer.apilar(accion);

        return accion;
    }

    // Volver a aplicar la última acción deshecha.
    rehacer() {
        if (this.pilaRehacer.estaVacia()) {
            return null;
        }

        const accion = this.pilaRehacer.desapilar();

        if (accion.tipo === 'agregar') {
            this.registro.registrarAtencion(
                accion.mascota,
                accion.atencion
            );
        } else if (accion.tipo === 'eliminar') {
            const historial = this.registro.obtenerHistorial(
                accion.mascota
            );

            if (historial !== null) {
                historial.eliminar(
                    (dato) => dato === accion.atencion
                );
            }
        }

        this.pilaDeshacer.apilar(accion);

        return accion;
    }
}

module.exports = Editor;
