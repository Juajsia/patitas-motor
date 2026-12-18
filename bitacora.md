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

---

# Reto 3: Búsqueda, inserción y eliminación de nodos

## 14. Objetivo

Ampliar la implementación de la lista enlazada para permitir buscar atenciones, insertar nuevos nodos después de uno existente y eliminar nodos mediante funciones de condición.

También se trabajó con los casos borde relacionados con la cabeza, la cola y las listas vacías.

## 15. Análisis de las eliminaciones

Antes de programar se analizaron los tres escenarios principales de eliminación.

### Caso 1. Eliminar la cabeza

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

Después:

```text
cabeza
   |
   v
  [B] → [C] → null
          ^
          |
         cola
```

Se actualiza la referencia `cabeza` para que apunte al segundo nodo. La cola permanece igual.

### Caso 2. Eliminar un nodo intermedio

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

Después:

```text
cabeza
   |
   v
  [A] ─────→ [C] → null
                 ^
                 |
                cola
```

El nodo anterior al eliminado actualiza su referencia `siguiente` para apuntar directamente al siguiente nodo.

### Caso 3. Eliminar la cola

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

Después:

```text
cabeza
   |
   v
  [A] → [B] → null
          ^
          |
         cola
```

Se actualiza la cola para que apunte al nodo anterior y su propiedad `siguiente` queda en `null`.

## 16. Métodos implementados

Se modificó el archivo `src/ListaEnlazada.js` y se agregaron tres métodos:

### buscar(condicion)

Recorre la lista hasta encontrar el primer dato que cumpla la condición.

Devuelve el dato encontrado o `null` si no existe.

### insertarDespuesDe(condicion, dato)

Busca el primer nodo que cumpla la condición e inserta un nuevo nodo después de él.

Si el nodo encontrado es la cola, se actualiza la referencia `cola`.

Devuelve `true` si la inserción fue exitosa y `false` si no se encontró el nodo.

### eliminar(condicion)

Utiliza dos referencias:

- `anterior`: representa el nodo anterior al actual.
- `actual`: representa el nodo que se está evaluando.

Cuando encuentra el nodo solicitado, actualiza las referencias para retirarlo de la lista.

Devuelve el dato eliminado o `null` si no encuentra coincidencias.

## 17. Pruebas realizadas

Se actualizaron las pruebas en `pruebas/lista.js`, utilizando las atenciones veterinarias de Lola.

Se verificaron los siguientes escenarios:

1. Eliminar un elemento de una lista vacía.
2. Eliminar el único nodo de la lista.
3. Eliminar la cabeza.
4. Eliminar la cola.
5. Intentar eliminar un elemento inexistente.
6. Insertar un elemento después de la cola.

Después de cada operación se revisaron las referencias `cabeza` y `cola`, el tamaño y el orden de las atenciones.

También se realizaron pruebas adicionales de búsqueda e inserción en una posición intermedia.

## 18. Análisis de complejidad

| Método              | Complejidad | Explicación                               |
| ------------------- | ----------- | ----------------------------------------- |
| buscar()            | O(n)        | Puede recorrer todos los nodos.           |
| insertarDespuesDe() | O(n)        | Necesita buscar el nodo donde insertar.   |
| eliminar()          | O(n)        | Necesita encontrar el nodo y su anterior. |
| recorrer()          | O(n)        | Visita todos los nodos.                   |
| aArreglo()          | O(n)        | Copia los datos de todos los nodos.       |
| estaVacia()         | O(1)        | Consulta el tamaño.                       |
| obtenerTamanio()    | O(1)        | Devuelve el tamaño almacenado.            |
| agregarAlFinal()    | O(1)        | Utiliza la referencia cola.               |
| agregarAlInicio()   | O(1)        | Actualiza directamente la cabeza.         |

### ¿Por qué eliminar la cola requiere O(n)?

En una lista simplemente enlazada, cada nodo solamente conoce al siguiente.

Aunque tenemos una referencia directa a la cola, no podemos acceder directamente al nodo anterior.

Por esta razón, debemos comenzar desde `cabeza` y recorrer los nodos hasta encontrar aquel cuyo siguiente sea la cola.

En el peor escenario tendremos que visitar todos los nodos, por lo que la operación tiene complejidad O(n).

## 19. Conclusiones

En este reto se ampliaron las operaciones disponibles en nuestra lista enlazada.

Se aprendió a buscar información utilizando funciones de condición, insertar nodos en posiciones específicas y eliminar elementos sin perder la conexión entre los nodos restantes.

También se comprendió la importancia de utilizar referencias al nodo anterior y al nodo actual para realizar correctamente las eliminaciones.

Finalmente, se identificó que eliminar la cola tiene una complejidad O(n) debido a que la estructura no almacena referencias hacia los nodos anteriores.

# Reto 4: Integración de historiales clínicos

## 1. Objetivo

Integrar los historiales de varias mascotas en un registro clínico,
utilizando listas enlazadas para almacenar sus atenciones.

También se generan reportes con el número de atenciones, el costo
total y la última vacunación registrada.

## 2. Estructura utilizada

Se implementó la clase RegistroClinico, que utiliza un Map para
almacenar los historiales de las mascotas.

Cada mascota tiene asociada una ListaEnlazada independiente.

Ejemplo de la estructura:

RegistroClinico
|
|-- Lola -> ListaEnlazada
| |-- Vacunación anual
| |-- Control de peso
| |-- Limpieza dental
|
|-- Toby -> ListaEnlazada
| |-- Consulta por cojera
| |-- Radiografía de pata
| |-- Vacunación anual
|
|-- Mía -> ListaEnlazada
|-- Esterilización
|-- Control posquirúrgico

