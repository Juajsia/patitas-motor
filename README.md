# Patitas Motor 🐾

Proyecto académico desarrollado en JavaScript para administrar
los historiales clínicos de mascotas mediante estructuras
de datos dinámicas.

## Descripción

Patitas Motor permite registrar y consultar las atenciones
veterinarias de diferentes mascotas.

Cada mascota cuenta con un historial independiente implementado
mediante una lista enlazada.

El proyecto permite almacenar atenciones, buscarlas, insertarlas,
eliminarlas y generar reportes con información clínica y financiera.

## Estructuras de datos

### Nodo

Representa cada elemento de una lista enlazada.
Contiene un dato y una referencia al siguiente nodo.

### ListaEnlazada

Implementa una lista enlazada simple con referencias a la cabeza
y la cola, además de un contador de elementos.

Incluye operaciones como:

- Agregar al inicio.
- Agregar al final.
- Recorrer la lista.
- Convertir la lista en un arreglo.
- Buscar elementos.
- Insertar después de un elemento.
- Eliminar elementos.

### RegistroClinico

Administra los historiales de las mascotas mediante un Map.

Cada mascota tiene asociada una ListaEnlazada que almacena
sus atenciones veterinarias.

## Estructura del proyecto

```text
patitas-motor/
├── src/
│   ├── Nodo.js
│   ├── ListaEnlazada.js
│   ├── RegistroClinico.js
│   ├── Cola.js
│   ├── Recepcion.js
│   ├── Pila.js
│   ├── Editor.js
│   ├── reporte.js
│   └── simulacion.js
├── pruebas/
│   ├── nodos.js
│   ├── lista.js
│   ├── cola.js
│   └── editor.js
├── bitacora.md
└── README.md
```

## Requisitos

- Node.js instalado.
- No requiere dependencias externas.

## Ejecución

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd patitas-motor
```

Ejecutar las pruebas de nodos:

```bash
node pruebas/nodos.js
```

Ejecutar las pruebas de listas enlazadas:

```bash
node pruebas/lista.js
```

Generar los reportes clínicos:

```bash
node src/reporte.js
```

## Mascotas registradas

- Lola: 3 atenciones.
- Toby: 3 atenciones.
- Mía: 2 atenciones.

## Autor

Proyecto académico de estructuras de datos.
