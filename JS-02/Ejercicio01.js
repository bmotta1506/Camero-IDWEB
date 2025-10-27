function promedio01(a, b ,c){
    return (a+b+c)/3;
}
console.log("FUNCION DECLARADA: Promedio es: "+promedio01(13, 15, 18).toFixed(2));

const promedio02 = function(a, b, c){
    return (a+b+c)/3;
}
console.log("FUNCION EXPRESADA: Promedio es: "+promedio02(34, 54, 12).toFixed(2));

const promedio03 = (a, b, c) => {
    return (a+b+c)/3;
}
console.log("FUNCION FLECHA CON BLOQUE: Promedio es: "+promedio03(123, 43, 174).toFixed(2));

const promedio04 = (a, b, c) => (a+b+c)/3;
console.log("FUNCION FLECHA SIMPLIFICADA: Promedio es: "+promedio04(213, 342, 54).toFixed(2));