## 3. Composición de clases

RegistroClinico utiliza objetos de la clase ListaEnlazada
para almacenar las atenciones de cada mascota.

El Map funciona como índice para localizar rápidamente
el historial correspondiente a cada nombre.

## 4. Generación de reportes

Se implementó el archivo reporte.js, encargado de:

- Cargar las ocho atenciones proporcionadas.
- Registrar cada atención en su respectivo historial.
- Recorrer las listas para mostrar los registros.
- Calcular el número de atenciones.
- Calcular el costo total.
- Encontrar la última vacunación utilizando buscar.

## 5. Comparación entre lista enlazada y arreglo

| Operación               | Lista enlazada | Arreglo         |
| ----------------------- | -------------- | --------------- |
| Agregar al final        | O(1)           | O(1) amortizado |
| Agregar al inicio       | O(1)           | O(n)            |
| Acceder a la atención k | O(n)           | O(1)            |
| Buscar un elemento      | O(n)           | O(n)            |
| Eliminar el primero     | O(1)           | O(n)            |

### Análisis de las operaciones

**Agregar al final:**
La lista enlazada utiliza una referencia a la cola, por lo que
puede insertar un nodo directamente. El arreglo tiene un costo
O(1) amortizado, aunque ocasionalmente necesita redimensionarse.

**Agregar al inicio:**
La lista enlazada solamente actualiza la cabeza. En un arreglo,
los demás elementos deben desplazarse para abrir espacio.

**Acceder a la atención k:**
En una lista enlazada es necesario recorrer los nodos desde
la cabeza hasta encontrar la posición. En un arreglo se accede
directamente mediante el índice.

**Buscar un elemento:**
Ambas estructuras pueden necesitar recorrer todos sus elementos
cuando el dato buscado no existe o está al final.

**Eliminar el primero:**
En la lista enlazada basta con actualizar la cabeza al siguiente
nodo. En un arreglo es necesario desplazar los elementos restantes.

## 6. Conclusión

La lista enlazada es conveniente cuando se realizan inserciones
y eliminaciones frecuentes al inicio o al final.

El arreglo resulta más eficiente cuando se necesita acceder
directamente a elementos mediante índices.

En este proyecto se utilizó una lista enlazada para cada mascota,
porque permite mantener historiales dinámicos y recorrer las
atenciones de forma secuencial.

# Reto 5: Implementación de una cola FIFO

## 1. Objetivo

Implementar una cola basada en nodos que permita agregar y retirar
elementos siguiendo el principio FIFO (First In, First Out).

Esto significa que el primer elemento que ingresa es el primero
que sale.

## 2. Estructura de la cola

La cola utiliza dos referencias principales:

- frente: apunta al primer nodo.
- final: apunta al último nodo.

Cada nodo contiene un dato y una referencia al siguiente nodo.

## 3. Diagrama de funcionamiento

Después de encolar a Lola, Toby y Mía:

frente final
| |
v v
[Lola] -> [Toby] -> [Mía] -> null

Después de desencolar una vez:

frente final
| |
v v
[Toby] -> [Mía] -> null

Lola fue retirada porque era el primer elemento
que había ingresado a la cola.

## 4. Métodos implementados

- encolar(dato): agrega un nuevo nodo al final.
- desencolar(): elimina y devuelve el dato del frente.
- verFrente(): consulta el primer elemento sin eliminarlo.
- estaVacia(): indica si la cola no contiene elementos.
- tamanio(): devuelve la cantidad de elementos.

Se reutilizó la clase Nodo.js para construir la estructura.

## 5. Pruebas realizadas

Se crearon cinco turnos veterinarios:

1. Lola.
2. Toby.
3. Mía.
4. Max.
5. Luna.

Al desencolar los elementos, se comprobó que salen
en el mismo orden en el que ingresaron.

También se verificaron los siguientes casos:

- Desencolar una cola vacía devuelve null.
- Consultar el frente de una cola vacía devuelve null.
- Al retirar el último elemento, frente y final quedan en null.
- El tamaño disminuye correctamente.

## 6. Comparación de rendimiento

Se realizaron pruebas con 100.000 turnos utilizando
console.time() para medir el tiempo de ejecución.

| Operación               | Cola enlazada | Arreglo         |
| ----------------------- | ------------- | --------------- |
| Encolar                 | O(1)          | O(1) amortizado |
| Desencolar              | O(1)          | O(n)            |
| Consultar frente        | O(1)          | O(1)            |
| Comprobar si está vacía | O(1)          | O(1)            |
| Consultar tamaño        | O(1)          | O(1)            |

### Resultados de la medición

Completar esta tabla con los valores obtenidos
al ejecutar node pruebas/cola.js:

| Implementación | Operación          | Tiempo      |
| -------------- | ------------------ | ----------- |
| Cola enlazada  | Encolar 100.000    | **\_\_** ms |
| Cola enlazada  | Desencolar 100.000 | **\_\_** ms |
| Arreglo        | Encolar 100.000    | **\_\_** ms |
| Arreglo        | Desencolar 100.000 | **\_\_** ms |

### Análisis de las diferencias

La cola enlazada puede encolar y desencolar en O(1)
porque utiliza referencias al primer y último nodo.

Para desencolar, solamente actualiza la referencia frente
al siguiente nodo.

En cambio, el método push() de los arreglos agrega elementos
al final con complejidad O(1) amortizada.

El método shift() tiene complejidad O(n), porque al retirar
el primer elemento debe reorganizar los índices de los
elementos restantes.

Por esta razón, cuando se realizan muchas operaciones de
desencolado, la cola enlazada puede ofrecer un mejor
rendimiento que un arreglo utilizando shift().

