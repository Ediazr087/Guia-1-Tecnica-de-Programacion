//Integrantes //Curso B1 Software
//Victor Choez Arteaga
//Elvis Diaz Ramirez
//Isaac Martinez Vivanco


//Bloque 1 y 2 Ejercicios con cadenas de texto y arreglos.
//Ejercicio 1
//Contar caracteres de una palabra
//Esta función cuenta los caracteres de una palabra dada y muestra el resultado en la consola.
function contarCaracteres(palabra){
    console.log(`${palabra} tiene ${palabra.length} caracteres`);
}
contarCaracteres("Sandia");
//Ejercicio 1 arreglo
//Contar caracteres de varias palabras
for(let i = 0; i < ['Hola','Adiós','Gracias'].length; i++){
    contarCaracteres(['Hola','Adiós','Gracias'][i]);
}

//Ejercicio 2
//Contar apariciones de una letra específica
//Esta función cuenta cuántas veces aparece la letra 'e' en una palabra dada y muestra el resultado en la consola.
function contarLetras(Frase, Letra){
    let i = 0; let contador=0;
    while(Frase.length>i){
        if(Frase[i]==Letra){
            contador++;
        }
        i++;
    }
    console.log(`La letra ${Letra} aparece ${contador} veces en la frase "${Frase}"`);
}
contarLetras('Me encanta el café', 'e');
//Ejercicio2 arreglo
//Contar apariciones de una letra específica en varias frases
//Este bucle recorre un arreglo de frases y llama a la función contarLetras para cada frase, contando las apariciones de la letra 'e'.
for(let i = 0; i < ['Programación en JavaScript','Aprender a programar'].length; i++){
    contarLetras(['Programación en JavaScript','Aprender a programar'][i], 'e');
}


//Ejercicio 3
//Invertir un texto
//Esta función invierte el texto de una palabra dada y muestra el resultado en la consola.
function invertirTexto(Palabra){
    let i = Palabra.length - 1; let Invertida = '';
    while(i >= 0){
        Invertida += Palabra[i];
        i--;
    }
    console.log(`El texto invertido es: ${Invertida}`);
}
invertirTexto('Quito');

//Ejercicio 3 arreglo
//Invertir varios textos
//Este bucle recorre un arreglo de palabras y llama a la función invertirTexto para cada palabra.
for(let i = 0; i < ['Quito','Perú','Colombia'].length; i++){
    invertirTexto(['Quito','Perú','Colombia'][i]);
}

//Ejercicio 4
//Comparar longitudes de cadenas.
//Esta función compara la longitud de dos palabras dadas y muestra cuál es más larga o si son iguales en la consola.
function compararLongitudes(Palabra1, Palabra2){
    if(Palabra1.length > Palabra2.length){
        console.log(`La palabra ${Palabra1} es más larga que ${Palabra2}`);
    } else if (Palabra1.length < Palabra2.length) {
        console.log(`La palabra ${Palabra2} es más larga que ${Palabra1}`);
    } else {
        console.log(`Las palabras ${Palabra1} y ${Palabra2} tienen la misma longitud`);
    }
}
compararLongitudes('Perez', 'Garcia');

//Ejercicio 4 arreglo
//Comparar longitudes de pares de palabras en arreglo
//Este bucle recorre un arreglo de pares de palabras y llama a la función compararLongitudes para cada par.
for(let i = 0; i < [['Garcia','Perez'], ['Lopez','Ramirez']].length; i++){
    compararLongitudes([['Garcia','Perez'], ['Lopez','Ramirez']][i][0], [['Garcia','Perez'], ['Lopez','Ramirez']][i][1]);
}

//Ejercicio 5
//Iniciales de un nombre completo
//Esta función extrae las iniciales de un nombre completo dado y muestra el resultado en la consola.
function obtenerIniciales(NombreCompleto){
    let i = 0; let Iniciales = '';
    while(i < NombreCompleto.length){
        if(NombreCompleto[i] === ' ' && i + 1 < NombreCompleto.length){
            Iniciales += NombreCompleto[i + 1];
        }
        i++;
    }
    console.log(`Las iniciales de ${NombreCompleto} son: ${Iniciales}`);
}
obtenerIniciales(' Ana María Torres ');

