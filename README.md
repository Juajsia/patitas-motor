# Patitas Motor v1.0

Motor de gestión de una clínica veterinaria desarrollado en JavaScript con Node.js. El proyecto integra estructuras de datos para administrar historiales clínicos, turnos, atención de urgencias, correcciones de registros y un catálogo jerárquico de servicios.

## Características

- Administración de historiales clínicos por mascota.
- Listas enlazadas para almacenar las atenciones.
- Colas FIFO para administrar turnos.
- Prioridad de atención para urgencias.
- Pilas para implementar deshacer y rehacer.
- Catálogo recursivo de servicios y subcategorías.
- Búsqueda de servicios y consulta de sus rutas.
- Cálculo de paquetes con un descuento del 10 %.
- Búsqueda de servicios por rango de precios.
- Operaciones recursivas sobre listas enlazadas.

## Requisitos

- Node.js instalado.
- Git para clonar el repositorio.

No se requieren dependencias externas para ejecutar el motor.

## Estructura del proyecto

```text
patitas-motor/
├── demo.js
├── README.md
├── bitacora.md
├── src/
│   ├── estructuras/
│   │   ├── Nodo.js
│   │   ├── ListaEnlazada.js
│   │   ├── Cola.js
│   │   └── Pila.js
│   └── dominio/
│       ├── RegistroClinico.js
│       ├── Recepcion.js
│       ├── Editor.js
│       └── catalogo.js
└── pruebas/
    ├── nodos.js
    ├── lista.js
    ├── cola.js
    ├── editor.js
    ├── lista-recursiva.js
    └── todo.js
```

## Estructuras implementadas y su uso

### Nodo

Representa cada elemento de una estructura enlazada. Almacena un dato y una referencia al siguiente nodo.

Se utiliza como base para las listas enlazadas, colas y pilas.

### Lista enlazada

Almacena las atenciones del historial clínico de cada mascota.

Permite agregar, recorrer, buscar, insertar y eliminar atenciones. También incorpora operaciones recursivas para contar nodos, sumar costos, buscar elementos e imprimir en orden inverso.

### Cola

Administra los turnos de recepción siguiendo el principio FIFO (_First In, First Out_).

Se utilizan dos colas independientes: una para urgencias y otra para consultas generales.

### Pila

Almacena las acciones realizadas por el editor siguiendo el principio LIFO (_Last In, First Out_).

Permite implementar las operaciones de deshacer y rehacer.

## Módulos del dominio

| Módulo            | Responsabilidad                                 |
| ----------------- | ----------------------------------------------- |
| `RegistroClinico` | Gestionar los historiales de las mascotas.      |
| `Recepcion`       | Administrar turnos y priorizar urgencias.       |
| `Editor`          | Registrar, deshacer y rehacer modificaciones.   |
| `catalogo`        | Consultar servicios, rutas, paquetes y precios. |

## Instalación y ejecución

Clonar el repositorio:

```bash
git clone URL_DEL_REPOSITORIO
```

Ingresar a la carpeta:

```bash
cd patitas-motor
```

Ejecutar la demostración completa:

```bash
node demo.js
```

Ejecutar las pruebas finales:

```bash
node pruebas/todo.js
```

Las pruebas muestran `OK` cuando una verificación se supera y `FALLA` cuando encuentra un resultado incorrecto.

## Demostración

La demostración principal contiene cinco secciones:

1. Visualización jerárquica del catálogo de servicios.
2. Simulación de una mañana de atención con prioridad para urgencias.
3. Corrección de un registro utilizando deshacer y rehacer.
4. Consulta de los historiales clínicos finales.
5. Búsqueda de un servicio, consulta de su ruta y cálculo de un paquete.

## Tabla de complejidades

En la siguiente tabla, `n` representa la cantidad de nodos o elementos recorridos, `h` la profundidad de la estructura recursiva y `s` la cantidad total de servicios.

| Estructura / operación                   |         Tiempo |                    Memoria auxiliar |
| ---------------------------------------- | -------------: | ----------------------------------: |
| Nodo: creación                           |           O(1) |                                O(1) |
| Lista: agregar al inicio                 |           O(1) |                                O(1) |
| Lista: agregar al final                  |           O(1) |                                O(1) |
| Lista: recorrer                          |           O(n) |                                O(1) |
| Lista: convertir a arreglo               |           O(n) |                                O(n) |
| Lista: obtener tamaño almacenado         |           O(1) |                                O(1) |
| Lista: buscar                            |           O(n) |                                O(1) |
| Lista: insertar después de una condición |           O(n) |                                O(1) |
| Lista: eliminar por condición            |           O(n) |                                O(1) |
| Lista: tamaño recursivo                  |           O(n) |                                O(n) |
| Lista: costo total recursivo             |           O(n) |                                O(n) |
| Lista: búsqueda recursiva                |           O(n) |                                O(n) |
| Lista: impresión inversa recursiva       |           O(n) |                                O(n) |
| Cola: encolar                            |           O(1) |                                O(1) |
| Cola: desencolar                         |           O(1) |                                O(1) |
| Cola: consultar frente                   |           O(1) |                                O(1) |
| Pila: apilar                             |           O(1) |                                O(1) |
| Pila: desapilar                          |           O(1) |                                O(1) |
| Pila: consultar tope                     |           O(1) |                                O(1) |
| Registro: consultar mascota por clave    |  O(1) promedio |                                O(1) |
| Registro: registrar atención             |           O(1) |                                O(1) |
| Recepción: registrar llegada             |           O(1) |                                O(1) |
| Recepción: llamar siguiente              |           O(1) |                                O(1) |
| Editor: agregar atención                 |           O(1) |                                O(1) |
| Editor: deshacer / rehacer               | O(n) peor caso | O(1) auxiliar, sin contar las pilas |
| Catálogo: contar servicios               |       O(n + s) |                                O(h) |
| Catálogo: listar servicios               |       O(n + s) |                                O(h) |
| Catálogo: calcular profundidad           |           O(n) |                                O(h) |
| Catálogo: buscar servicio                |       O(n + s) |                                O(h) |
| Catálogo: construir ruta                 |       O(n + s) |                                O(h) |
| Catálogo: calcular paquete               |       O(n + s) |                                O(h) |
| Catálogo: filtrar por rango              |       O(n + s) |                            O(n + s) |

Las complejidades espaciales de las operaciones recursivas consideran la pila de llamadas. En las operaciones de la lista, la memoria auxiliar no incluye los nodos que ya forman parte de la estructura.

En el registro clínico, el acceso por clave utiliza un `Map`, cuya búsqueda tiene complejidad O(1) promedio.

## Pruebas

El archivo `pruebas/todo.js` realiza verificaciones de los casos normales y casos borde de las estructuras y módulos principales.

Entre las verificaciones se encuentran:

- Nodo con dato y referencia inicial nula.
- Lista vacía, inserción, búsqueda y eliminación.
- Cola vacía y prioridad FIFO.
- Pila vacía y comportamiento LIFO.
- Registro y consulta de historiales.
- Prioridad de urgencias en recepción.
- Deshacer y rehacer acciones.
- Búsqueda de servicios existentes e inexistentes.
- Cálculo del paquete de Cirugías.
- Filtrado de servicios por precio.

## Versión

**Patitas Motor v1.0**

Primera versión integrada del motor de gestión veterinaria, desarrollada como proyecto académico de estructuras de datos y algoritmos en JavaScript.
