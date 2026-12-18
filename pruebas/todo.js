
const Nodo = require('../src/estructuras/Nodo');
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');
const Cola = require('../src/estructuras/Cola');
const Pila = require('../src/estructuras/Pila');

const RegistroClinico = require('../src/dominio/RegistroClinico');
const Recepcion = require('../src/dominio/Recepcion');
const Editor = require('../src/dominio/Editor');

const {
    catalogo,
    contarServicios,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
} = require('../src/dominio/catalogo');

let exitos = 0;
let fallos = 0;

function probar(nombre, condicion) {
    try {
        if (condicion()) {
            console.log(`OK   - ${nombre}`);
            exitos++;
        } else {
            console.log(`FALLA - ${nombre}`);
            fallos++;
        }
    } catch (error) {
        console.log(`FALLA - ${nombre}: ${error.message}`);
        fallos++;
    }
}

console.log('\n====================================');
console.log('PRUEBAS FINALES - PATITAS MOTOR v1.0');
console.log('====================================');


// 1. NODO
console.log('\n--- Nodo ---');

const nodo = new Nodo('Toby');

probar(
    'Crear nodo con dato',
    () => nodo.dato === 'Toby'
);

probar(
    'El siguiente nodo inicia en null',
    () => nodo.siguiente === null
);


// 2. LISTA ENLAZADA
console.log('\n--- Lista enlazada ---');

const lista = new ListaEnlazada();

probar(
    'Lista vacía inicialmente',
    () => lista.estaVacia()
);

lista.agregarAlFinal({
    motivo: 'Consulta',
    costo: 50000
});

lista.agregarAlFinal({
    motivo: 'Vacunación',
    costo: 80000
});

probar(
    'Agregar elementos al final',
    () => lista.obtenerTamanio() === 2
);

probar(
    'Tamaño recursivo',
    () => lista.tamanioRecursivo() === 2
);

probar(
    'Costo total recursivo',
    () => lista.costoTotalRecursivo() === 130000
);

probar(
    'Búsqueda recursiva existente',
    () => lista.buscarRecursivo(
        atencion => atencion.motivo === 'Consulta'
    )?.costo === 50000
);

probar(
    'Búsqueda recursiva inexistente',
    () => lista.buscarRecursivo(
        atencion => atencion.motivo === 'Peluquería'
    ) === null
);

const eliminado = lista.eliminar(
    atencion => atencion.motivo === 'Consulta'
);

probar(
    'Eliminar elemento existente',
    () => eliminado !== null && lista.obtenerTamanio() === 1
);

probar(
    'Eliminar elemento inexistente',
    () => lista.eliminar(
        atencion => atencion.motivo === 'Cirugía'
    ) === null
);

const listaVacia = new ListaEnlazada();

probar(
    'Tamaño recursivo de lista vacía',
    () => listaVacia.tamanioRecursivo() === 0
);

probar(
    'Costo recursivo de lista vacía',
    () => listaVacia.costoTotalRecursivo() === 0
);


// 3. COLA
console.log('\n--- Cola ---');

const cola = new Cola();

probar(
    'Cola vacía inicialmente',
    () => cola.estaVacia()
);

cola.encolar('Toby');
cola.encolar('Luna');

probar(
    'Ver frente de la cola',
    () => cola.verFrente() === 'Toby'
);

probar(
    'Desencolar respeta FIFO',
    () => cola.desencolar() === 'Toby'
);

probar(
    'Tamaño de cola actualizado',
    () => cola.tamanio() === 1
);

probar(
    'Desencolar último elemento',
    () => cola.desencolar() === 'Luna' && cola.estaVacia()
);

probar(
    'Desencolar cola vacía',
    () => cola.desencolar() === null
);


// 4. PILA
console.log('\n--- Pila ---');

const pila = new Pila();

probar(
    'Pila vacía inicialmente',
    () => pila.estaVacia()
);

pila.apilar('A');
pila.apilar('B');

