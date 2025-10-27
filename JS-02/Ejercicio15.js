function esSubconjunto(a, b) {
    for (let i = 0; i < a.length; i++) {
        if (!b.includes(a[i])) {
            return false;
        }
    }
    return true;
}

let arreglo1 = [1, 2, 3];
let arreglo2 = [1, 2, 3, 4, 5];

console.log("Arreglo 1: " + arreglo1);
console.log("Arreglo 2: " + arreglo2);
console.log("¿Arreglo 1 es subconjunto de Arreglo 2?: " + esSubconjunto(arreglo1, arreglo2));
