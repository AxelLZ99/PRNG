const a = 3;
const m = 7;

let seed = 1;
const visited = new Set();

let iterations = 0;

while (!visited.has(seed)) {
    console.log("Estado:", seed);

    visited.add(seed);

    seed = (a * seed) % m;
    iterations++;
}

console.log("\nEstado repetido:", seed);
console.log("Período:", iterations);
