
const catalogo = {
    nombre: "Patitas",
    servicios: [],
    subcategorias: [
        {
            nombre: "Consultas",
            servicios: [
                { nombre: "Consulta general", precio: 60000 },
                { nombre: "Consulta a domicilio", precio: 90000 }
            ],
            subcategorias: [
                {
                    nombre: "Especializada",
                    servicios: [
                        { nombre: "Dermatología", precio: 110000 },
                        { nombre: "Cardiología", precio: 130000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Cirugías",
            servicios: [],
            subcategorias: [
                {
                    nombre: "Esterilización",
                    servicios: [
                        { nombre: "Gata", precio: 280000 },
                        { nombre: "Perra", precio: 350000 }
                    ],
                    subcategorias: []
                },
                {
                    nombre: "Limpieza dental",
                    servicios: [
                        { nombre: "Con anestesia", precio: 150000 }
                    ],
                    subcategorias: []
                }
            ]
        },
        {
            nombre: "Vacunas",
            servicios: [
                { nombre: "Rabia", precio: 45000 },
                { nombre: "Triple felina", precio: 85000 }
            ],
            subcategorias: []
        }
    ]
};

// Cuenta los servicios de una categoría y sus descendientes.
function contarServicios(categoria) {
    let total = categoria.servicios.length;

    for (const subcategoria of categoria.subcategorias) {
        total += contarServicios(subcategoria);
    }

    return total;
}

// Imprime las categorías y sus servicios con sangría.
function listarCatalogo(categoria, nivel = 0) {
    const sangria = " ".repeat(nivel * 2);

    console.log(`${sangria}${categoria.nombre}`);

    for (const servicio of categoria.servicios) {
        const sangriaServicio = " ".repeat((nivel + 1) * 2);

        console.log(
            `${sangriaServicio}- ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`
        );
    }

    for (const subcategoria of categoria.subcategorias) {
        listarCatalogo(subcategoria, nivel + 1);
    }
}

// Calcula la profundidad máxima de una categoría.
function profundidad(categoria) {
    let mayorProfundidad = 0;

    for (const subcategoria of categoria.subcategorias) {
        const profundidadHija = profundidad(subcategoria);

        if (profundidadHija > mayorProfundidad) {
            mayorProfundidad = profundidadHija;
        }
    }

    return mayorProfundidad + 1;
}

// Exportamos el catálogo y las funciones.
module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad
};

// Pruebas de ejecución.
if (require.main === module) {
    console.log("========== CATÁLOGO ORIGINAL ==========");

    console.log(
        "Cantidad de servicios:",
        contarServicios(catalogo)
    );

    console.log(
        "Profundidad:",
        profundidad(catalogo)
    );

    console.log("\nListado del catálogo:");
    listarCatalogo(catalogo);

    // Agregamos Oftalmología dentro de Especializada.
    const consultas = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Consultas"
    );

    const especializada = consultas.subcategorias.find(
        categoria => categoria.nombre === "Especializada"
    );

    especializada.subcategorias.push({
        nombre: "Oftalmología",
        servicios: [
            { nombre: "Examen ocular", precio: 95000 }
        ],
        subcategorias: []
    });

    console.log("\n========== CATÁLOGO ACTUALIZADO ==========");

    console.log(
        "Cantidad de servicios:",
        contarServicios(catalogo)
    );

    console.log(
        "Profundidad:",
        profundidad(catalogo)
    );

    console.log("\nListado del catálogo:");
    listarCatalogo(catalogo);

    // Prueba adicional sobre Cirugías.
    const cirugias = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Cirugías"
    );

    console.log(
        "\nServicios de Cirugías:",
        contarServicios(cirugias)
    );
}