//Ejercicio 5 arreglo
//Iniciales de varios nombres completos
let nombres = [' Ana María Torres', ' Luis Miguel', ' Carla Gómez'];
for(let i = 0; i < nombres.length; i++){
    obtenerIniciales(nombres[i]);
}

//Ejercicio 6
//Reemplazo de caracteres
//Esta función reemplaza todas las apariciones de la letra 'a' por '4' en una palabra dada y muestra el resultado en la consola.
function reemplazarCaracteres(Palabra){
    let i = 0; let Nuevaletra = '';
    while(i < Palabra.length){
        if(Palabra[i] === 'o'){
            Nuevaletra += '#';
        } else {
            Nuevaletra += Palabra[i];
        }
        i++;
    }
    console.log(`La palabra ahora es: ${Nuevaletra}`);
}  
reemplazarCaracteres('Programador');

//Ejercicio 6 arreglo
//Reemplazo de caracteres en varios textos
let textos = ['Programador', 'Motor', 'Ingeniero'];
for(let i = 0; i < textos.length; i++){
    reemplazarCaracteres(textos[i]);
}

//Ejercicio 7
//Palabra palíndroma
//Esta función verifica si una palabra dada es un palíndromo y muestra el resultado en la consola.
function esPalindromo(Palabra){
    let i = 0; let Invertida = '';
    while(i < Palabra.length){
        Invertida = Palabra[i] + Invertida;
        i++;
    }
    if(Invertida === Palabra){
        console.log(`La palabra ${Palabra} es un palíndromo`);
    } else {
        console.log(`La palabra ${Palabra} no es un palíndromo`);
    }
}
esPalindromo('radar');

//Ejercicio 7 arreglo
//Verificar varias palabras son palíndromos
let palabras = ['radar', 'nivel', 'oso'];
for(let i = 0; i < palabras.length; i++){
    esPalindromo(palabras[i]);
}

//Ejercicio 8
//Frase con mayor cantidad de caracteres
//Esta función compara dos frases dadas y muestra cuál tiene más caracteres en la consola.
function fraseMasLarga(frase1, frase2){
    let MaximaLongitud = 0; let FraseLarga = '';
    if(frase1.length > MaximaLongitud){
        MaximaLongitud = frase1.length;
        FraseLarga = frase1;
    }
    if(frase2.length > MaximaLongitud){
        MaximaLongitud = frase2.length;
        FraseLarga = frase2;
    }
    console.log(`La frase más larga es: "${FraseLarga}" con ${MaximaLongitud} caracteres`);
}
fraseMasLarga('Me gusta el futbol', 'Prefiero el baloncesto');

//Ejercicio 8 arreglo
//Frase con más caracteres en varios pares
let frases = [['Me gusta el futbol', 'Prefiero el baloncesto'], ['Hola', 'Adios']];
for(let i = 0; i < frases.length; i++){
    fraseMasLarga(frases[i][0], frases[i][1]);
}

//Ejercicio 9
//Contar apariciones de un carácter elegido
//Esta función cuenta cuántas veces aparece un carácter específico en una palabra dada y muestra el resultado en la consola.
function contarCaracterEspecifico(Palabra, Caracter){
    let i = 0; let contador = 0;
    while(i < Palabra.length){
        if(Palabra[i] === Caracter){
            contador++;
        }
        i++;
    }
    console.log(`El carácter "${Caracter}" aparece ${contador} veces en la palabra "${Palabra}"`);
}
contarCaracterEspecifico('Examen de programación', 'm');

//Ejercicio 9 arreglo
//Contar apariciones de un carácter en varios textos
let textos2 = ['Examen de programación', 'Hola', 'Mundo'];
for(let i = 0; i < textos2.length; i++){
    contarCaracterEspecifico(textos2[i], 'o');
}

//Ejercicio 10
//Dividir oración en palabras
//Esta función divide una oración dada en palabras y muestra cada palabra en la consola.
function dividirOracion(Oracion){
    let i = 0; let Palabra = '';
    while(i < Oracion.length){
        if(Oracion[i] !== ' '){
            Palabra += Oracion[i];
        } else if (Palabra.length > 0){
            console.log(Palabra);
            Palabra = '';
        }
        i++;
    } 
    if(Palabra.length > 0){
        console.log(Palabra);
    }
}
dividirOracion(' Me gusta aprender Programación');

