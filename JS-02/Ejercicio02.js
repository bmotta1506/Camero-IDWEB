let numero = parseInt(prompt("Ingrese el numero a evaluar: "))

const evaluarNumero = (numero) =>
    numero < 0
        ? `El numero ${numero} es negativo`
    : numero > 0
        ? `El numero ${numero} es positivo`
    : "El numero es cero";

console.log(evaluarNumero(numero));