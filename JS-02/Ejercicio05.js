let numero = parseFloat(prompt("Ingrese un numero: "));

function mostrarResultado( numero){
    function calcularDoble(num){
        return num*2;
    }
    return calcularDoble(numero);
}

console.log("El doble del numero "+numero+ " es: "+mostrarResultado(numero));