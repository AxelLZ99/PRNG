const assert = require("node:assert/strict");
const { createPrng } = require("./prng");

// =================================
// PRUEBA 1: REPRODUCIBILIDAD
// =================================

const prng1 = createPrng(12345n);
const prng2 = createPrng(12345n);

const sequence1 = [];
const sequence2 = [];

for (let i = 0; i < 5; i++) {
    sequence1.push(prng1.next());
    sequence2.push(prng2.next());
}

assert.deepEqual(sequence1, sequence2);

console.log("1. Reproducibilidad: OK");


// =================================
// PRUEBA 2: SEMILLAS DIFERENTES
// =================================

const prng3 = createPrng(12345n);
const prng4 = createPrng(98765n);

const different1 = [];
const different2 = [];

for (let i = 0; i < 5; i++) {
    different1.push(prng3.next());
    different2.push(prng4.next());
}

assert.notDeepEqual(different1, different2);

console.log("2. Semillas diferentes: OK");


// =================================
// PRUEBA 3: LÍMITES DE SALIDA
// =================================

const prng5 = createPrng(12345n);

const min = 1;
const max = 6;
const iterations = 100000;

for (let i = 0; i < iterations; i++) {
    const number = prng5.randomInt(min, max);

    assert.ok(number >= min && number <= max);
}

console.log("3. Límites de salida: OK");


// =================================
// PRUEBA 4: FRECUENCIAS
// =================================

const prng6 = createPrng(12345n);

const frequencies = [0, 0, 0, 0, 0, 0];
const rolls = 60000;

for (let i = 0; i < rolls; i++) {
    const number = prng6.randomInt(1, 6);
    frequencies[number - 1]++;
}

const expected = rolls / 6;

let chiSquare = 0;

for (const observed of frequencies) {
    chiSquare += (observed - expected) ** 2 / expected;
}

console.log("\nFrecuencias:", frequencies);
console.log("Frecuencia esperada:", expected);
console.log("Chi-cuadrado:", chiSquare.toFixed(4));

assert.ok(chiSquare < 11.070);

console.log("4. Frecuencias: OK");


// =================================
// PRUEBA 5: VALIDACIÓN DE ERRORES
// =================================

assert.throws(() => createPrng(0n));
assert.throws(() => createPrng(-1n));
assert.throws(() => createPrng(2147483647n));

const prng7 = createPrng(12345n);

assert.throws(() => prng7.randomInt(10, 5));
assert.throws(() => prng7.randomInt(1.5, 6));
assert.throws(() => prng7.randomInt(1, Number.MAX_SAFE_INTEGER));

console.log("5. Validación de errores: OK");


// =================================
// PRUEBA 6: SECUENCIA DE REFERENCIA
// =================================

const prng8 = createPrng(1n);

const expectedSequence = [
    16807n,
    282475249n,
    1622650073n,
    984943658n,
    1144108930n
].map(state => Number(state) / 2147483647);

const actualSequence = [];

for (let i = 0; i < expectedSequence.length; i++) {
    actualSequence.push(prng8.next());
}

assert.deepEqual(actualSequence, expectedSequence);

console.log("6. Secuencia de referencia: OK");

console.log("\nTodas las pruebas finalizaron correctamente.");