## 7. Conclusión

La implementación de la cola permitió comprender el principio
FIFO y el funcionamiento de las referencias frente y final.

También se comprobó que una estructura enlazada permite
realizar inserciones y eliminaciones en tiempo constante,
sin necesidad de recorrer sus elementos.

# Reto 6: Sistema de atención con prioridad

## 1. Objetivo

Implementar un sistema de recepción que administre dos colas:
una para urgencias y otra para consultas generales.

Las urgencias tienen prioridad, pero dentro de cada tipo
de atención se conserva el orden de llegada.

Cada atención tiene una duración de 20 minutos y existe
un único consultorio.

## 2. Cálculo manual de la simulación

Se convirtió cada hora de llegada a minutos desde la medianoche
para facilitar el control del tiempo.

| Mascota | Tipo     | Llegada | Inicio | Espera |
| ------- | -------- | ------- | ------ | ------ |
| Toby    | General  | 08:00   | 08:00  | 0 min  |
| Max     | General  | 08:05   | 09:20  | 75 min |
| Luna    | Urgencia | 08:10   | 08:20  | 10 min |
| Simón   | General  | 08:20   | 09:40  | 80 min |
| Kira    | Urgencia | 08:25   | 08:40  | 15 min |
| Nala    | General  | 08:40   | 10:00  | 80 min |
| Rocky   | Urgencia | 09:00   | 09:00  | 0 min  |

### Traza manual

| Hora  | Evento                                      |
| ----- | ------------------------------------------- |
| 08:00 | Toby comienza su atención.                  |
| 08:05 | Llega Max; espera en generales.             |
| 08:10 | Llega Luna; espera en urgencias.            |
| 08:20 | Termina Toby. Comienza Luna.                |
| 08:20 | Llega Simón; espera en generales.           |
| 08:25 | Llega Kira; espera en urgencias.            |
| 08:40 | Termina Luna. Comienza Kira.                |
| 08:40 | Llega Nala; espera en generales.            |
| 09:00 | Llega Rocky y termina Kira. Comienza Rocky. |
| 09:20 | Termina Rocky. Comienza Max.                |
| 09:40 | Termina Max. Comienza Simón.                |
| 10:00 | Termina Simón. Comienza Nala.               |
| 10:20 | Termina Nala. Consultorio libre.            |

## 3. Orden real de atención

1. Toby - General.
2. Luna - Urgencia.
3. Kira - Urgencia.
4. Rocky - Urgencia.
5. Max - General.
6. Simón - General.
7. Nala - General.

## 4. Cálculo de tiempos de espera

El tiempo de espera se calcula restando la hora de llegada
a la hora de inicio de la atención.

Tiempo de espera = Hora de atención - Hora de llegada.

### Promedio de urgencias

(10 + 15 + 0) / 3 = 8.33 minutos.

### Promedio de generales

(0 + 75 + 80 + 80) / 4 = 58.75 minutos.

## 5. Comparación entre cálculo manual y programa

El orden de atención y los tiempos obtenidos mediante
la simulación coinciden con el cálculo manual.

| Verificación       | Cálculo manual                            | Programa  |
| ------------------ | ----------------------------------------- | --------- |
| Orden de atención  | Toby, Luna, Kira, Rocky, Max, Simón, Nala | Coincide  |
| Promedio urgencias | 8.33 min                                  | 8.33 min  |
| Promedio generales | 58.75 min                                 | 58.75 min |

No se encontraron diferencias entre los resultados.

## 6. Manejo de prioridades

Se implementaron dos instancias de la clase Cola:

- urgencias: almacena los turnos prioritarios.
- generales: almacena las consultas generales.

El método llamarSiguiente() revisa primero la cola de urgencias.
Si está vacía, obtiene el siguiente turno de generales.

El sistema no interrumpe una atención que ya comenzó.
La prioridad se aplica cuando el consultorio queda libre.

## 7. Conclusión

La implementación permitió combinar dos colas FIFO para
administrar turnos con diferentes prioridades.

La simulación por eventos permitió representar las llegadas,
los finales de atención y el cálculo de los tiempos de espera.

Se comprobó que el sistema respeta la prioridad de urgencias,
el orden de llegada y la disponibilidad del consultorio.

# Reto 7: Sistema de deshacer y rehacer

## 1. Objetivo

Implementar una pila LIFO y utilizar dos pilas para
administrar las operaciones de deshacer y rehacer
en los historiales clínicos.

## 2. Implementación de Pila

Se implementó la clase Pila utilizando nodos y reutilizando
la clase Nodo.js.

Se eligió esta implementación porque permite agregar y retirar
elementos del tope en tiempo constante, sin desplazar datos.

Métodos implementados:

- apilar(dato)
- desapilar()
- verTope()
- estaVacia()
- tamanio()

## 3. Implementación de Editor

La clase Editor utiliza RegistroClinico y administra
dos pilas:

- pilaDeshacer: almacena las acciones que pueden revertirse.
- pilaRehacer: almacena las acciones que fueron deshechas.

Cada acción contiene información sobre su tipo, mascota
y atención correspondiente.

Para las eliminaciones también se almacena la atención
anterior, con el propósito de restaurar el registro
en su posición original.

## 4. Traza de ejecución

Se realizaron las siguientes operaciones sobre el historial
de Lola:

A = Vacunación.
B = Control de peso.
C = Consulta general.

Las pilas se representan desde el fondo hasta el tope.

