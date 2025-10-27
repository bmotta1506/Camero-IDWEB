function diferenciaSimetrica(a, b) {
    let soloA = a.filter(x => !b.includes(x));
    let soloB = b.filter(x => !a.includes(x));
    return [...soloA, ...soloB];
}

let arreglo1 = [1, 2, 3, 4];
let arreglo2 = [3, 4, 5, 6];
let resultado = diferenciaSimetrica(arreglo1, arreglo2);

console.log("Arreglo 1: " + arreglo1);
console.log("Arreglo 2: " + arreglo2);
console.log("Diferencia simétrica: " + resultado);
