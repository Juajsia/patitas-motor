
const Editor = require('../src/dominio/Editor');

const editor = new Editor();

const A = {
    fecha: '01/06',
    motivo: 'Vacunación',
    veterinario: 'Dra. Ríos',
    costo: 85000
};

const B = {
    fecha: '02/06',
    motivo: 'Control de peso',
    veterinario: 'Dr. Gómez',
    costo: 40000
};

const C = {
    fecha: '03/06',
    motivo: 'Consulta general',
    veterinario: 'Dra. Ríos',
    costo: 50000
};

function obtenerAcciones(pila) {
    const acciones = [];
    let actual = pila.tope;

    while (actual !== null) {
        const accion = actual.dato;

        acciones.push(
            `${accion.tipo} ${accion.atencion.motivo}`
        );

        actual = actual.siguiente;
    }

    return acciones.reverse();
}

function mostrarEstado(paso) {
    const historial = editor.registro.obtenerHistorial('Lola');

    const atenciones = historial
        ? historial.aArreglo().map((atencion) => atencion.motivo)
        : [];

    console.log(`\n========== ${paso} ==========`);

    console.log('Historial de Lola:', atenciones);

    console.log(
        'Pila deshacer:',
        obtenerAcciones(editor.pilaDeshacer)
    );

    console.log(
        'Pila rehacer:',
        obtenerAcciones(editor.pilaRehacer)
    );
}

console.log('\n1. Agregar A');
editor.agregar('Lola', A);
mostrarEstado('Después de agregar A');

console.log('\n2. Agregar B');
editor.agregar('Lola', B);
mostrarEstado('Después de agregar B');

console.log('\n3. Eliminar A');
editor.eliminar(
    'Lola',
    (atencion) => atencion === A
);
mostrarEstado('Después de eliminar A');

console.log('\n4. Deshacer');
editor.deshacer();
mostrarEstado('Después del primer deshacer');

console.log('\n5. Deshacer nuevamente');
editor.deshacer();
mostrarEstado('Después del segundo deshacer');

console.log('\n6. Rehacer');
editor.rehacer();
mostrarEstado('Después del primer rehacer');

console.log('\n7. Agregar C');
editor.agregar('Lola', C);
mostrarEstado('Después de agregar C');

console.log('\n8. Rehacer');
const resultado = editor.rehacer();

console.log(
    resultado === null
        ? 'No hay acciones para rehacer.'
        : 'Se rehízo una acción.'
);

mostrarEstado('Después del último rehacer');

// Comprobar deshacer con la pila vacía en rehacer.
console.log('\n========== PRUEBAS ADICIONALES ==========');

const resultadoRehacer = editor.rehacer();
console.log('Rehacer sin acciones:', resultadoRehacer);

const editorVacio = new Editor();

console.log('Deshacer en editor vacío:', editorVacio.deshacer());
console.log('Rehacer en editor vacío:', editorVacio.rehacer());
