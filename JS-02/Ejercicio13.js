function soloUnaVez(arr) {
    let resultado = [];
    for (let i = 0; i < arr.length; i++) {
        let elemento = arr[i];
        if (arr.indexOf(elemento) === arr.lastIndexOf(elemento)) {
            resultado.push(elemento);
        }
    }
    return resultado;
}

let numeros = [1, 2, 2, 3, 4, 4, 5];
let resultado = soloUnaVez(numeros);

console.log("Arreglo original: " + numeros);
console.log("Elementos que aparecen solo una vez: " + resultado);
