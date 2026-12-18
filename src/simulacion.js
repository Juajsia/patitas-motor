const Editor = require("./dominio/Editor");
const Recepcion = require("./dominio/Recepcion");

const recepcion = new Recepcion();
const editor = new Editor();

const DURACION_ATENCION = 20;

const llegadas = [
    { mascota: 'Toby', tipo: 'General', llegada: 8 * 60 },
    { mascota: 'Max', tipo: 'General', llegada: 8 * 60 + 5 },
    { mascota: 'Luna', tipo: 'Urgencia', llegada: 8 * 60 + 10 },
    { mascota: 'Simón', tipo: 'General', llegada: 8 * 60 + 20 },
    { mascota: 'Kira', tipo: 'Urgencia', llegada: 8 * 60 + 25 },
    { mascota: 'Nala', tipo: 'General', llegada: 8 * 60 + 40 },
    { mascota: 'Rocky', tipo: 'Urgencia', llegada: 9 * 60 }
];

function formatoHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const minutosRestantes = minutos % 60;

    return `${String(horas).padStart(2, '0')}:${String(minutosRestantes).padStart(2, '0')}`;
}

function crearAtencion(turno, horaInicio, horaFin, espera) {
    return {
        fecha: 'Sábado',
        horaInicio: formatoHora(horaInicio),
        horaFin: formatoHora(horaFin),
        motivo: `Consulta ${turno.tipo.toLowerCase()}`,
        tipo: turno.tipo,
        veterinario: 'Dra. Ríos',
        costo: turno.tipo === 'Urgencia' ? 100000 : 50000,
        espera
    };
}

let indiceLlegada = 0;
let tiempoActual = llegadas[0].llegada;
let finAtencion = null;
let turnoActual = null;

const reporte = [];

console.log('====================================');
console.log('       PATITAS - MAÑANA DEL SÁBADO');
console.log('====================================\n');

while (indiceLlegada < llegadas.length || finAtencion !== null) {

    // 1. Determinar el siguiente evento.
    const siguienteLlegada = indiceLlegada < llegadas.length
        ? llegadas[indiceLlegada].llegada
        : Infinity;

    tiempoActual = Math.min(
        siguienteLlegada,
        finAtencion !== null ? finAtencion : Infinity
    );

    // 2. Registrar todas las llegadas del momento actual.
    while (
        indiceLlegada < llegadas.length &&
        llegadas[indiceLlegada].llegada === tiempoActual
    ) {
        const llegada = llegadas[indiceLlegada];

        recepcion.registrarLlegada({
            mascota: llegada.mascota,
            tipo: llegada.tipo,
            horaLlegada: llegada.llegada
        });

        console.log(
            `[${formatoHora(tiempoActual)}] Llega ${llegada.mascota} (${llegada.tipo})`
        );

        indiceLlegada++;
    }

    // 3. Comprobar si terminó la atención actual.
    if (finAtencion !== null && finAtencion === tiempoActual) {
        const atencion = crearAtencion(
            turnoActual,
            turnoActual.horaInicio,
            tiempoActual,
            turnoActual.espera
        );

        console.log(
            `[${formatoHora(tiempoActual)}] Termina atención de ${turnoActual.mascota}`
        );

        // Simulación del error de recepción:
        // La atención de Toby se registra inicialmente en Max.
        if (turnoActual.mascota === 'Toby') {
            console.log('\n--- Corrección de error de recepción ---');

            editor.agregar('Max', atencion);

            console.log('Error: la atención de Toby fue asignada a Max.');
            console.log('Deshaciendo el registro incorrecto...');

            editor.deshacer();

            console.log('Registro incorrecto eliminado.');
            console.log('Registrando la atención en Toby...');

            editor.agregar('Toby', atencion);

            console.log('Atención registrada correctamente en Toby.\n');
        } else {
            editor.agregar(turnoActual.mascota, atencion);
        }

        reporte.push({
            mascota: turnoActual.mascota,
            tipo: turnoActual.tipo,
            llegada: turnoActual.horaLlegada,
            inicio: turnoActual.horaInicio,
            fin: tiempoActual,
            espera: turnoActual.espera
        });

        turnoActual = null;
        finAtencion = null;
    }

    // 4. Si el consultorio está libre, llamar al siguiente.
    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            siguiente.horaInicio = tiempoActual;
            siguiente.espera = tiempoActual - siguiente.horaLlegada;

            turnoActual = siguiente;
            finAtencion = tiempoActual + DURACION_ATENCION;

            console.log(
                `[${formatoHora(tiempoActual)}] Inicia atención de ${turnoActual.mascota}`
            );
        }
    }
}

// 5. Mostrar el reporte final.
console.log('\n====================================');
console.log('           REPORTE FINAL');
console.log('====================================\n');

console.table(
    reporte.map((registro, indice) => ({
        orden: indice + 1,
        mascota: registro.mascota,
        tipo: registro.tipo,
        llegada: formatoHora(registro.llegada),
        inicio: formatoHora(registro.inicio),
        fin: formatoHora(registro.fin),
        espera: `${registro.espera} min`
    }))
);

// 6. Mostrar los historiales clínicos.
console.log('\n====================================');
console.log('       HISTORIALES CLÍNICOS');
console.log('====================================');

for (const mascota of editor.registro.obtenerMascotas()) {
    const historial = editor.registro.obtenerHistorial(mascota);

    console.log(`\n${mascota}:`);
    console.table(historial.aArreglo());
}

// 7. Validar el caso de sala vacía.
console.log('\n====================================');
console.log('       VALIDACIÓN DE SEGURIDAD');
console.log('====================================');

console.log('Intentando llamar a otra mascota...');
const siguiente = recepcion.llamarSiguiente();

console.log('Resultado:', siguiente);
console.log('La simulación finalizó correctamente.');