| Paso | Acción     | Historial | Deshacer     | Rehacer  |
| ---- | ---------- | --------- | ------------ | -------- |
| 1    | Agregar A  | A         | [+A]         | []       |
| 2    | Agregar B  | A, B      | [+A, +B]     | []       |
| 3    | Eliminar A | B         | [+A, +B, -A] | []       |
| 4    | Deshacer   | A, B      | [+A, +B]     | [-A]     |
| 5    | Deshacer   | A         | [+A]         | [-A, +B] |
| 6    | Rehacer    | A, B      | [+A, +B]     | [-A]     |
| 7    | Agregar C  | A, B, C   | [+A, +B, +C] | []       |
| 8    | Rehacer    | A, B, C   | [+A, +B, +C] | []       |

## 5. Análisis de la secuencia

En el primer paso se agrega A y se registra la acción
en la pila de deshacer.

Después se agrega B y posteriormente se elimina A.

Al ejecutar deshacer por primera vez, A vuelve a su
posición original, antes de B.

Al ejecutar deshacer nuevamente, B se elimina del historial.

Después se ejecuta rehacer y B vuelve a agregarse.

Posteriormente se agrega C. Esta nueva acción vacía
la pila de rehacer.

Por último, se intenta ejecutar rehacer, pero no ocurre
ningún cambio porque la pila está vacía.

El historial final contiene A, B y C.

## 6. Complejidades

### Clase Pila

| Operación | Complejidad |
| --------- | ----------- |
| apilar    | O(1)        |
| desapilar | O(1)        |
| verTope   | O(1)        |
| estaVacia | O(1)        |
| tamanio   | O(1)        |

Todas las operaciones trabajan directamente con el tope
y no necesitan recorrer los nodos.

### Clase Editor

| Operación | Complejidad                                          |
| --------- | ---------------------------------------------------- |
| agregar   | O(1) promedio para el registro y O(1) para las pilas |
| eliminar  | O(n)                                                 |
| deshacer  | O(n) en el peor caso                                 |
| rehacer   | O(n) en el peor caso                                 |

Las operaciones de la pila son O(1), pero las operaciones
del editor pueden necesitar recorrer el historial clínico
para localizar o restaurar una atención.

## 7. Regla de las nuevas acciones

Cuando se realiza una acción nueva después de deshacer,
se vacía la pila de rehacer.

Esto evita recuperar acciones que pertenecían a una
secuencia anterior del historial.

## 8. Conclusión

La implementación permitió aplicar el principio LIFO
para construir un sistema de deshacer y rehacer.

Mediante dos pilas se pueden revertir y recuperar
acciones sobre los historiales clínicos.

También se comprobó la importancia de almacenar
información suficiente para restaurar correctamente
una atención eliminada y conservar el orden original.

## MiniReto 8 - Integración del motor Patitas

### Objetivo

Integrar las estructuras de datos desarrolladas durante los retos anteriores para ejecutar una simulación completa de una mañana de atención veterinaria.

### Integración de estructuras

La simulación utiliza las siguientes clases:

- `Cola`: administra los turnos de atención siguiendo el principio FIFO.
- `Pila`: permite deshacer y rehacer acciones del editor mediante LIFO.
- `ListaEnlazada`: almacena las atenciones de cada mascota en orden secuencial.
- `RegistroClinico`: administra los historiales de las mascotas mediante un `Map`.
- `Recepcion`: organiza los turnos en dos colas, una para urgencias y otra para consultas generales.
- `Editor`: registra las atenciones y permite corregir errores mediante deshacer y rehacer.

### Tabla de estructuras y complejidad

| Estructura     | Principio               | Uso en Patitas                                                | Operaciones principales                                                    |
| -------------- | ----------------------- | ------------------------------------------------------------- | -------------------------------------------------------------------------- |
| Nodo           | Secuencial              | Unidad básica que enlaza los elementos.                       | Crear nodo: O(1)                                                           |
| Lista enlazada | Secuencial              | Almacenar el historial clínico de cada mascota.               | Agregar al inicio/final: O(1); buscar, eliminar y recorrer: O(n)           |
| Cola           | FIFO                    | Administrar los turnos de atención.                           | Encolar: O(1); desencolar: O(1); consultar frente: O(1)                    |
| Pila           | LIFO                    | Mantener las acciones de deshacer y rehacer.                  | Apilar: O(1); desapilar: O(1); consultar tope: O(1)                        |
| Map            | Clave-valor             | Asociar cada mascota con su historial clínico.                | Consultar, insertar y eliminar por clave: O(1) promedio                    |
| Recepción      | FIFO con prioridad      | Atender primero las urgencias y después los turnos generales. | Registrar llegada: O(1); llamar siguiente: O(1)                            |
| Editor         | LIFO mediante dos pilas | Registrar atenciones y corregir errores.                      | Agregar: O(1) promedio; eliminar, deshacer y rehacer: O(n) en el peor caso |

### Simulación de la mañana

Se simularon siete llegadas:

- Toby: General, 08:00.
- Max: General, 08:05.
- Luna: Urgencia, 08:10.
- Simón: General, 08:20.
- Kira: Urgencia, 08:25.
- Nala: General, 08:40.
- Rocky: Urgencia, 09:00.

La política de recepción da prioridad a las urgencias, respetando el orden de llegada dentro de cada categoría.

### Corrección de un error

Durante la simulación, la atención de Toby fue registrada inicialmente en el historial de Max.

El editor ejecutó `deshacer()` para eliminar el registro incorrecto y posteriormente agregó la atención al historial de Toby.

De esta manera, se comprobó que el mecanismo de deshacer permite corregir operaciones sin modificar directamente las estructuras de datos.

### Validación de seguridad

Se realizó una llamada adicional a `llamarSiguiente()` cuando ambas colas estaban vacías.

El sistema mostró un mensaje indicando que no había mascotas esperando y devolvió `null`, sin producir errores.

### Resultado

