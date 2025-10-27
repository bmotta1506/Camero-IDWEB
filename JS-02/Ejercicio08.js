function invertirArreglo(arreglo) {
    let nuevo = [];
    for (let i = arreglo.length - 1; i >= 0; i--) {
        nuevo.push(arreglo[i]);
    }
    return nuevo;
}

let numeros = [1, 2, 3, 4, 5];
let invertido = invertirArreglo(numeros);

console.log("Arreglo original: " + numeros);
console.log("Arreglo invertido: " + invertido);