
const ListaEnlazada = require("../src/estructuras/ListaEnlazada");

// Construye una lista a partir de un arreglo de atenciones.
function crearHistorial(atenciones) {
    const lista = new ListaEnlazada();

    for (const atencion of atenciones) {
        lista.agregarAlFinal(atencion);
    }

    return lista;
}

// Historial de Lola.
const lola = crearHistorial([
    {
        fecha: "02/02",
        motivo: "Vacunación anual",
        veterinario: "Dra. Ríos",
        costo: 85000
    },
    {
        fecha: "15/03",
        motivo: "Control de peso",
        veterinario: "Dr. Gómez",
        costo: 40000
    },
    {
        fecha: "20/05",
        motivo: "Limpieza dental",
        veterinario: "Dra. Ríos",
        costo: 150000
    }
]);

// Historial de Toby.
const toby = crearHistorial([
    {
        fecha: "10/01",
        motivo: "Consulta por cojera",
        veterinario: "Dr. Gómez",
        costo: 60000
    },
    {
        fecha: "12/01",
        motivo: "Radiografía de pata",
        veterinario: "Dr. Gómez",
        costo: 120000
    },
    {
        fecha: "05/04",
        motivo: "Vacunación anual",
        veterinario: "Dra. Ríos",
        costo: 85000
    }
]);

// Historial de Mía.
const mia = crearHistorial([
    {
        fecha: "18/02",
        motivo: "Esterilización",
        veterinario: "Dra. Ríos",
        costo: 280000
    },
    {
        fecha: "25/02",
        motivo: "Control posquirúrgico",
        veterinario: "Dra. Ríos",
        costo: 0
    }
]);

const historiales = [
    { nombre: "Lola", lista: lola, totalEsperado: 275000 },
    { nombre: "Toby", lista: toby, totalEsperado: 265000 },
    { nombre: "Mía", lista: mia, totalEsperado: 280000 }
];

// Comparamos las versiones iterativas y recursivas.
for (const historial of historiales) {
    const { nombre, lista, totalEsperado } = historial;

    console.log(`\n========== ${nombre.toUpperCase()} ==========`);

    // Tamaño.
    console.log(
        "Tamaño iterativo:",
        lista.obtenerTamanio()
    );

    console.log(
        "Tamaño recursivo:",
        lista.tamanioRecursivo()
    );

    // Costo total.
    let totalIterativo = 0;

    lista.recorrer(atencion => {
        totalIterativo += atencion.costo;
    });

    const totalRecursivo = lista.costoTotalRecursivo();

    console.log("Costo iterativo:", totalIterativo);
    console.log("Costo recursivo:", totalRecursivo);
    console.log("Total esperado:", totalEsperado);

    // Búsqueda.
    const condicion = atencion =>
        atencion.motivo.toLowerCase().includes("vacunación");

    console.log(
        "Búsqueda iterativa:",
        lista.buscar(condicion)
    );

    console.log(
        "Búsqueda recursiva:",
        lista.buscarRecursivo(condicion)
    );
}

// Prueba de búsqueda inexistente.
console.log("\n========== BÚSQUEDA INEXISTENTE ==========");

console.log(
    "Resultado:",
    lola.buscarRecursivo(atencion =>
        atencion.motivo === "Peluquería"
    )
);

// Prueba de impresión inversa.
console.log("\n========== HISTORIAL DE LOLA AL REVÉS ==========");
lola.imprimirAlReves();

// Prueba con una lista vacía.
console.log("\n========== LISTA VACÍA ==========");

const vacia = new ListaEnlazada();

console.log("Tamaño:", vacia.tamanioRecursivo());
console.log("Costo:", vacia.costoTotalRecursivo());
console.log("Búsqueda:", vacia.buscarRecursivo(() => true));
console.log("Historial inverso:");
vacia.imprimirAlReves();



console.log("\n========== PRUEBA DE 100.000 NODOS ==========");

const listaGrande = new ListaEnlazada();

for (let i = 1; i <= 100000; i++) {
    listaGrande.agregarAlFinal({
        fecha: "01/01",
        motivo: `Atención ${i}`,
        veterinario: "Dr. Prueba",
        costo: 1000
    });
}

console.log("Nodos creados:", listaGrande.obtenerTamanio());

console.time("Tamaño recursivo con 100.000 nodos");

try {
    const resultado = listaGrande.tamanioRecursivo();
    console.log("Resultado:", resultado);
} catch (error) {
    console.log("Error:", error.name);
    console.log("Mensaje:", error.message);
} finally {
    console.timeEnd("Tamaño recursivo con 100.000 nodos");
}

// Comparamos con el recorrido iterativo.
console.time("Tamaño iterativo con 100.000 nodos");

let cantidad = 0;
let actual = listaGrande.cabeza;

while (actual !== null) {
    cantidad++;
    actual = actual.siguiente;
}

console.log("Resultado iterativo:", cantidad);

console.timeEnd("Tamaño iterativo con 100.000 nodos");