//Ejercicio 10 arreglo
//Dividir varias oraciones en palabras
let oraciones = [' Me gusta aprender Programación', 'Hola mundo'];
for(let i = 0; i < oraciones.length; i++){
    dividirOracion(oraciones[i]);
}
//Fin Bloque 1 y 2


//Bloque 3 y Bloque 4: Problemas Secuenciales Numéricos (10 ejercicios, sin arreglos y con arreglos).
//Ejercicio 1 
//Calcular el promedio de 5 números.
//Esta función calcula el promedio de cinco números dados y muestra el resultado en la consola.
function calcularPromedio(num1, num2, num3, num4, num5){
    let suma = num1 + num2 + num3 + num4 + num5;
    let promedio = suma / 5;
    console.log(`El promedio es: ${promedio}`);
}
calcularPromedio(5, 7, 9, 3, 6);
//Ejercicio 1 arreglo
//Calcular el promedio de varios conjuntos de 5 números.
let conjuntos = [[5, 7, 9, 3, 6], [30, 35, 40, 45, 50]];
for(let i = 0; i < conjuntos.length; i++){
    calcularPromedio(conjuntos[i][0], conjuntos[i][1], conjuntos[i][2], conjuntos[i][3], conjuntos[i][4]);
}

//Ejercicio 2
//Contar cuántos de 5 números son impares.
//Esta función cuenta cuántos números dados son impares y muestra el resultado en la consola.
function impares(numeros){
    let contador = 0; let i=0;
    while(i < numeros.length){
        if(numeros[i] % 2 !== 0){
            contador++;
        }
        i++;
    }
    console.log(`Cantidad de impares: ${contador}`);
}
impares([5, 7, 9, 3, 6]);

//Ejercicio 2 arreglo
//Contar cuántos de 5 números son impares en varios conjuntos.
let conjuntos2 = [[5, 7, 9, 3, 6], [30, 35, 40, 45, 50]];
for(let i = 0; i < conjuntos2.length; i++){
    impares(conjuntos2[i]);
}

//Ejercicio 3
//Esta funcion cuenta las edades ingresadas y muestra cuántas son mayores de edad.
function contarMayoresDeEdad(edad1, edad2, edad3, edad4, edad5){
    let contador = 0;
    if(edad1 >= 18) contador++;
    if(edad2 >= 18) contador++;
    if(edad3 >= 18) contador++;
    if(edad4 >= 18) contador++;
    if(edad5 >= 18) contador++;
    console.log(`Cantidad de mayores de edad: ${contador}`);
}
contarMayoresDeEdad(15, 22, 18, 30, 12);

//Ejercicio 3 arreglo
//Contar cuántas edades son mayores de edad en varios conjuntos.
let edades = [[15, 22, 18, 30, 19], [17, 19, 20, 8, 25]];
for(let i = 0; i < edades.length; i++){
    contarMayoresDeEdad(edades[i][0], edades[i][1], edades[i][2], edades[i][3], edades[i][4]);
}

//Ejercicio 4
//Esta funcion busca un valor en 4 numeros y muestra si se encuentra o no.
function buscarValor(num1, num2, num3, num4,){
    let valorBuscado=15;
    if(num1 === valorBuscado || num2 === valorBuscado || num3 === valorBuscado || num4 === valorBuscado){
        console.log(`El valor ${valorBuscado} se encuentra entre los números ingresados.`);
    } else {
        console.log(`El valor ${valorBuscado} no se encuentra entre los números ingresados.`);
    }
}
buscarValor(5, 10, 15, 20, 10);

//Ejercicio 4 arreglo
//Esta funcion busca un valor en un arreglo.
let conjuntos3 = [[5, 10, 15, 20], [25, 30, 35, 40]];
for(let i = 0; i < conjuntos3.length; i++){
    buscarValor(conjuntos3[i][0], conjuntos3[i][1], conjuntos3[i][2], conjuntos3[i][3]);
}

//Ejercicio 5
//Esta funcion permite concadenar 3 palabras y muestra el resultado.
function concatenarPalabras(palabra1, palabra2, palabra3){
    let resultado = palabra1 + ' ' + palabra2 + ' ' + palabra3;
    console.log(`Las palabras concatenadas son: ${resultado}`);
}   
concatenarPalabras('me', 'gusta', 'programar');

