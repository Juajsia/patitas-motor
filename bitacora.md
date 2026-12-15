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

---

# Reto 2: Implementación de lista enlazada con cabeza y cola

## 8. Objetivo

Implementar una lista enlazada simple que permita insertar elementos al inicio y al final en tiempo constante O(1), utilizando referencias a la cabeza y a la cola.

También se implementaron métodos para recorrer la lista, convertirla en un arreglo, comprobar si está vacía y obtener su tamaño.

## 9. Cambios de referencias antes de programar

Antes de implementar los métodos se analizaron los seis escenarios posibles.

### A. Agregar al final

**1. Lista vacía**

Antes:

```text
cabeza → null
cola   → null
```

Después de agregar A:

```text
cabeza
   |
   v
  [A] → null
   ^
   |
  cola
```

Ambas referencias apuntan al nuevo nodo.

**2. Lista con un nodo**

Antes:

```text
cabeza
   |
   v
  [A] → null
   ^
   |
  cola
```

Después de agregar B:

```text
cabeza
   |
   v
  [A] → [B] → null
          ^
          |
         cola
```

Se modifica `A.siguiente` y se actualiza `cola`.

**3. Lista con varios nodos**

Antes:

```text
cabeza
   |
   v
  [A] → [B] → [C] → null
                 ^
                 |
                cola
```

Después de agregar D:

```text
cabeza
   |
   v
  [A] → [B] → [C] → [D] → null
                        ^
                        |
                       cola
```

Se conecta el nuevo nodo después del último y se actualiza la cola.

### B. Agregar al inicio

**4. Lista vacía**

Antes:

```text
cabeza → null
cola   → null
```

Después de agregar A:

```text
cabeza
   |
   v
  [A] → null
   ^
   |
  cola
```

Ambas referencias apuntan al nuevo nodo.

**5. Lista con un nodo**

Antes:

```text
cabeza
   |
   v
  [A] → null
   ^
   |
  cola
```

Después de agregar B:

```text
cabeza
   |
   v
  [B] → [A] → null
          ^
          |
         cola
```

Se conecta el nuevo nodo con la antigua cabeza y se actualiza `cabeza`.

**6. Lista con varios nodos**

Antes:

```text
cabeza
   |
   v
  [A] → [B] → [C] → null
                 ^
                 |
                cola
```

Después de agregar D:

```text
cabeza
   |
   v
  [D] → [A] → [B] → [C] → null
                       ^
                       |
                      cola
```

Se conecta el nuevo nodo con la antigua cabeza y se actualiza la cabeza. La cola permanece igual.

## 10. Implementación de la clase ListaEnlazada

Se creó el archivo `src/ListaEnlazada.js`.

La clase contiene tres propiedades:

- `cabeza`: referencia al primer nodo.
- `cola`: referencia al último nodo.
- `tamanio`: cantidad de nodos existentes.

Se implementaron los siguientes métodos:

- `agregarAlFinal(dato)`
- `agregarAlInicio(dato)`
- `recorrer(callback)`
- `aArreglo()`
- `estaVacia()`
- `obtenerTamanio()`

Los métodos de inserción aprovechan las referencias existentes para evitar recorrer la estructura.

## 11. Pruebas realizadas

Se creó el archivo `pruebas/lista.js` para verificar los seis escenarios.

En cada operación se comprobó:

1. El orden de los elementos mediante `aArreglo()`.
2. La referencia de `cabeza`.
3. La referencia de `cola`.
4. El valor de `tamanio`.
5. El resultado de `estaVacia()`.

También se realizó una prueba adicional del método `recorrer()` utilizando una función callback.

Todas las pruebas finalizaron correctamente.

## 12. Análisis de complejidad

Se analizó la complejidad temporal de cada método:

| Método            | Complejidad | Explicación                                   |
| ----------------- | ----------- | --------------------------------------------- |
| Constructor       | O(1)        | Inicializa tres propiedades.                  |
| agregarAlFinal()  | O(1)        | Utiliza directamente la referencia cola.      |
| agregarAlInicio() | O(1)        | Actualiza las referencias sin recorrer nodos. |
| recorrer()        | O(n)        | Visita todos los nodos.                       |
| aArreglo()        | O(n)        | Recorre la lista y copia sus datos.           |
| estaVacia()       | O(1)        | Consulta directamente tamanio.                |
| obtenerTamanio()  | O(1)        | Devuelve la propiedad tamanio.                |

Donde n representa la cantidad de nodos de la lista.

**Complejidad espacial adicional:**

- `agregarAlFinal()` y `agregarAlInicio()`: O(1).
- `recorrer()`: O(1) de espacio auxiliar, suponiendo que el callback no almacena datos.
- `aArreglo()`: O(n), porque crea un arreglo con todos los elementos.

## 13. Conclusiones

Con este reto se amplió la implementación de la lista enlazada del primer ejercicio.

Se comprendió la importancia de mantener referencias tanto al primer nodo como al último para realizar inserciones eficientes.

También se aplicaron funciones callback para recorrer los datos y se realizaron pruebas para verificar que las referencias y el tamaño se mantuvieran correctamente.

La principal ventaja de esta implementación es que permite insertar elementos al inicio y al final en tiempo constante O(1), independientemente de la cantidad de nodos existentes.
