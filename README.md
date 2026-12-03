PRNG: Generador de números pseudoaleatorios implementado desde cero en js mediante el algoritmo LCG.

Objetivo: Estudiar el funcionamiento de los generadores pseudoaleatorios y conceptos como semillas, determinismo, estados internos y períodos.

Características

- Generación determinista mediante una semilla.
- Algoritmo LCG con parámetros Park–Miller.
- Generación de decimales entre 0 y 1 (sin incluir los extremos).
- Generación de enteros dentro de un intervalo.
- Validación de entradas.
- Operaciones enteras exactas mediante "BigInt".
- Pruebas automatizadas.

Parámetros

Parámetro| Valor
Multiplicador (a)| 16807
Incremento (c)| 0
Módulo (m)| 2147483647
Período máximo| 2147483646

Algoritmo

Utiliza la fórmula:

"X(n+1) = (a × X(n) + c) mod m"

Cada estado se calcula a partir del anterior. La semilla inicial determina la secuencia generada.

Requisitos

- Node.js
- Sin dependencias externas.

Uso

Importar el generador:

const { createPrng } = require("./prng");

Crear una instancia:

const prng = createPrng(12345n);

Generar un decimal:

console.log(prng.next());

Generar un entero entre 1 y 6:

console.log(prng.randomInt(1, 6));

Cada instancia mantiene su propio estado interno.

Pruebas

Ejecutar:

node test.js

Se comprueban:

1. Reproducibilidad.
2. Semillas diferentes.
3. Límites de salida.
4. Frecuencias mediante chi-cuadrado.
5. Validación de errores.
6. Secuencia de referencia.

Limitaciones

- No es criptográficamente seguro.
- La misma semilla produce siempre la misma secuencia.
- Los LCG presentan limitaciones estadísticas y posibles correlaciones.
- Las pruebas no garantizan la calidad estadística general del generador.
- "BigInt" proporciona operaciones enteras exactas, aunque no es imprescindible para estos parámetros.

No utilizar para contraseñas, tokens ni claves criptográficas.

Licencia

MIT — ver archivo "LICENSE".