//Ejercicio 5 arreglo
//Concatenar varias palabras en de un arreglo.
let palabras2 = [['me', 'gusta', 'programar']];
for(let i = 0; i < palabras2.length; i++){
    concatenarPalabras(palabras2[i][0], palabras2[i][1], palabras2[i][2]);
}

//Ejercicio 6
//Esta funcion calculo el cubo de 3 numeros y muestra el resultado.
function calcularCubo(num1, num2, num3){
    let cubo1= num1 ** 3;
    let cubo2= num2 ** 3;
    let cubo3= num3 ** 3;
    console.log(`El cubo de ${num1} es ${cubo1}, el cubo de ${num2} es ${cubo2}, y el cubo de ${num3} es ${cubo3}`);
}
calcularCubo(2, 3, 4);

//Ejercicio 6 arreglo
//Esta funcion calciula el cubo de varios conjuntos.
let nuevocubos = [[2, 3, 4], [5, 6, 7]];
for(let i = 0; i < nuevocubos.length; i++){
    calcularCubo(nuevocubos[i][0], nuevocubos[i][1], nuevocubos[i][2]);
}

//Ejercicio 7
//Esta funcion muestra la tabla de multiplicar de un numero.
function tablaMultiplicar(numero){
    let i = 1;
    while(i <= 10){
        console.log(`${numero} x ${i} = ${numero * i}`);
        i++;
    }
}
tablaMultiplicar(5);

//Ejercicio 7 arreglo
//Mostrar la tabla de multiplicar de varios elementos de un arreglo.
let numerosTabla = [7, 9];
for(let i = 0; i < numerosTabla.length; i++){
    tablaMultiplicar(numerosTabla[i]);
}

//Ejercicio 8
//Esta funcion calcula el factorial de un numero.
function calcularFactorial(numero){
    let factorial = 1; let i = 1;
    while(i <= numero){
        factorial *= i;
        i++;
    }
    console.log(`El factorial de ${numero} es ${factorial}`);
}
calcularFactorial(5);

//Ejercicio 8 arreglo
//Calcular el factorial de varios números en un arreglo.
let numerosFactorial = [5, 6];
for(let i = 0; i < numerosFactorial.length; i++){
    calcularFactorial(numerosFactorial[i]);
}

//Ejercicio 9
//Esta funcion lee 4 numeros y muestra cuales son pares.
function numerosPares(num1, num2, num3, num4){
    let pares = [];
    if(num1 % 2 === 0) pares.push(num1);
    if(num2 % 2 === 0) pares.push(num2);
    if(num3 % 2 === 0) pares.push(num3);
    if(num4 % 2 === 0) pares.push(num4);
    console.log(`Números pares: ${pares.join(', ')}`);
}
numerosPares(10, 15, 20, 25);

//Ejercicio 9 arreglo
//Mostrar los números pares de varios conjuntos en un arreglo.
let conjuntosPares = [[8, 11, 26, 45], [30, 35, 40, 45]];
for(let i = 0; i < conjuntosPares.length; i++){
    numerosPares(conjuntosPares[i][0], conjuntosPares[i][1], conjuntosPares[i][2], conjuntosPares[i][3]);
}

//Ejercicio 10
//Esta funcion permite sumar 2 grupos de 3 numeros y muestra el resultado.
function sumarGrupos(num1, num2, num3, num4, num5, num6){
    let suma1 = num1 + num2 + num3;
    let suma2 = num4 + num5 + num6;
    console.log(`La suma del primer grupo es: ${suma1}`);
    console.log(`La suma del segundo grupo es: ${suma2}`);
}
sumarGrupos(1, 2, 3, 4, 5, 6);
//Ejercicio 10 arreglo
//suma de 2 arreglos.
let arreglo = [[1, 2, 3, 4, 5, 6], [10, 20, 30, 40, 50, 60]];
for(let i = 0; i < arreglo.length; i++){
    sumarGrupos(arreglo[i][0], arreglo[i][1], arreglo[i][2], arreglo[i][3], arreglo[i][4], arreglo[i][5]);
}






//Taller
//Fila2
//Ejercicio: contar cuantas palabras hay en una frase.
function contarPalabras(Frase){
    let i = 0; let contador=0;
    while(Frase.length>i){
        if(Frase[i]==' '){
            contador++;
        }
        i++;
    }
    console.log(`Hay ${contador} palabras en la frase "${Frase}"`);
}
contarPalabras("profe pongame buena nota");
contarPalabras("Hola que tal");
