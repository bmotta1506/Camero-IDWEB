function operacionesArreglos(a, b) {
    let union = [...new Set([...a, ...b])];
    let interseccion = a.filter(x => b.includes(x));
    let diferencia = a.filter(x => !b.includes(x));
    return [union, interseccion, diferencia];
}

let arreglo1 = [1, "hola", true, 5];
let arreglo2 = [5, false, "hola", 9];

let [union, interseccion, diferencia] = operacionesArreglos(arreglo1, arreglo2);

console.log("Arreglo 1: " + arreglo1);
console.log("Arreglo 2: " + arreglo2);
console.log("Unión: " + union);
console.log("Intersección: " + interseccion);
console.log("Diferencia: " + diferencia);
