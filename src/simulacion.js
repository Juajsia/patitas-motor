
const Recepcion = require('./Recepcion');

const recepcion = new Recepcion();

const DURACION_ATENCION = 20;

function convertirAMinutos(hora) {
    const [horas, minutos] = hora.split(':').map(Number);

    return horas * 60 + minutos;
}

function convertirAHora(minutos) {
    const horas = Math.floor(minutos / 60);
    const restoMinutos = minutos % 60;

    return `${String(horas).padStart(2, '0')}:${String(restoMinutos).padStart(2, '0')}`;
}

const llegadas = [
    {
        hora: '08:00',
        mascota: 'Toby',
        tipo: 'General',
        motivo: 'Control de vacunas'
    },
    {
        hora: '08:05',
        mascota: 'Max',
        tipo: 'General',
        motivo: 'Revisión de piel'
    },
    {
        hora: '08:10',
        mascota: 'Luna',
        tipo: 'Urgencia',
        motivo: 'Intoxicación'
    },
    {
        hora: '08:20',
        mascota: 'Simón',
        tipo: 'General',
        motivo: 'Corte de uñas'
    },
    {
        hora: '08:25',
        mascota: 'Kira',
        tipo: 'Urgencia',
        motivo: 'Herida en pata'
    },
    {
        hora: '08:40',
        mascota: 'Nala',
        tipo: 'General',
        motivo: 'Desparasitación'
    },
    {
        hora: '09:00',
        mascota: 'Rocky',
        tipo: 'Urgencia',
        motivo: 'Dificultad para respirar'
    }
];

const eventos = llegadas.map((turno) => ({
    ...turno,
    horaLlegadaMinutos: convertirAMinutos(turno.hora)
}));

let indiceLlegada = 0;
let turnoActual = null;
let horaFinAtencion = null;

const resultados = [];

console.log('========== SIMULACIÓN DE LA CLÍNICA ==========\n');

while (
    indiceLlegada < eventos.length ||
    turnoActual !== null ||
    !recepcion.urgencias.estaVacia() ||
    !recepcion.generales.estaVacia()
) {
    const proximaLlegada = indiceLlegada < eventos.length
        ? eventos[indiceLlegada].horaLlegadaMinutos
        : Infinity;

    const proximoFin = turnoActual !== null
        ? horaFinAtencion
        : Infinity;

    const tiempoActual = Math.min(proximaLlegada, proximoFin);

    while (
        indiceLlegada < eventos.length &&
        eventos[indiceLlegada].horaLlegadaMinutos === tiempoActual
    ) {
        const turno = eventos[indiceLlegada];

        recepcion.registrarLlegada(turno);

        console.log(
            `[${turno.hora}] Llega ${turno.mascota} (${turno.tipo})`
        );

        indiceLlegada++;
    }

    if (turnoActual !== null && horaFinAtencion === tiempoActual) {
        console.log(
            `[${convertirAHora(tiempoActual)}] Termina atención de ${turnoActual.mascota}`
        );

        turnoActual = null;
        horaFinAtencion = null;
    }

    if (turnoActual === null) {
        const siguiente = recepcion.llamarSiguiente();

        if (siguiente !== null) {
            const horaInicio = tiempoActual;
            const horaFin = horaInicio + DURACION_ATENCION;

            const espera = horaInicio - siguiente.horaLlegadaMinutos;

            turnoActual = siguiente;
            horaFinAtencion = horaFin;

            resultados.push({
                mascota: siguiente.mascota,
                tipo: siguiente.tipo,
                horaLlegada: siguiente.hora,
                horaAtencion: convertirAHora(horaInicio),
                espera
            });

            console.log(
                `[${convertirAHora(horaInicio)}] Se atiende a ${siguiente.mascota} (${siguiente.tipo})`
            );
        }
    }
}


console.log('\n========== REPORTE DE ATENCIONES ==========\n');

resultados.forEach((resultado) => {
    console.log(`Mascota: ${resultado.mascota}`);
    console.log(`Tipo: ${resultado.tipo}`);
    console.log(`Hora de llegada: ${resultado.horaLlegada}`);
    console.log(`Hora de atención: ${resultado.horaAtencion}`);
    console.log(`Tiempo de espera: ${resultado.espera} minutos`);
    console.log('-------------------------------------------');
});


function calcularPromedio(tipo) {
    const turnos = resultados.filter(
        (resultado) => resultado.tipo === tipo
    );

    if (turnos.length === 0) {
        return 0;
    }

    const totalEspera = turnos.reduce(
        (acumulado, resultado) => acumulado + resultado.espera,
        0
    );

    return totalEspera / turnos.length;
}

console.log('\n========== PROMEDIOS DE ESPERA ==========');

console.log(
    `Urgencias: ${calcularPromedio('Urgencia').toFixed(2)} minutos`
);

console.log(
    `Generales: ${calcularPromedio('General').toFixed(2)} minutos`
);
