function contarUnicos(arreglo) {
    let unicos = new Set(arreglo);
    return unicos.size;
}

let numeros = [1, 2, 2, 3, 4, 4, 5];
let resultado = contarUnicos(numeros);

console.log("Arreglo: " + numeros);
console.log("Cantidad de valores únicos: " + resultado);