probar(
    'Ver tope de la pila',
    () => pila.verTope() === 'B'
);

probar(
    'Desapilar respeta LIFO',
    () => pila.desapilar() === 'B'
);

probar(
    'Tamaño de pila actualizado',
    () => pila.tamanio() === 1
);

probar(
    'Desapilar último elemento',
    () => pila.desapilar() === 'A' && pila.estaVacia()
);

probar(
    'Desapilar pila vacía',
    () => pila.desapilar() === null
);


// 5. REGISTRO CLÍNICO
console.log('\n--- Registro clínico ---');

const registro = new RegistroClinico();

const atencion = {
    motivo: 'Consulta general',
    veterinario: 'Dra. Ríos',
    costo: 60000
};

registro.registrarAtencion('Lola', atencion);

probar(
    'Registrar atención',
    () => registro.obtenerHistorial('Lola').obtenerTamanio() === 1
);

probar(
    'Consultar mascota registrada',
    () => registro.obtenerMascotas().includes('Lola')
);

probar(
    'Consultar mascota inexistente',
    () => registro.obtenerHistorial('Toby') === null
);


// 6. RECEPCIÓN
console.log('\n--- Recepción ---');

const recepcion = new Recepcion();

recepcion.registrarLlegada({
    mascota: 'Toby',
    tipo: 'General'
});

recepcion.registrarLlegada({
    mascota: 'Luna',
    tipo: 'Urgencia'
});

probar(
    'Urgencias tienen prioridad',
    () => recepcion.llamarSiguiente().mascota === 'Luna'
);

probar(
    'Después se atiende turno general',
    () => recepcion.llamarSiguiente().mascota === 'Toby'
);

probar(
    'Recepción vacía devuelve null',
    () => recepcion.llamarSiguiente() === null
);


// 7. EDITOR
console.log('\n--- Editor ---');

const editor = new Editor();

editor.agregar('Mía', atencion);

probar(
    'Editor agrega una atención',
    () => editor.registro.obtenerHistorial('Mía').obtenerTamanio() === 1
);

editor.deshacer();

probar(
    'Deshacer elimina la última atención',
    () => editor.registro.obtenerHistorial('Mía').obtenerTamanio() === 0
);

editor.rehacer();

probar(
    'Rehacer recupera la atención',
    () => editor.registro.obtenerHistorial('Mía').obtenerTamanio() === 1
);


// 8. CATÁLOGO
console.log('\n--- Catálogo ---');

probar(
    'Catálogo contiene nueve servicios',
    () => contarServicios(catalogo) === 9
);

probar(
    'Buscar servicio Gata',
    () => buscarServicio(catalogo, 'Gata')?.precio === 280000
);

probar(
    'Buscar servicio inexistente',
    () => buscarServicio(catalogo, 'Peluquería') === null
);

probar(
    'Ruta completa de Gata',
    () => JSON.stringify(rutaDeServicio(catalogo, 'Gata')) ===
        JSON.stringify([
            'Patitas',
            'Cirugías',
            'Esterilización',
            'Gata'
        ])
);

probar(
    'Ruta de servicio inexistente',
    () => rutaDeServicio(catalogo, 'Peluquería') === null
);

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === 'Cirugías'
);

probar(
    'Paquete de Cirugías con descuento',
    () => precioPaquete(cirugias) === 702000
);

probar(
    'Búsqueda de servicios por rango',
    () => serviciosEnRango(catalogo, 80000, 150000).length === 5
);


// RESUMEN
console.log('\n====================================');
console.log('RESUMEN DE PRUEBAS');
console.log('====================================');

console.log(`OK: ${exitos}`);
console.log(`FALLA: ${fallos}`);

if (fallos === 0) {
    console.log('\nTODAS LAS PRUEBAS FUERON SUPERADAS');
} else {
    console.log('\nHAY PRUEBAS QUE NECESITAN REVISIÓN');
    process.exitCode = 1;
}
