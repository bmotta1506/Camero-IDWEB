let arreglo = new Array(5);

for(let i=0; i<arreglo.length; i++){
    arreglo[i]=parseInt(prompt("Ingrese el numero de la posicion: "+(i+1)));
}

function suma(arreglo){
    let suma=0;
    for(let i=0; i<arreglo.length;i++){
        if(arreglo[i]>0){
            suma+=arreglo[i];
        }
    }
    return suma;
}

console.log("La suma solo de los numeros positivos de "+arreglo+" es: "+suma(arreglo));