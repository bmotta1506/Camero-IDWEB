let numero1 = parseInt(prompt("Ingrese el primer numero: "));
let numero2 = parseInt(prompt("Ingrese el segundo numero: "));

function Operar(numero1, numero2, operacion){
    return operacion(numero1, numero2);
}

function sumar(x, y){
    return x+y;
}

function restar(x, y){
    return x-y;
}
 
function multiplicar(x, y){
    return x*y;
}

function dividir(x, y){
    return x/y;
}

function modulo(x, y){
    return x%y;
}

function potencia(x, y){
    return x**y;
}

console.log("Números ingresados: " + numero1 + " y " + numero2);
console.log("La suma es: " + Operar(numero1, numero2, sumar));
console.log("La resta es: " + Operar(numero1, numero2, restar));
console.log("La multiplicación es: " + Operar(numero1, numero2, multiplicar));
console.log("La división es: " + Operar(numero1, numero2, dividir));
console.log("El módulo es: " + Operar(numero1, numero2, modulo));
console.log("La potencia es: " + Operar(numero1, numero2, potencia));
