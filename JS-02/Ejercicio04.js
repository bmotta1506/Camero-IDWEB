let precio1 = parseFloat(prompt("Ingrese el primer precio: "));
let precio2 = parseFloat(prompt("Ingrese el segundo precio: "));

function calcularPrecio(precio1, precio2, callback){
    let total = precio1+precio2;
    return callback(total);
}

console.log("Precio primer producto: "+precio1);
console.log("Precio segundo producto: "+precio2);
const mostrar = (total) => "El precio a pagar es de "+total;

console.log(calcularPrecio(precio1, precio2, mostrar));