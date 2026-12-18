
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

// Busca un servicio por nombre y devuelve el objeto encontrado.
function buscarServicio(categoria, nombre) {
    // Revisamos primero los servicios de la categoría actual.
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return servicio;
        }
    }

    // Si no está aquí, buscamos en las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        const encontrado = buscarServicio(subcategoria, nombre);

        // Retorno temprano: no seguimos recorriendo si ya apareció.
        if (encontrado !== null) {
            return encontrado;
        }
    }

    return null;
}


// Función auxiliar que construye la ruta recursivamente.
function buscarRuta(categoria, nombre, rutaActual) {
    const nuevaRuta = [...rutaActual, categoria.nombre];

    // Buscamos el servicio en la categoría actual.
    for (const servicio of categoria.servicios) {
        if (servicio.nombre === nombre) {
            return [...nuevaRuta, servicio.nombre];
        }
    }

    // Buscamos en las subcategorías.
    for (const subcategoria of categoria.subcategorias) {
        const rutaEncontrada = buscarRuta(
            subcategoria,
            nombre,
            nuevaRuta
        );

        if (rutaEncontrada !== null) {
            return rutaEncontrada;
        }
    }

    return null;
}


// Función principal que inicia la construcción de la ruta.
function rutaDeServicio(categoria, nombre) {
    return buscarRuta(categoria, nombre, []);
}


// Función auxiliar que suma todos los servicios sin aplicar descuentos.
function sumarServicios(categoria) {
    let total = 0;

    for (const servicio of categoria.servicios) {
        total += servicio.precio;
    }

    for (const subcategoria of categoria.subcategorias) {
        total += sumarServicios(subcategoria);
    }

    return total;
}


// Función principal: aplica el descuento una sola vez.
function precioPaquete(categoria) {
    const total = sumarServicios(categoria);

    return total * 0.90;
}


// Devuelve los servicios cuyo precio está dentro del rango.
function serviciosEnRango(categoria, min, max) {
    const encontrados = [];

    for (const servicio of categoria.servicios) {
        if (servicio.precio >= min && servicio.precio <= max) {
            encontrados.push(servicio);
        }
    }

    for (const subcategoria of categoria.subcategorias) {
        const encontradosEnSubcategoria = serviciosEnRango(
            subcategoria,
            min,
            max
        );

        encontrados.push(...encontradosEnSubcategoria);
    }

    return encontrados;
}

module.exports = {
    catalogo,
    contarServicios,
    listarCatalogo,
    profundidad,
    buscarServicio,
    rutaDeServicio,
    precioPaquete,
    serviciosEnRango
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
    let cirugias = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Cirugías"
    );

    console.log(
        "\nServicios de Cirugías:",
        contarServicios(cirugias)
    );

    console.log("\n========== RETO 10 ==========");

    // 1. Buscar servicios.
    console.log("\n--- Búsqueda de servicios ---");

    console.log(
        "Consulta general:",
        buscarServicio(catalogo, "Consulta general")
    );

    console.log(
        "Gata:",
        buscarServicio(catalogo, "Gata")
    );

    console.log(
        "Peluquería:",
        buscarServicio(catalogo, "Peluquería")
    );


    // 2. Consultar rutas.
    console.log("\n--- Rutas de servicios ---");

    console.log(
        "Ruta de Consulta general:",
        rutaDeServicio(catalogo, "Consulta general")
    );

    console.log(
        "Ruta de Gata:",
        rutaDeServicio(catalogo, "Gata")
    );

    console.log(
        "Ruta de Peluquería:",
        rutaDeServicio(catalogo, "Peluquería")
    );


    // 3. Calcular paquetes.
    console.log("\n--- Precio de paquetes ---");

    cirugias = catalogo.subcategorias.find(
        categoria => categoria.nombre === "Cirugías"
    );

    console.log(
        "Total sin descuento:",
        sumarServicios(cirugias).toLocaleString("es-CO")
    );

    console.log(
        "Paquete de Cirugías con descuento:",
        precioPaquete(cirugias).toLocaleString("es-CO")
    );


    // 4. Buscar servicios por rango.
    console.log("\n--- Servicios entre $80.000 y $150.000 ---");

    const serviciosFiltrados = serviciosEnRango(
        catalogo,
        80000,
        150000
    );

    console.log(serviciosFiltrados);

    console.log("Cantidad encontrada:", serviciosFiltrados.length);

}
