
const Cola = require('../src/estructuras/Cola');

const cola = new Cola();

const turnos = [
    {
        mascota: 'Lola',
        tutor: 'Carlos',
        horaLlegada: '08:00',
        motivo: 'Vacunación anual'
    },
    {
        mascota: 'Toby',
        tutor: 'María',
        horaLlegada: '08:10',
        motivo: 'Control veterinario'
    },
    {
        mascota: 'Mía',
        tutor: 'Laura',
        horaLlegada: '08:20',
        motivo: 'Control posquirúrgico'
    },
    {
        mascota: 'Max',
        tutor: 'Andrés',
        horaLlegada: '08:30',
        motivo: 'Consulta general'
    },
    {
        mascota: 'Luna',
        tutor: 'Sofía',
        horaLlegada: '08:40',
        motivo: 'Vacunación'
    }
];


function mostrarEstado() {
    console.log('\nEstado de la cola:');
    console.log(`Tamaño: ${cola.tamanio()}`);

    if (cola.estaVacia()) {
        console.log('La cola está vacía.');
        return;
    }

    console.log(`Frente: ${cola.verFrente().mascota}`);
    console.log(`Final: ${cola.final.dato.mascota}`);
}


console.log('========== ENCOLAR TURNOS ==========');

turnos.forEach((turno) => {
    cola.encolar(turno);
    console.log(`Turno agregado: ${turno.mascota}`);
});

mostrarEstado();

console.log('\n========== ATENDER TURNOS ==========');

while (!cola.estaVacia()) {
    const turnoAtendido = cola.desencolar();

    console.log(
        `${turnoAtendido.mascota} - ${turnoAtendido.horaLlegada} - ${turnoAtendido.motivo}`
    );
}

mostrarEstado();

console.log('\n========== PRUEBAS DE COLA VACÍA ==========');

console.log('Ver frente:', cola.verFrente());
console.log('Desencolar:', cola.desencolar());
console.log('¿Está vacía?:', cola.estaVacia());
console.log('Tamaño:', cola.tamanio());
console.log('Frente:', cola.frente);
console.log('Final:', cola.final);

// ==========================================
// COMPARACIÓN: COLA ENLAZADA VS. ARREGLO
// ==========================================

console.log('\n========== COMPARACIÓN DE RENDIMIENTO ==========');

const cantidadTurnos = 100000;

// Preparar los datos antes de medir.
const turnosPrueba = Array.from(
    { length: cantidadTurnos },
    (_, i) => ({
        mascota: `Mascota ${i + 1}`,
        tutor: `Tutor ${i + 1}`,
        horaLlegada: '09:00',
        motivo: 'Consulta general'
    })
);

// Prueba con Cola enlazada.
const colaPrueba = new Cola();

console.time('Cola - Encolar 100000 turnos');

turnosPrueba.forEach((turno) => {
    colaPrueba.encolar(turno);
});

console.timeEnd('Cola - Encolar 100000 turnos');

console.time('Cola - Desencolar 100000 turnos');

while (!colaPrueba.estaVacia()) {
    colaPrueba.desencolar();
}

console.timeEnd('Cola - Desencolar 100000 turnos');

// Prueba con arreglo.
const arreglo = [];

console.time('Arreglo - Encolar 100000 turnos');

turnosPrueba.forEach((turno) => {
    arreglo.push(turno);
});

console.timeEnd('Arreglo - Encolar 100000 turnos');

console.time('Arreglo - Desencolar 100000 turnos');

while (arreglo.length > 0) {
    arreglo.shift();
}

console.timeEnd('Arreglo - Desencolar 100000 turnos');
