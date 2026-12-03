# PRNG

Generador de números pseudoaleatorios implementado desde cero en JavaScript mediante el algoritmo **LCG (Linear Congruential Generator)**, utilizando los parámetros de **Park–Miller**.

## Objetivo

Comprender cómo funcionan los generadores pseudoaleatorios, las semillas, el determinismo, los estados internos y los períodos mediante una implementación propia y experimentos pequeños.

## Características

- Implementación del algoritmo Park–Miller.
- Uso de `BigInt` para realizar operaciones enteras exactas.
- Generación de valores decimales dentro del intervalo `(0, 1)`.
- Generación de enteros dentro de un intervalo inclusivo.
- Validación de semillas e intervalos.
- Pruebas de reproducibilidad, límites, distribución y secuencia de referencia.
- Experimento independiente para observar el concepto de período.

## Parámetros del generador

La implementación utiliza los siguientes parámetros:

| Parámetro | Valor | Descripción |
|---|---:|---|
| `a` | `16807` | Multiplicador |
| `c` | `0` | Incremento |
| `m` | `2147483647` | Módulo |

La fórmula del generador es:

\[
X_{n+1} = (aX_n + c) \bmod m
\]

Con estos parámetros, la fórmula se simplifica a:

\[
X_{n+1} = 16807X_n \bmod 2147483647
\]

La semilla inicial determina la secuencia que producirá el generador. Si se utiliza la misma semilla, se obtiene la misma secuencia.

Para una semilla válida, el período máximo de este generador es:

\[
m - 1 = 2.147.483.646
\]

## Requisitos

- Node.js.
- No requiere dependencias externas.

## Uso

Importar la función `createPrng`:

```javascript
const { createPrng } = require("./prng");
```

Crear un generador indicando una semilla válida:

```javascript
const rng = createPrng(12345n);
```

Generar un decimal:

```javascript
console.log(rng.next());
```

Generar un entero entre dos límites inclusivos:

```javascript
console.log(rng.randomInt(1, 6));
```

Cada llamada avanza el estado interno del generador.

## Experimento: período

El archivo `periodo.js` permite observar cómo se repiten los estados de un generador utilizando parámetros pequeños:

```bash
node periodo.js
```

Este experimento utiliza `a = 3` y `m = 7` para que el ciclo pueda observarse fácilmente. **No calcula exhaustivamente el período del generador Park–Miller**; su propósito es ilustrar el concepto.

## Pruebas

Ejecutar:

```bash
node test.js
```

Las pruebas comprueban:

1. Reproducibilidad: una misma semilla produce la misma secuencia.
2. Semillas diferentes: se obtienen secuencias distintas en los casos comprobados.
3. Límites: los valores generados se mantienen dentro del intervalo esperado.
4. Distribución: se realiza un experimento de frecuencias con una prueba chi-cuadrado.
5. Validación: se rechazan semillas e intervalos inválidos.
6. Secuencia de referencia: se compara la salida con valores conocidos de Park–Miller.

La prueba chi-cuadrado es una comprobación estadística básica sobre una muestra concreta. **No demuestra que el generador tenga calidad estadística general ni que sea adecuado para cualquier aplicación.**

## Limitaciones

Este proyecto tiene fines educativos y experimentales.

- Park–Miller es un generador pseudoaleatorio sencillo y determinista.
- Sus resultados presentan limitaciones estadísticas y no deben considerarse equivalentes a los de generadores modernos diseñados para usos exigentes.
- No es criptográficamente seguro.

**No debe utilizarse para generar contraseñas, tokens, claves criptográficas ni otros valores que requieran seguridad.**

## Relación con PongLab

PRNG forma parte de una línea de aprendizaje sobre generación pseudoaleatoria y gestión del estado interno de los sistemas.

Los conceptos estudiados en este proyecto —semillas, determinismo, secuencias, estados y períodos— constituyen una base conceptual para el desarrollo de **PongLab**, un proyecto posterior que requiere un módulo RNG con capacidades adicionales, como múltiples flujos independientes, reproducibilidad y persistencia de estados.

El código de este proyecto no se presenta como una implementación directa del módulo RNG de PongLab. Ese módulo tendrá que responder a requisitos diferentes y contar con un diseño y pruebas propios.

## Licencia

Este proyecto está distribuido bajo la licencia MIT. Consulta el archivo [LICENSE](LICENSE) para más información.
