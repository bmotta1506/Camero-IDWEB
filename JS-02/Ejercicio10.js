function paresAlCuadrado(arreglo) {
    let nuevo = [];
    for (let i = 0; i < arreglo.length; i++) {
        if (arreglo[i] % 2 === 0) {
            nuevo.push(arreglo[i] ** 2);
        }
    }
    return nuevo;
}

let numeros = [1, 2, 3, 4, 5, 6];
let resultado = paresAlCuadrado(numeros);

console.log("Arreglo original: " + numeros);
console.log("Números pares al cuadrado: " + resultado);
