
const ListaEnlazada = require('../src/estructuras/ListaEnlazada');

const atencion1 = {
    fecha: '02/02',
    motivo: 'Vacunación',
    veterinario: 'Dra. Ríos',
    costo: 85000
};

const atencion2 = {
    fecha: '15/03',
    motivo: 'Control de peso',
    veterinario: 'Dr. Gómez',
    costo: 40000
};

const atencion3 = {
    fecha: '20/05',
    motivo: 'Limpieza dental',
    veterinario: 'Dra. Ríos',
    costo: 150000
};

const atencion4 = {
    fecha: '01/01',
    motivo: 'Consulta general',
    veterinario: 'Dr. Gómez',
    costo: 50000
};


function mostrarEstado(lista) {
    console.log('Cabeza:',
        lista.cabeza ? lista.cabeza.dato.motivo : null
    );

    console.log('Cola:',
        lista.cola ? lista.cola.dato.motivo : null
    );

    console.log('Tamaño:', lista.obtenerTamanio());

    console.log('Atenciones:');

    lista.recorrer((dato) => {
        console.log(dato.motivo);
    });

    console.log('-----------------------------');
}

// ==========================================
// CASO 1: Eliminar en una lista vacía
// ==========================================

console.log('\nCASO 1: Eliminar en lista vacía');

const lista1 = new ListaEnlazada();

const eliminado1 = lista1.eliminar(
    dato => dato.motivo === 'Vacunación'
);

console.log('Dato eliminado:', eliminado1);

mostrarEstado(lista1);

// ==========================================
// CASO 2: Eliminar el único nodo
// ==========================================

console.log('\nCASO 2: Eliminar el único nodo');

const lista2 = new ListaEnlazada();

lista2.agregarAlFinal(atencion1);

const eliminado2 = lista2.eliminar(
    dato => dato.motivo === 'Vacunación'
);

console.log('Dato eliminado:', eliminado2);

mostrarEstado(lista2);

// ==========================================
// CASO 3: Eliminar la cabeza
// ==========================================

console.log('\nCASO 3: Eliminar la cabeza');

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal(atencion1);
lista3.agregarAlFinal(atencion2);
lista3.agregarAlFinal(atencion3);

const eliminado3 = lista3.eliminar(
    dato => dato.motivo === 'Vacunación'
);

console.log('Dato eliminado:', eliminado3);

mostrarEstado(lista3);

// ==========================================
// CASO 4: Eliminar la cola
// ==========================================

console.log('\nCASO 4: Eliminar la cola');

const lista4 = new ListaEnlazada();

lista4.agregarAlFinal(atencion1);
lista4.agregarAlFinal(atencion2);
lista4.agregarAlFinal(atencion3);

const eliminado4 = lista4.eliminar(
    dato => dato.motivo === 'Limpieza dental'
);

console.log('Dato eliminado:', eliminado4);

mostrarEstado(lista4);

// ==========================================
// CASO 5: Eliminar un dato inexistente
// ==========================================

console.log('\nCASO 5: Eliminar dato inexistente');

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal(atencion1);
lista5.agregarAlFinal(atencion2);

const eliminado5 = lista5.eliminar(
    dato => dato.motivo === 'Limpieza dental'
);

console.log('Dato eliminado:', eliminado5);

mostrarEstado(lista5);

// ==========================================
// CASO 6: Insertar después de la cola
// ==========================================

console.log('\nCASO 6: Insertar después de la cola');

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal(atencion1);
lista6.agregarAlFinal(atencion2);

const resultado = lista6.insertarDespuesDe(
    dato => dato.motivo === 'Control de peso',
    atencion3
);

console.log('Inserción realizada:', resultado);

mostrarEstado(lista6);

// ==========================================
// PRUEBA ADICIONAL: Buscar una atención
// ==========================================

console.log('\nPRUEBA ADICIONAL: Buscar atención');

const encontrada = lista6.buscar(
    dato => dato.motivo === 'Vacunación'
);

console.log('Atención encontrada:', encontrada);

// ==========================================
// PRUEBA ADICIONAL: Insertar en medio
// ==========================================

console.log('\nPRUEBA ADICIONAL: Insertar en medio');

lista6.insertarDespuesDe(
    dato => dato.motivo === 'Vacunación',
    atencion4
);

mostrarEstado(lista6);

console.log('\nTodas las pruebas finalizaron.');