La simulación terminó correctamente con siete atenciones registradas en los historiales correspondientes.

Se integraron las estructuras de datos, se comprobó la prioridad de urgencias, se corrigió un error de recepción y se validó el comportamiento de la sala vacía.

**Versión del motor: v0.2**

# Reto 9: Recorrido recursivo del catálogo

## 1. Objetivo

Implementar funciones recursivas para recorrer un catálogo de servicios veterinarios organizado mediante categorías y subcategorías.

Las funciones permiten:

- Contar todos los servicios del catálogo.
- Mostrar las categorías y sus servicios respetando la jerarquía.
- Calcular la profundidad máxima del catálogo.

También se busca comprobar que las funciones puedan procesar nuevas categorías sin modificar su implementación.

## 2. Diseño de las funciones recursivas

Antes de implementar las funciones se identificaron tres elementos fundamentales de la recursividad: caso base, reducción y combinación.

### A. contarServicios(categoria)

**Caso base:**

Una categoría que no tiene subcategorías. En este caso, el ciclo no se ejecuta y la función devuelve la cantidad de servicios propios.

**Reducción:**

Recorrer las subcategorías utilizando `for...of` y llamar nuevamente a `contarServicios()` para cada una.

**Combinación:**

Sumar la cantidad de servicios propios de la categoría con los resultados obtenidos de todas sus subcategorías.

### B. listarCatalogo(categoria, nivel)

**Caso base:**

Una categoría sin subcategorías. La función muestra su nombre y sus servicios, pero no realiza más llamadas recursivas.

**Reducción:**

Recorrer cada subcategoría y llamar nuevamente a `listarCatalogo()`, aumentando el nivel de profundidad en uno.

**Combinación:**

Mostrar el nombre de la categoría y sus servicios utilizando una sangría calculada mediante el nivel actual.

### C. profundidad(categoria)

**Caso base:**

Una categoría sin subcategorías tiene una profundidad de 1.

**Reducción:**

Calcular recursivamente la profundidad de cada subcategoría.

**Combinación:**

Identificar la mayor profundidad entre las subcategorías y sumarle uno para incluir la categoría actual.

## 3. Estructura del catálogo

Se creó el archivo `src/catalogo.js`, utilizando un objeto principal llamado `catalogo`.

La estructura contiene las siguientes categorías:

- Patitas
  - Consultas
    - Especializada
  - Cirugías
    - Esterilización
    - Limpieza dental
  - Vacunas

Cada categoría contiene:

- `nombre`: nombre de la categoría.
- `servicios`: arreglo de servicios con nombre y precio.
- `subcategorias`: arreglo de categorías hijas con la misma estructura.

Esta organización permite representar diferentes niveles de profundidad.

## 4. Implementación de las funciones

Se implementaron tres funciones recursivas.

### contarServicios(categoria)

Esta función comienza contando los servicios propios de la categoría mediante `categoria.servicios.length`.

Después recorre las subcategorías y suma los resultados de las llamadas recursivas.

```javascript
function contarServicios(categoria) {
  let total = categoria.servicios.length;

  for (const subcategoria of categoria.subcategorias) {
    total += contarServicios(subcategoria);
  }

  return total;
}
```

### listarCatalogo(categoria, nivel)

Esta función muestra el nombre de cada categoría y sus servicios.

Utiliza el método `repeat()` para generar la sangría correspondiente al nivel de profundidad.

```javascript
function listarCatalogo(categoria, nivel = 0) {
  const sangria = " ".repeat(nivel * 2);

  console.log(`${sangria}${categoria.nombre}`);

  for (const servicio of categoria.servicios) {
    const sangriaServicio = " ".repeat((nivel + 1) * 2);

    console.log(
      `${sangriaServicio}- ${servicio.nombre}: $${servicio.precio.toLocaleString("es-CO")}`,
    );
  }

  for (const subcategoria of categoria.subcategorias) {
    listarCatalogo(subcategoria, nivel + 1);
  }
}
```

### profundidad(categoria)

Esta función calcula la profundidad máxima del catálogo.

Recorre las subcategorías, calcula la profundidad de cada una y conserva el mayor resultado.

Finalmente, suma uno para incluir el nivel de la categoría actual.

```javascript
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
```

## 5. Pruebas del catálogo original

Se ejecutaron las funciones utilizando el catálogo inicial.

Para ejecutarlas se utilizó:

```bash
node src/catalogo.js
```

Los resultados obtenidos fueron:

| Prueba                    | Resultado |
| ------------------------- | --------: |
| contarServicios(catalogo) |         9 |
| profundidad(catalogo)     |         3 |

El listado permitió comprobar que las categorías y los servicios aparecen organizados según su jerarquía.

### Representación de la jerarquía

```text
Patitas
  Consultas
    - Consulta general: $60.000
    - Consulta a domicilio: $90.000
    Especializada
      - Dermatología: $110.000
      - Cardiología: $130.000
  Cirugías
    Esterilización
      - Gata: $280.000
      - Perra: $350.000
    Limpieza dental
      - Con anestesia: $150.000
  Vacunas
    - Rabia: $45.000
    - Triple felina: $85.000
```

## 6. Prueba de modificación del catálogo

Para comprobar que las funciones recursivas funcionan con diferentes niveles de profundidad, se agregó una nueva subcategoría dentro de Especializada.

La nueva categoría fue Oftalmología, con el siguiente servicio:

| Categoría    | Servicio      |  Precio |
| ------------ | ------------- | ------: |
| Oftalmología | Examen ocular | $95.000 |

La modificación se realizó agregando el objeto a `subcategorias` de Especializada:

