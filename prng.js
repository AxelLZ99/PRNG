const a = 16807n;
const c = 0n;
const m = 2147483647n;

function createPrng(initialSeed) {
    if (
        typeof initialSeed !== "bigint" ||
        initialSeed <= 0n ||
        initialSeed >= m
    ) {
        throw new Error("Semilla inválida");
    }

    let seed = initialSeed;

    // Actualiza el estado interno
    function advance() {
        seed = (a * seed + c) % m;
        return seed;
    }

    // Genera un decimal entre 0 y 1
    function next() {
        return Number(advance()) / Number(m);
    }

    // Genera un entero dentro de un intervalo
    function randomInt(min, max) {
        if (
            !Number.isSafeInteger(min) ||
            !Number.isSafeInteger(max) ||
            min > max
        ) {
            throw new Error("Intervalo inválido");
        }

        const range = BigInt(max) - BigInt(min) + 1n;
        const total = m - 1n;

        if (range > total) {
            throw new Error("Intervalo demasiado grande");
        }

        const limit = total - (total % range);

        while (true) {
            const value = advance() - 1n;

            if (value < limit) {
                return Number((value % range) + BigInt(min));
            }
        }
    }

    return { next, randomInt };
}

// Exportar la función para utilizarla desde otros archivos
module.exports = { createPrng };
