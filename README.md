# PRNG

Generador de números pseudoaleatorios implementado desde cero en JavaScript mediante el algoritmo LCG (*Linear Congruential Generator*), utilizando los parámetros Park–Miller.

**Objetivo:** comprender cómo funcionan los generadores pseudoaleatorios, las semillas, el determinismo, los estados internos y los períodos.

## Características

- Generación determinista mediante una semilla.
- Algoritmo LCG con parámetros Park–Miller.
- Generación de decimales entre 0 y 1, sin incluir los extremos.
- Generación de enteros dentro de un intervalo.
- Rechazo de valores para evitar el sesgo de módulo al convertir estados en enteros de un rango.
- Validación de entradas.
- Operaciones enteras exactas mediante `BigInt`.
- Pruebas automatizadas.

## Parámetros

| Parámetro | Valor |
|---|---:|
| Multiplicador (a) | 16807 |
| Incremento (c) | 0 |
| Módulo (m) | 2147483647 |
| Período máximo | 2147483646 |

El período máximo es una propiedad matemática de estos parámetros para cualquier semilla válida distinta de cero.

## Algoritmo

Utiliza la fórmula:

$$
X_{n+1} = (aX_n + c) \bmod m
$$

Cada estado se calcula a partir del anterior. La semilla inicial determina la secuencia generada.

## Requisitos

- Node.js
- Sin dependencias externas.

## Uso

Importar el generador:

```javascript
const { createPrng } = require("./prng");
```

Crear una instancia:

```javascript
const prng = createPrng(12345n);
```

Generar un decimal entre 0 y 1:

```javascript
console.log(prng.next());
```

Generar un entero entre 1 y 6:

```javascript
console.log(prng.randomInt(1, 6));
```

Cada instancia mantiene su propio estado interno.

## Experimento de período

Ejecutar:

```bash
node periodo.js
```

Este experimento utiliza parámetros pequeños (`a = 3`, `m = 7`) para observar cómo se repite una secuencia y comprender el concepto de período. No calcula exhaustivamente el período del generador Park–Miller.

## Pruebas

Ejecutar:

```bash
node test.js
```

Se comprueban:

1. Reproducibilidad.
2. Semillas diferentes.
3. Límites de salida.
4. Frecuencias mediante chi-cuadrado.
5. Validación de errores.
6. Secuencia de referencia.

La prueba de frecuencias es una comprobación limitada: superarla no garantiza la calidad estadística general del generador.

## Limitaciones

- No es criptográficamente seguro.
- La misma semilla produce siempre la misma secuencia.
- Los LCG presentan limitaciones estadísticas y posibles correlaciones.
- `BigInt` proporciona operaciones enteras exactas, aunque no es imprescindible para estos parámetros.

**No utilizar para contraseñas, tokens ni claves criptográficas.**

## Licencia

MIT — ver archivo `LICENSE`.