```javascript
especializada.subcategorias.push({
  nombre: "Oftalmología",
  servicios: [{ nombre: "Examen ocular", precio: 95000 }],
  subcategorias: [],
});
```

Después de agregar la categoría se ejecutaron nuevamente las tres funciones sin modificar su código.

### Resultados del catálogo actualizado

| Prueba                | Catálogo original | Catálogo actualizado |
| --------------------- | ----------------: | -------------------: |
| Cantidad de servicios |                 9 |                   10 |
| Profundidad           |                 3 |                    4 |

El listado también mostró correctamente la nueva categoría y su servicio.

Esto demuestra que las funciones pueden procesar nuevas subcategorías automáticamente, incluso cuando se agregan niveles adicionales.

## 7. Traza de la pila de llamadas de contarServicios()

Se realizó una traza de ejecución utilizando la categoría Cirugías.

Esta categoría no tiene servicios propios, pero contiene dos subcategorías:

- Esterilización: tiene 2 servicios.
- Limpieza dental: tiene 1 servicio.

### Traza de llamadas

```text
contarServicios(Cirugías)
│
├── contarServicios(Esterilización)
│   ├── Servicios propios: 2
│   ├── No tiene subcategorías
│   └── Retorna 2
│
├── contarServicios(Limpieza dental)
│   ├── Servicios propios: 1
│   ├── No tiene subcategorías
│   └── Retorna 1
│
└── Cirugías suma los resultados:
    0 + 2 + 1 = 3
```

### Tabla de ejecución

| Llamada         | Servicios propios | Resultado |
| --------------- | ----------------: | --------: |
| Esterilización  |                 2 |         2 |
| Limpieza dental |                 1 |         1 |
| Cirugías        |                 0 |         3 |

La función primero resuelve las llamadas de las subcategorías y después combina sus resultados para obtener el total de Cirugías.

El resultado final es de **3 servicios**.

## 8. Análisis de complejidad

Se analizó la complejidad temporal de cada función.

Sea:

- `n`: cantidad total de categorías.
- `s`: cantidad total de servicios.
- `h`: profundidad máxima del catálogo.

| Función           | Complejidad temporal | Explicación                                                |
| ----------------- | -------------------- | ---------------------------------------------------------- |
| contarServicios() | O(n + s)             | Visita todas las categorías y contabiliza sus servicios.   |
| listarCatalogo()  | O(n + s)             | Recorre las categorías y muestra todos los servicios.      |
| profundidad()     | O(n)                 | Visita cada categoría para encontrar la rama más profunda. |

### Complejidad espacial

Las tres funciones utilizan llamadas recursivas, por lo que necesitan espacio adicional para almacenar los registros de ejecución en la pila de llamadas.

Su complejidad espacial auxiliar es O(h), donde `h` representa la profundidad máxima del catálogo.

En el caso de `listarCatalogo()`, también se generan cadenas de sangría para representar los niveles de la jerarquía.

## 9. Conclusiones

En este reto se implementaron funciones recursivas para recorrer un catálogo de servicios veterinarios organizado mediante categorías y subcategorías.

Se comprendió cómo funcionan los casos base, las llamadas recursivas y la combinación de resultados.

También se comprobó que las funciones pueden procesar nuevas categorías sin necesidad de modificar su implementación.

Al agregar Oftalmología dentro de Especializada, la cantidad de servicios pasó de 9 a 10 y la profundidad del catálogo aumentó de 3 a 4 niveles.

Finalmente, se analizó la pila de llamadas de `contarServicios()` utilizando la categoría Cirugías, comprobando cómo los resultados de las subcategorías se acumulan hasta obtener el resultado final.

La implementación permitió comprender cómo la recursividad facilita el procesamiento de estructuras anidadas cuya profundidad puede variar.

```

**Una recomendación:** conserva la estructura de la bitácora que ya tienes y pega este bloque después del Reto 8. Así mantienes el historial de desarrollo ordenado y no reemplazas la documentación anterior.
```

# Reto 10: Búsquedas recursivas, rutas y paquetes

## Objetivo

Implementar funciones recursivas que permitan buscar servicios dentro del catálogo, obtener su ubicación jerárquica, calcular paquetes con descuento y filtrar servicios por precio.

## 1. Búsqueda de servicios

Se implementó `buscarServicio(categoria, nombre)` para localizar un servicio en cualquier nivel del catálogo.

- **Caso base:** el servicio se encuentra en la categoría actual.
- **Reducción:** se busca en cada subcategoría.
- **Combinación:** se devuelve inmediatamente el primer resultado encontrado.

Si el servicio no existe, la función devuelve `null`.

## 2. Ruta de un servicio

Se implementó `rutaDeServicio(categoria, nombre)` utilizando una función auxiliar recursiva llamada `buscarRuta`.

La ruta se construye mediante arreglos, agregando el nombre de cada categoría visitada hasta encontrar el servicio.

Ejemplo:

```javascript
rutaDeServicio(catalogo, "Gata");
```

Resultado:

```javascript
["Patitas", "Cirugías", "Esterilización", "Gata"];
```

Si el servicio no existe, devuelve `null`.

## 3. Precio de paquetes

Se implementaron dos funciones:

- `sumarServicios(categoria)`: suma recursivamente los precios de todos los servicios de una categoría y sus descendientes.
- `precioPaquete(categoria)`: aplica el descuento del 10 % al resultado total.

Prueba con Cirugías:

| Concepto                |        Valor |
| ----------------------- | -----------: |
| Esterilización de gata  |     $280.000 |
| Esterilización de perra |     $350.000 |
| Limpieza dental         |     $150.000 |
| Total                   |     $780.000 |
| Descuento (10 %)        |      $78.000 |
| Precio final            | **$702.000** |

