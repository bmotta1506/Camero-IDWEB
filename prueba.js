//=====FUNCIONES DECLARADAS======

/*   function nombreFuncion(parametros opcionales){
        -----cuerpo de la funcion------
            return resultado; //opcional
    }
*/

    function multiplicacion(x, y){
        return x*y;
    }
    console.log(multiplicacion(4,6));
    alert(multiplicacion(4, 5));

//=====FUNCIONES EXPRESADAS======

/*    const nombre= function nombreFuncion(parametros, opcionales){
         ----cuerpo de la funcion------   
            return resultado; //Opcional
    }
        ======> NO ES NECESARIO NOMBRE DE LA FUNCION <=======

    const nombre=function (parametros, opcionales){
        -----cuerpo de la funcion-----
            return resultado;
    }
*/
    //Funcion expresada con nombre
    const sumar = function sumarNumeros(a,b){
        return a+b;
    }
    //Funcion Anonima
    const sumarA = function (a,b){
        return a+b;
    }
    console.log("La primera suma es: "+sumar(5,15));
    console.log("La segunda suma es: "+sumarA(5,50));


//=====FUNCIONES FLECHA=====

/*  const nombreFuncion = (parametrosOpcionales) => {
        ----cuerpo de la funcion----
            return resultado;
    }    
*/
    //Funcion fecha con bloque (ARROW FUNCTION)
    const multiplicar = (a, b) => {
        return a*b;
    };
    //Funcion flecha (ARROW FUNCTION)
    const multiplicarA = (a, b) => a*b;
    console.log("El primer producto es: " +multiplicar(2,5));
    console.log("El segundo producto es: " + multiplicarA(7,4));

//====fUNCIONES ANIDADAS=====
    function saludo1(){
        let nombre = "Brayan";
        function mostrarNombre(){ //Funcion Anidada
            console.log("Saludo 1 Hola "+nombre);
        }
        mostrarNombre(); //Llama a la funcion interna
    }
    saludo1(); //Llama a la funcion

    function saludo2(){
        let nombre = "Teodoro";
        function mensaje(){
            return "Saludo 2: Hola " + nombre;  
        }
        return mensaje();
    }
    console.log(saludo2());

    function calculadora(a,b){
        function sumar(){
            return a+b;
        }
        console.log("La suma de la calculadora 1 es: "+sumar())
    }
    calculadora(7,8);
    
    function calculadora2(a, b){
        function suma(){
            return a+b;
        }
        function resta(){
            return a-b;
        }
        function multiplicacion(){
            return a*b;
        }
        console.log("La suma de la segunda calculadora es: "+suma());
        console.log("La resta de la segunda calculadora es: "+resta());
        console.log("La multiplicacion de la segunda calculadora es: "+multiplicacion());
    }
    calculadora2(7,6);

    function contador(){
        let contador = 0;
        function incrementar(){
            contador++;
            console.log("Contador: "+contador)
        }
        incrementar();
        incrementar();
        incrementar();
        incrementar();
    }
    contador();
