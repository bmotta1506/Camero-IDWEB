function contarMultiplos(arreglo, numero) {
    let contador = 0;
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] % numero === 0) {
            contador++;
        }
    }
    return contador;
}

let numeros = [2, 4, 5, 8, 10, 12];
let num = 2;
let resultado = contarMultiplos(numeros, num);

console.log("Arreglo: " + numeros);
console.log("Cantidad de múltiplos de " + num + ": " + resultado);