## 4. Servicios en un rango de precios

Se implementó `serviciosEnRango(categoria, min, max)` para obtener todos los servicios cuyo precio se encuentre entre los valores indicados.

La función revisa los servicios de la categoría actual y continúa recursivamente por todas sus subcategorías.

Se utilizaron los límites inclusivos: el precio puede ser igual al mínimo o al máximo.

Prueba:

```javascript
serviciosEnRango(catalogo, 80000, 150000);
```

En el catálogo original devuelve cinco servicios. Si se conserva la subcategoría Oftalmología del reto anterior, con Examen ocular de $95.000, devuelve seis.

## 5. Análisis del error del descuento repetido

Un error común consiste en aplicar el descuento del 10 % dentro de cada llamada recursiva.

Esto produce un resultado incorrecto porque cada subcategoría aplica su propio descuento y la categoría principal vuelve a descontar el resultado.

Ejemplo:

Esterilización:

```text
($280.000 + $350.000) * 0.90 = $567.000
```

Limpieza dental:

```text
$150.000 * 0.90 = $135.000
```

Cirugías vuelve a aplicar el descuento:

```text
($567.000 + $135.000) * 0.90 = $631.800
```

El resultado correcto es $702.000, no $631.800.

Para evitar este error, se separó la suma recursiva del descuento. Primero se suman todos los servicios y, cuando termina el recorrido, se aplica el 10 % una sola vez.

## 6. Casos borde

Se verificaron los siguientes casos:

- Servicio existente en el primer nivel.
- Servicio existente en un nivel profundo.
- Servicio inexistente, que devuelve `null`.
- Categoría sin servicios ni subcategorías.
- Búsqueda por rango sin coincidencias, que devuelve un arreglo vacío.
- Categoría vacía al calcular un paquete, cuyo resultado es cero.

## 7. Conclusión

En este reto se reforzó el uso de la recursividad para resolver búsquedas y cálculos sobre estructuras jerárquicas.

Se implementaron retornos tempranos para evitar recorridos innecesarios, arreglos para construir rutas y funciones auxiliares para separar responsabilidades.

También se comprobó la importancia de aplicar los descuentos una sola vez, después de completar la suma recursiva.

# Reto 11: Operaciones recursivas sobre listas enlazadas

## Objetivo

Implementar operaciones recursivas sobre los nodos de la lista enlazada, compararlas con sus versiones iterativas y analizar el uso de memoria de la pila de llamadas.

## 1. Métodos recursivos implementados

Se agregaron cuatro métodos a `ListaEnlazada`:

- `tamanioRecursivo()`: cuenta los nodos de la lista.
- `costoTotalRecursivo()`: suma el costo de todas las atenciones.
- `buscarRecursivo(condicion)`: busca una atención que cumpla una condición.
- `imprimirAlReves()`: imprime las atenciones desde la más reciente hasta la más antigua.

Cada método utiliza una función auxiliar que recibe un nodo y utiliza `null` como caso base.

## 2. Funcionamiento de la impresión inversa

La función `imprimirAlReves()` realiza primero las llamadas recursivas hasta llegar al último nodo.

Cuando alcanza el caso base, las llamadas comienzan a regresar y se ejecutan las instrucciones de impresión.

Por ejemplo, para una lista:

```text
A → B → C → null
```

El resultado es:

```text
C
B
A
```

Esto funciona porque la pila de llamadas conserva los contextos de las llamadas anteriores. Al regresar, cada llamada continúa ejecutando la instrucción que tenía pendiente.

Por esta razón, no fue necesario utilizar arreglos ni pilas explícitas.

## 3. Comparación de resultados

Se utilizaron los historiales de Lola, Toby y Mía.

| Mascota | Cantidad de atenciones | Costo total |
| ------- | ---------------------: | ----------: |
| Lola    |                      3 |    $275.000 |
| Toby    |                      3 |    $265.000 |
| Mía     |                      2 |    $280.000 |

Las versiones iterativas y recursivas produjeron los mismos resultados.

También se comprobó que:

- La búsqueda de una atención existente devuelve el mismo resultado en ambas versiones.
- La búsqueda de una atención inexistente devuelve `null`.
- Una lista vacía devuelve tamaño 0 y costo total 0.
- La impresión inversa muestra primero la atención más reciente.

## 4. Prueba de desbordamiento de pila

Se creó una lista enlazada con 100.000 atenciones generadas automáticamente.

Al ejecutar `tamanioRecursivo()` se observó el comportamiento del motor JavaScript frente a una cantidad elevada de llamadas recursivas.

**Resultado obtenido:**

[Escribir aquí el resultado real de la ejecución: si ocurrió `RangeError: Maximum call stack size exceeded` o si la operación terminó correctamente.]

El error puede aparecer porque cada llamada recursiva necesita memoria en la pila de llamadas para conservar su contexto.

La función genera una llamada por cada nodo y, antes de poder regresar, debe alcanzar el caso base.

La memoria utilizada por la recursión es O(n), porque puede mantener hasta n llamadas pendientes.

En cambio, el recorrido iterativo utiliza una referencia al nodo actual y un contador, por lo que necesita memoria auxiliar O(1).

## 5. Tabla de complejidades

| Operación                | Tiempo iterativo | Memoria iterativa | Tiempo recursivo | Memoria recursiva |
| ------------------------ | ---------------- | ----------------- | ---------------- | ----------------- |
| Tamaño recorriendo nodos | O(n)             | O(1)              | O(n)             | O(n)              |
| Costo total              | O(n)             | O(1)              | O(n)             | O(n)              |
| Búsqueda                 | O(n)             | O(1)              | O(n)             | O(n)              |
| Impresión inversa        | O(n)             | O(n)              | O(n)             | O(n)              |

