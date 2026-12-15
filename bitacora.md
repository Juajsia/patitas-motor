# Bitácora de desarrollo - Patitas Motor

## 1. Descripción del ejercicio

El proyecto Patitas Motor consiste en implementar una lista enlazada simple utilizando JavaScript para almacenar el historial de atenciones veterinarias de Lola, una gata de 4 años.

Cada atención contiene los siguientes datos:

- Fecha de la atención.
- Motivo de la consulta.
- Nombre del veterinario.
- Costo de la atención.

El objetivo es comprender cómo funcionan los nodos, las referencias entre objetos y los recorridos mediante estructuras enlazadas.

## 2. Implementación de los nodos

Se creó la clase `Nodo` en el archivo `src/Nodo.js`.

Esta clase contiene dos propiedades:

- `dato`: almacena el objeto con la información de la atención veterinaria.
- `siguiente`: almacena la referencia al siguiente nodo. Su valor inicial es `null`.

## 3. Atenciones veterinarias de Lola

Se crearon tres atenciones:

| Fecha | Motivo          | Veterinario |    Costo |
| ----- | --------------- | ----------- | -------: |
| 02/02 | Vacunación      | Dra. Ríos   |  $85.000 |
| 15/03 | Control de peso | Dr. Gómez   |  $40.000 |
| 20/05 | Limpieza dental | Dra. Ríos   | $150.000 |

## 4. Diagrama de la lista enlazada

Los tres nodos fueron enlazados manualmente en orden cronológico.

```text
       cabeza
          |
          v
    +-----------+       +-----------+       +-----------+
    |  Nodo 1   |       |  Nodo 2   |       |  Nodo 3   |
    |-----------|       |-----------|       |-----------|
    | Vacunación|       | Control   |       | Limpieza  |
    | $85.000   |       | $40.000   |       | $150.000  |
    +-----------+       +-----------+       +-----------+
          |                   |                   |
          +------------------>|                   |
                              +------------------>|
                                                  |
                                                  v
                                                 null
```

La variable `cabeza` almacena la referencia al primer nodo. Desde allí es posible recorrer toda la estructura siguiendo las referencias `siguiente`.

## 5. Recorrido de la lista

Se implementó un ciclo `while` que comienza desde `cabeza` y avanza mediante la propiedad `siguiente`.

La condición utilizada fue:

`while (actual !== null)`

En cada iteración se imprime la información de la atención actual y posteriormente se avanza al siguiente nodo.

También se realizó un segundo recorrido para acumular el costo de todas las atenciones.

**Resultado esperado:**

- Vacunación: $85.000
- Control de peso: $40.000
- Limpieza dental: $150.000

**Costo total: $275.000**

## 6. Experimento: pérdida de un enlace

Para comprender mejor el funcionamiento de las listas enlazadas, se realizó un experimento en el que se pierde intencionalmente una referencia.

Se modifica el enlace del primer nodo:

`nodo1.siguiente = null;`

El diagrama resultante sería:

```text
       cabeza
          |
          v
    +-----------+
    |  Nodo 1   |
    |-----------|
    | Vacunación|
    | $85.000   |
    +-----------+
          |
          v
         null


    +-----------+       +-----------+
    |  Nodo 2   |       |  Nodo 3   |
    |-----------|       |-----------|
    | Control   |       | Limpieza  |
    | $40.000   |       | $150.000  |
    +-----------+       +-----------+
```

**¿Qué ocurre con el recorrido?**

Al perder el enlace entre el primer y el segundo nodo, el recorrido comienza normalmente desde `cabeza`, pero solamente encuentra el primer nodo.

Cuando el ciclo intenta avanzar, encuentra `null` y termina su ejecución.

Por lo tanto, las atenciones de control de peso y limpieza dental ya no son accesibles mediante el recorrido desde `cabeza`.

Los nodos segundo y tercero siguen existiendo porque todavía conservamos sus referencias en las variables `nodo2` y `nodo3`, pero dejaron de formar parte de la cadena accesible desde el primer nodo.

**Conclusión:**

Este experimento demuestra que las listas enlazadas dependen de las referencias entre sus nodos. Si se pierde un enlace, se puede perder el acceso al resto de la estructura desde la cabeza, aunque los objetos todavía existan en memoria.

## 7. Conclusiones

Con este ejercicio se comprendió:

- Cómo crear nodos mediante clases en JavaScript.
- Cómo almacenar información dentro de los nodos.
- Cómo enlazar objetos mediante referencias.
- Cómo recorrer una lista enlazada utilizando `while`.
- Cómo calcular valores acumulados sin utilizar arreglos.
- La importancia de mantener correctamente las referencias entre nodos.

La implementación permitió comprender el funcionamiento básico de una lista enlazada simple.
