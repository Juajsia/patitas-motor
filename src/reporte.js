const RegistroClinico = require("./dominio/RegistroClinico");

const registro = new RegistroClinico();

// Datos de las atenciones.
const atenciones = [
    {
        mascota: 'Lola',
        fecha: '02/02',
        motivo: 'Vacunación anual',
        veterinario: 'Dra. Ríos',
        costo: 85000
    },
    {
        mascota: 'Lola',
        fecha: '15/03',
        motivo: 'Control de peso',
        veterinario: 'Dr. Gómez',
        costo: 40000
    },
    {
        mascota: 'Lola',
        fecha: '20/05',
        motivo: 'Limpieza dental',
        veterinario: 'Dra. Ríos',
        costo: 150000
    },
    {
        mascota: 'Toby',
        fecha: '10/01',
        motivo: 'Consulta por cojera',
        veterinario: 'Dr. Gómez',
        costo: 60000
    },
    {
        mascota: 'Toby',
        fecha: '12/01',
        motivo: 'Radiografía de pata',
        veterinario: 'Dr. Gómez',
        costo: 120000
    },
    {
        mascota: 'Toby',
        fecha: '05/04',
        motivo: 'Vacunación anual',
        veterinario: 'Dra. Ríos',
        costo: 85000
    },
    {
        mascota: 'Mía',
        fecha: '18/02',
        motivo: 'Esterilización',
        veterinario: 'Dra. Ríos',
        costo: 280000
    },
    {
        mascota: 'Mía',
        fecha: '25/02',
        motivo: 'Control posquirúrgico',
        veterinario: 'Dra. Ríos',
        costo: 0
    }
];

atenciones.forEach((atencion) => {
    registro.registrarAtencion(atencion.mascota, atencion);
});

function formatoMoneda(valor) {
    return `$${valor.toLocaleString('es-CO')}`;
}

// Generar reporte de cada mascota.
function generarReportes() {
    const mascotas = registro.obtenerMascotas();

    mascotas.forEach((mascota) => {
        const historial = registro.obtenerHistorial(mascota);

        let costoTotal = 0;

        console.log('\n====================================');
        console.log(`HISTORIAL CLÍNICO: ${mascota}`);
        console.log('====================================');

        historial.recorrer((atencion) => {
            console.log(`Fecha: ${atencion.fecha}`);
            console.log(`Motivo: ${atencion.motivo}`);
            console.log(`Veterinario: ${atencion.veterinario}`);
            console.log(`Costo: ${formatoMoneda(atencion.costo)}`);
            console.log('------------------------------------');

            costoTotal += atencion.costo;
        });

        const ultimaVacunacion = historial.buscar(
            (atencion) => atencion.motivo.toLowerCase().includes('vacunación'),
            true
        );

        console.log(`Número de atenciones: ${historial.obtenerTamanio()}`);
        console.log(`Costo total: ${formatoMoneda(costoTotal)}`);

        if (ultimaVacunacion !== null) {
            console.log(
                `Última vacunación: ${ultimaVacunacion.fecha} - ${ultimaVacunacion.motivo}`
            );
        } else {
            console.log('Última vacunación: sin registro');
        }

        console.log('====================================\n');
    });
}

generarReportes();