La versión iterativa de impresión inversa puede utilizar un arreglo auxiliar. La versión recursiva reemplaza ese almacenamiento explícito por la pila de llamadas.

Adicionalmente, el método `obtenerTamanio()` existente en la lista tiene complejidad O(1), porque devuelve directamente el atributo `tamanio`, sin recorrer los nodos.

## 6. Decisión sobre las versiones oficiales

Se decidió mantener las siguientes versiones como oficiales:

- **Tamaño:** `obtenerTamanio()`, porque tiene complejidad O(1).
- **Costo total:** versión iterativa, porque utiliza memoria auxiliar O(1).
- **Búsqueda:** versión iterativa, porque evita el consumo adicional de memoria de la recursión.
- **Impresión inversa:** se conserva la versión recursiva como ejercicio de recursión, pero para historiales grandes se prefiere una alternativa iterativa que evite desbordamientos.

## 7. Conclusión

Este reto permitió comprobar que las listas enlazadas pueden recorrerse de manera recursiva, ya que cada nodo contiene una referencia al siguiente nodo.

Se comprobó que las versiones recursivas e iterativas pueden producir los mismos resultados, pero tienen diferencias importantes en el consumo de memoria.

La recursión facilita la expresión de ciertas operaciones, como imprimir una lista al revés, pero puede generar errores de desbordamiento cuando la cantidad de nodos es demasiado grande.

Por esta razón, se decidió conservar las implementaciones recursivas como parte del aprendizaje y utilizar las versiones iterativas para las operaciones oficiales que requieren mayor escalabilidad.

# Cierre del proyecto: Patitas Motor v1.0

## Resumen de los 12 MiniRetos

Durante el desarrollo del proyecto se construyó progresivamente un motor de gestión veterinaria, aplicando diferentes estructuras de datos y algoritmos.

| MiniReto | Desarrollo realizado                                                              | Estructura o técnica utilizada        |
| -------- | --------------------------------------------------------------------------------- | ------------------------------------- |
| 1        | Construcción inicial de nodos y enlaces para representar atenciones de mascotas.  | Nodos y referencias                   |
| 2        | Implementación de una lista enlazada con cabeza, cola y operaciones básicas.      | Lista enlazada                        |
| 3        | Organización de los historiales clínicos por mascota.                             | `Map` y listas enlazadas              |
| 4        | Recorrido y generación de reportes de los historiales.                            | Recorridos de listas enlazadas        |
| 5        | Administración de turnos mediante una estructura FIFO.                            | Cola                                  |
| 6        | Separación de turnos generales y urgencias, dando prioridad a las urgencias.      | Dos colas                             |
| 7        | Implementación de acciones reversibles para corregir registros.                   | Pilas y patrón deshacer/rehacer       |
| 8        | Integración de recepción, historiales y editor en una simulación completa.        | Colas, pilas y listas enlazadas       |
| 9        | Construcción de un catálogo jerárquico de servicios.                              | Recursión sobre árboles de categorías |
| 10       | Búsqueda de servicios, construcción de rutas, filtrado y cálculo de paquetes.     | Búsqueda y acumulación recursiva      |
| 11       | Implementación y comparación de operaciones recursivas sobre listas enlazadas.    | Recursión sobre nodos                 |
| 12       | Integración final, pruebas, organización de módulos y documentación del producto. | Integración de estructuras y pruebas  |

## Elección de estructuras para cada problema

### Nodos y listas enlazadas

Se eligieron las listas enlazadas para almacenar los historiales clínicos porque permiten agregar nuevas atenciones al final en O(1), utilizando la referencia a la cola.

Además, facilitan recorrer, buscar y eliminar atenciones sin necesitar desplazar los demás elementos.

### Map

Se utilizó `Map` para asociar cada mascota con su historial clínico. Esto permite localizar directamente la lista de una mascota mediante su identificador o nombre.

### Colas

Se eligieron colas porque la recepción debe respetar el orden de llegada de los turnos. Se implementaron dos colas para separar las consultas generales de las urgencias y permitir que estas últimas tengan prioridad.

### Pilas

Se utilizaron pilas para implementar las acciones de deshacer y rehacer. Su comportamiento LIFO permite recuperar la operación más reciente y revertirla.

### Recursión

Se utilizó recursión para recorrer el catálogo jerárquico, buscar servicios en distintos niveles, construir sus rutas y calcular los precios de los paquetes.

También se aplicó sobre los nodos de la lista enlazada para comparar sus ventajas y limitaciones frente a las operaciones iterativas.

## Integración final

En el último MiniReto se reorganizó el proyecto separando las estructuras de datos de los módulos del dominio.

Se creó `demo.js` para ejecutar una demostración completa del motor y `pruebas/todo.js` para verificar su funcionamiento mediante casos normales y casos borde.

También se actualizó el README con las instrucciones de instalación, ejecución, descripción de los módulos y tabla de complejidades.

## Conclusión general

El desarrollo de Patitas permitió aplicar estructuras de datos a problemas concretos de una clínica veterinaria.

Cada estructura se seleccionó de acuerdo con las necesidades del problema:

- Listas enlazadas para historiales clínicos.
- Map para organizar los historiales por mascota.
- Colas para administrar los turnos.
- Pilas para corregir operaciones.
- Recursión para recorrer jerarquías y resolver operaciones sobre nodos.

Finalmente, se integraron todos los componentes en Patitas Motor v1.0, con una demostración ejecutable, pruebas generales y documentación para facilitar su mantenimiento y evolución.

El resultado es una primera versión funcional y organizada que permite continuar el desarrollo del sistema sobre una base de estructuras de datos propias.
