function menorYMayor(arreglo) {
    if (arreglo.length === 0) {
        return [];
    }
    let menor = arreglo[0];
    let mayor = arreglo[0];
    for (let i = 1; i < arreglo.length; i++) {
        if (arreglo[i] < menor) {
            menor = arreglo[i];
        }
        if (arreglo[i] > mayor) {
            mayor = arreglo[i];
        }
    }
    return [menor, mayor];
}

let numeros = [5, 8, -3, 10, 2, 7];
let resultado = menorYMayor(numeros);

console.log("Arreglo original: " + numeros);
console.log("Menor y mayor: " + resultado);