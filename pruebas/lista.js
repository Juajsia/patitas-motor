
const ListaEnlazada = require('../src/ListaEnlazada');

// Atenciones veterinarias de Lola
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

// Función para mostrar el estado de la lista
function mostrarEstado(lista) {
    console.log('Cabeza:', lista.cabeza ? lista.cabeza.dato.motivo : null);
    console.log('Cola:', lista.cola ? lista.cola.dato.motivo : null);
    console.log('Tamaño:', lista.obtenerTamanio());

    console.log('Atenciones:');

    lista.recorrer((dato) => {
        console.log({
            fecha: dato.fecha,
            motivo: dato.motivo,
            veterinario: dato.veterinario,
            costo: dato.costo
        });
    });

    console.log('-----------------------------');
}

// ==========================================
// CASO 1: Agregar al final de una lista vacía
// ==========================================

console.log('\nCASO 1: Final de lista vacía');

const lista1 = new ListaEnlazada();

lista1.agregarAlFinal(atencion1);

mostrarEstado(lista1);

// ==========================================
// CASO 2: Agregar al final con un nodo
// ==========================================

console.log('\nCASO 2: Final de lista con un nodo');

const lista2 = new ListaEnlazada();

lista2.agregarAlFinal(atencion1);
lista2.agregarAlFinal(atencion2);

mostrarEstado(lista2);

// ==========================================
// CASO 3: Agregar al final con varios nodos
// ==========================================

console.log('\nCASO 3: Final de lista con varios nodos');

const lista3 = new ListaEnlazada();

lista3.agregarAlFinal(atencion1);
lista3.agregarAlFinal(atencion2);
lista3.agregarAlFinal(atencion3);

mostrarEstado(lista3);

// ==========================================
// CASO 4: Agregar al inicio de una lista vacía
// ==========================================

console.log('\nCASO 4: Inicio de lista vacía');

const lista4 = new ListaEnlazada();

lista4.agregarAlInicio(atencion3);

mostrarEstado(lista4);

// ==========================================
// CASO 5: Agregar al inicio con un nodo
// ==========================================

console.log('\nCASO 5: Inicio de lista con un nodo');

const lista5 = new ListaEnlazada();

lista5.agregarAlFinal(atencion3);
lista5.agregarAlInicio(atencion2);

mostrarEstado(lista5);

// ==========================================
// CASO 6: Agregar al inicio con varios nodos
// ==========================================

console.log('\nCASO 6: Inicio de lista con varios nodos');

const lista6 = new ListaEnlazada();

lista6.agregarAlFinal(atencion3);
lista6.agregarAlFinal(atencion2);
lista6.agregarAlFinal(atencion1);

lista6.agregarAlInicio({
    fecha: '01/01',
    motivo: 'Consulta general',
    veterinario: 'Dr. Gómez',
    costo: 50000
});

mostrarEstado(lista6);

// ==========================================
// PRUEBA ADICIONAL: Convertir a arreglo
// ==========================================

console.log('\nPRUEBA ADICIONAL: Convertir a arreglo');

console.log(lista3.aArreglo());

console.log('\nTodas las pruebas finalizaron.');
