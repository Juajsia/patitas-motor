
const Recepcion = require('./src/dominio/Recepcion');
const Editor = require('./src/dominio/Editor');

const {
    catalogo,
    listarCatalogo,
    buscarServicio,
    rutaDeServicio,
    precioPaquete
} = require('./src/dominio/catalogo');


// ======================================================
// 1. CATÁLOGO DE SERVICIOS
// ======================================================

console.log('\n========================================');
console.log('1. CATÁLOGO DE SERVICIOS');
console.log('========================================');

listarCatalogo(catalogo);


// ======================================================
// 2. SIMULACIÓN DE LA MAÑANA
// ======================================================

console.log('\n========================================');
console.log('2. SIMULACIÓN DE LA MAÑANA');
console.log('========================================');

const recepcion = new Recepcion();
const editor = new Editor();

const turnos = [
    {
        mascota: 'Toby',
        tipo: 'General',
        hora: '08:00',
        horaLlegadaMinutos: 480,
        motivo: 'Consulta general'
    },
    {
        mascota: 'Max',
        tipo: 'General',
        hora: '08:05',
        horaLlegadaMinutos: 485,
        motivo: 'Control médico'
    },
    {
        mascota: 'Luna',
        tipo: 'Urgencia',
        hora: '08:10',
        horaLlegadaMinutos: 490,
        motivo: 'Dificultad para caminar'
    },
    {
        mascota: 'Simón',
        tipo: 'General',
        hora: '08:20',
        horaLlegadaMinutos: 500,
        motivo: 'Vacunación'
    },
    {
        mascota: 'Kira',
        tipo: 'Urgencia',
        hora: '08:25',
        horaLlegadaMinutos: 505,
        motivo: 'Accidente'
    },
    {
        mascota: 'Nala',
        tipo: 'General',
        hora: '08:40',
        horaLlegadaMinutos: 520,
        motivo: 'Consulta general'
    },
    {
        mascota: 'Rocky',
        tipo: 'Urgencia',
        hora: '09:00',
        horaLlegadaMinutos: 540,
        motivo: 'Dolor intenso'
    }
];

// Registramos todas las llegadas.
for (const turno of turnos) {
    recepcion.registrarLlegada(turno);
    console.log(
        `${turno.hora} - ${turno.mascota} (${turno.tipo})`
    );
}

// Atendemos respetando la prioridad de urgencias.
const DURACION_ATENCION = 20;
let horaActual = 480;

const atencionesRealizadas = [];

function formatoHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    return `${String(horas).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

let turno;

while ((turno = recepcion.llamarSiguiente()) !== null) {
    const horaInicio = Math.max(
        horaActual,
        turno.horaLlegadaMinutos
    );

    const horaFin = horaInicio + DURACION_ATENCION;

    const atencion = {
        fecha: 'Sábado',
        horaInicio: formatoHora(horaInicio),
        horaFin: formatoHora(horaFin),
        motivo: turno.motivo,
        tipo: turno.tipo,
        veterinario: 'Dra. Ríos',
        costo: 85000,
        espera: horaInicio - turno.horaLlegadaMinutos
    };

    editor.agregar(turno.mascota, atencion);

    atencionesRealizadas.push({
        mascota: turno.mascota,
        tipo: turno.tipo,
        llegada: turno.hora,
        inicio: formatoHora(horaInicio),
        espera: atencion.espera
    });

    console.log(
        `${turno.mascota}: ${formatoHora(horaInicio)} - ${formatoHora(horaFin)} | Espera: ${atencion.espera} min`
    );

    horaActual = horaFin;
}

// Promedio de espera por tipo.
for (const tipo of ['Urgencia', 'General']) {
    const grupo = atencionesRealizadas.filter(
        atencion => atencion.tipo === tipo
    );

    const promedio = grupo.reduce(
        (total, atencion) => total + atencion.espera,
        0
    ) / grupo.length;

    console.log(
        `Espera promedio ${tipo}: ${promedio.toFixed(2)} minutos`
    );
}


// ======================================================
// 3. CORRECCIÓN CON DESHACER Y REHACER
// ======================================================

console.log('\n========================================');
console.log('3. CORRECCIÓN CON DESHACER Y REHACER');
console.log('========================================');

const atencionIncorrecta = {
    fecha: 'Sábado',
    motivo: 'Registro asignado por error',
    veterinario: 'Dra. Ríos',
    costo: 50000
};

console.log('Registrando una atención incorrecta en Max...');
editor.agregar('Max', atencionIncorrecta);

console.log('Deshaciendo el registro incorrecto...');
editor.deshacer();

console.log('Registrando la atención en Toby...');
editor.agregar('Toby', {
    ...atencionIncorrecta,
    motivo: 'Control adicional de Toby'
});

console.log('Deshaciendo la última operación...');
editor.deshacer();

console.log('Rehaciendo la última operación...');
editor.rehacer();


// ======================================================
// 4. HISTORIALES FINALES
// ======================================================

console.log('\n========================================');
console.log('4. HISTORIALES FINALES');
console.log('========================================');

const registro = editor.registro;

for (const mascota of registro.obtenerMascotas()) {
    const historial = registro.obtenerHistorial(mascota);

    console.log(`\nHistorial de ${mascota}:`);

    historial.recorrer(atencion => {
        console.log(
            `- ${atencion.motivo} | ${atencion.veterinario} | $${atencion.costo.toLocaleString('es-CO')}`
        );
    });

    console.log(
        'Cantidad de atenciones:',
        historial.obtenerTamanio()
    );

    console.log(
        'Costo total:',
        historial.costoTotalRecursivo().toLocaleString('es-CO')
    );
}


// ======================================================
// 5. BÚSQUEDA, RUTA Y PAQUETE
// ======================================================

console.log('\n========================================');
console.log('5. BÚSQUEDA, RUTA Y PAQUETE');
console.log('========================================');

const servicio = buscarServicio(catalogo, 'Gata');

if (servicio !== null) {
    console.log('Servicio encontrado:', servicio.nombre);

    console.log(
        'Precio:',
        `$${servicio.precio.toLocaleString('es-CO')}`
    );

    console.log(
        'Ruta:',
        rutaDeServicio(catalogo, 'Gata').join(' > ')
    );
} else {
    console.log('Servicio no encontrado.');
}

const cirugias = catalogo.subcategorias.find(
    categoria => categoria.nombre === 'Cirugías'
);

console.log(
    'Precio del paquete de Cirugías:',
    `$${precioPaquete(cirugias).toLocaleString('es-CO')}`
);

console.log('\n========================================');
console.log('DEMOSTRACIÓN FINALIZADA');
console.log('PATITAS MOTOR v1.0');
console.log('========================================');
