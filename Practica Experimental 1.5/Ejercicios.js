// // // BLOQUE 1 – Ejercicios con cadenas (datos ingresados por usuario)
// // 1. Contar caracteres de una palabra
function contarCaracteres(palabra) {
  return palabra.length;
}

let palabra1 = prompt("Ingrese una palabra:");
let cantidad1 = contarCaracteres(palabra1);
console.log(`La palabra tiene ${cantidad1} letras.`);
alert(`La palabra tiene ${cantidad1} letras.`);

// 2. Contar apariciones de una letra específica
function contarApariciones(cadena, caracter) {
  let contador = 0;
  for(let i = 0; i < cadena.length; i++) {
    if(cadena[i] == caracter) {
      contador++;
    }
  }
  return contador;
}

let cadena2 = prompt("Ingrese una cadena de texto:");
let caracter2 = prompt("Ingrese el caracter a buscar:");
let resultado2 = contarApariciones(cadena2, caracter2);
console.log(`La letra "${caracter2}" aparece ${resultado2} veces.`);
alert(`La letra "${caracter2}" aparece ${resultado2} veces.`);

// 3. Invertir un texto
function invertirTexto(texto) {
  let textoInvertido = "";
  for(let i = texto.length - 1; i >= 0; i--) {
    textoInvertido += texto[i];
  }
  return textoInvertido;
}

let texto3 = prompt("Ingrese un texto:");
let resultado3 = invertirTexto(texto3);
console.log(`Texto invertido: ${resultado3}`);
alert(`Texto invertido: ${resultado3}`);

// 4. Comparar longitudes de apellidos
function compararLongitudes(cadena1, cadena2) {
  if (cadena1.length > cadena2.length) {
    return `El apellido '${cadena1}' tiene más letras.`;
  } else if (cadena2.length > cadena1.length) {
    return `El apellido '${cadena2}' tiene más letras.`;
  } else {
    return "Ambos apellidos tienen la misma cantidad de letras.";
  }
}

let apellido1 = prompt("Ingrese el primer apellido:");
let apellido2 = prompt("Ingrese el segundo apellido:");
let resultado4 = compararLongitudes(apellido1, apellido2);
console.log(resultado4);
alert(resultado4);

// 5. Iniciales de un nombre completo
function obtenerIniciales(nombreCompleto) {
  let palabras = nombreCompleto.split(" ");
  let iniciales = "";
  
  for(let i = 0; i < palabras.length; i++) {
    if(palabras[i].length > 0) {
      iniciales += palabras[i][0].toUpperCase() + ".";
    }
  }
  
  return iniciales;
}

let nombre5 = prompt("Ingrese su nombre completo:");
let iniciales5 = obtenerIniciales(nombre5);
console.log(`Iniciales: ${iniciales5}`);
alert(`Iniciales: ${iniciales5}`);

// 6. Reemplazo de caracteres
function reemplazarCaracteres(palabra) {
  let nuevaPalabra = "";
  for(let i = 0; i < palabra.length; i++) {
    if(palabra[i] === 'o') {
      nuevaPalabra += '#';
    } else {
      nuevaPalabra += palabra[i];
    }
  }
  return nuevaPalabra;
}

let entrada6 = prompt("Ingrese una palabra:");
let resultado6 = reemplazarCaracteres(entrada6);
console.log(`Resultado: ${resultado6}`);
alert(`Resultado: ${resultado6}`);

// 7. Palabra palíndroma
function esPalindromo(texto) {
  let textoInvertido = "";
  for(let i = texto.length - 1; i >= 0; i--) {
    textoInvertido += texto[i];
  }
  return texto === textoInvertido;
}

let entrada7 = prompt("Ingrese una palabra:");
let resultado7 = esPalindromo(entrada7);
console.log(`La palabra '${entrada7}' ${resultado7 ? 'es' : 'no es'} un palíndromo.`);
alert(`La palabra '${entrada7}' ${resultado7 ? 'es' : 'no es'} un palíndromo.`);

// 8. Frase con mayor cantidad de caracteres
function fraseMasLarga(frase1, frase2) {
  if(frase1.length > frase2.length) {
    return frase1;
  } else {
    return frase2;
  }
}

let frase8a = prompt("Ingrese la primera frase:");
let frase8b = prompt("Ingrese la segunda frase:");
let resultado8 = fraseMasLarga(frase8a, frase8b);
console.log(`La frase '${resultado8}' tiene más caracteres.`);
alert(`La frase '${resultado8}' tiene más caracteres.`);

// 9. Contar apariciones de un carácter elegido
function contarLetra(cadena, letra) {
  let total = 0;
  for(let i = 0; i < cadena.length; i++) {
    if(cadena[i] === letra) {
      total++;
    }
  }
  return total;
}

let frase9 = prompt("Ingrese un texto:");
let letra9 = prompt("Ingrese el carácter a buscar:");
let resultado9 = contarLetra(frase9, letra9);
console.log(`La letra '${letra9}' aparece ${resultado9} veces.`);
alert(`La letra '${letra9}' aparece ${resultado9} veces.`);

// 10. Dividir oración en palabras
function dividirFrase(fraseCompleta) {
  return fraseCompleta.split(" ");
}

let entrada10 = prompt("Ingrese una oración:");
let palabras10 = dividirFrase(entrada10);

console.log("Palabras:");
for(let i = 0; i < palabras10.length; i++) {
  console.log(palabras10[i]);
}

alert("Palabras:\n" + palabras10.join("\n"));
// // // BLOQUE 2 - Ejercicios de Cadenas con Arreglos (VERSIÓN BÁSICA)
 // 1. Contar letras de palabras en arreglo
function contarLetras(palabra) {
    return palabra.length;
}

let palabrasArray1 = ["sol", "luna", "estrella"];

for(let indice1 = 0; indice1 < palabrasArray1.length; indice1++) {
    let cantidadLetras1 = contarLetras(palabrasArray1[indice1]);
    console.log(palabrasArray1[indice1] + " tiene " + cantidadLetras1 + " letras");
    alert(palabrasArray1[indice1] + " tiene " + cantidadLetras1 + " letras");
}

// 2. Contar apariciones de letra en cadena
function contarLetraEspecifica(palabra, letra) {
    let contador2 = 0;
    for(let indice2 = 0; indice2 < palabra.length; indice2++) {
        if(palabra[indice2] === letra) {
            contador2++;
        }
    }
    return contador2;
}

let palabra2 = "banana";
let letraBuscada2 = "a";

let cantidadApariciones2 = contarLetraEspecifica(palabra2, letraBuscada2);
console.log("La letra '" + letraBuscada2 + "' aparece " + cantidadApariciones2 + " veces");
alert("La letra '" + letraBuscada2 + "' aparece " + cantidadApariciones2 + " veces");

// 3. Invertir varios textos 
function invertirTexto(texto) {
    let textoInvertido3 = "";
    for(let indice3 = texto.length - 1; indice3 >= 0; indice3--) {
        textoInvertido3 += texto[indice3];
    }
    return textoInvertido3;
}

let textosArray3 = ["hola", "amor", "javascript"];

for(let indice3 = 0; indice3 < textosArray3.length; indice3++) {
    let resultadoInversion3 = invertirTexto(textosArray3[indice3]);
    console.log(textosArray3[indice3] + " -> " + resultadoInversion3);
    alert(textosArray3[indice3] + " -> " + resultadoInversion3);
}

// 4. Comparar longitudes de pares de palabras
function compararPalabras(palabra1, palabra2) {
    if(palabra1.length > palabra2.length) {
        return palabra1 + " tiene más letras que " + palabra2;
    } else {
        return palabra2 + " tiene más letras que " + palabra1;
    }
}

let paresPalabras4 = [["amor", "cariño"], ["hola", "adiós"]];

for(let indice4 = 0; indice4 < paresPalabras4.length; indice4++) {
    let resultadoComparacion4 = compararPalabras(paresPalabras4[indice4][0], paresPalabras4[indice4][1]);
    console.log(resultadoComparacion4);
    alert(resultadoComparacion4);
}

// 5. Iniciales de varios nombres completos
function obtenerIniciales(nombre) {
    let iniciales5 = nombre[0] + ".";
    
    for(let indice5 = 0; indice5 < nombre.length; indice5++) {
        if(nombre[indice5] === " ") {
            iniciales5 += nombre[indice5 + 1] + ".";
        }
    }
    
    return iniciales5;
}

let nombresArray5 = ["Elkin Mathias", "Donald"];

for(let indice5 = 0; indice5 < nombresArray5.length; indice5++) {
    let resultadoIniciales5 = obtenerIniciales(nombresArray5[indice5]);
    console.log(nombresArray5[indice5] + " -> " + resultadoIniciales5);
    alert(nombresArray5[indice5] + " -> " + resultadoIniciales5);
}

// 6. Reemplazo de caracteres en varios textos
function cambiarLetra(palabra, letraVieja, letraNueva) {
    let nuevaPalabra6 = "";
     
    for(let indice6 = 0; indice6 < palabra.length; indice6++) {
        if(palabra[indice6] === letraVieja) {
            nuevaPalabra6 += letraNueva;
        } else {
            nuevaPalabra6 += palabra[indice6];
        }
    }
    
    return nuevaPalabra6;
}

let palabrasArray6 = ["casa", "amor", "gato"];
let letraCambiar6 = "a";
let letraNueva6 = "o";

for(let indice6 = 0; indice6 < palabrasArray6.length; indice6++) {
    let palabraCambiada6 = cambiarLetra(palabrasArray6[indice6], letraCambiar6, letraNueva6);
    console.log(palabrasArray6[indice6] + " -> " + palabraCambiada6);
    alert(palabrasArray6[indice6] + " -> " + palabraCambiada6);
}

// 7. Palíndromos en un arreglo 
function verificarPalindromos() {
    let palabrasArray7 = ["Holis", "rosa", "Eres una luz", "eres linda"];
    
    for (let indice7 = 0; indice7 < palabrasArray7.length; indice7++) {
        let palabraActual7 = palabrasArray7[indice7];
        let palabraInvertida7 = "";
        
        for (let j7 = palabraActual7.length - 1; j7 >= 0; j7--) {
            palabraInvertida7 += palabraActual7[j7];
        }
        
        if (palabraActual7 === palabraInvertida7) {
            console.log(palabraActual7 + " es palindromo");
            alert(palabraActual7 + " es palindromo");
        } else {
            console.log(palabraActual7 + " no es palindromo");
            alert(palabraActual7 + " no es palindromo");
        }
    }
}

verificarPalindromos();

// 8. Frase con más caracteres
function fraseConMasCaracteres(paresFrases) {
    for (let indice8 = 0; indice8 < paresFrases.length; indice8++) {
        let frase1_8 = paresFrases[indice8][0];
        let frase2_8 = paresFrases[indice8][1];
        
        if (frase1_8.length > frase2_8.length) {
            console.log(frase1_8 + " tiene más caracteres");
            alert(frase1_8 + " tiene más caracteres");
        } else if (frase2_8.length > frase1_8.length) {
            console.log(frase2_8 + " tiene más caracteres");
            alert(frase2_8 + " tiene más caracteres");
        } else {
            console.log("Las dos frases tienen igual caracteres");
            alert("Las dos frases tienen igual caracteres");
        }
    }
}

let entradaFrases8 = [
    ["Me gusta el fútbol", "Prefiero el baloncesto"],
    ["Hola", "Adiós"]
];

fraseConMasCaracteres(entradaFrases8);

// 9. Contar apariciones de caracter en textos
function contarAparicionesTexto(entradaDatos) {
    for (let indice9 = 0; indice9 < entradaDatos.length; indice9++) {
        let texto9 = entradaDatos[indice9][0];
        let caracter9 = entradaDatos[indice9][1];
        let contador9 = 0;

        for (let j9 = 0; j9 < texto9.length; j9++) {
            if (texto9[j9] === caracter9) {
                contador9++;
            }
        }

        console.log('En el texto "' + texto9 + '", "' + caracter9 + '" aparece ' + contador9 + ' veces.');
        alert('En el texto "' + texto9 + '", "' + caracter9 + '" aparece ' + contador9 + ' veces.');
    }
}

let entradaDatos9 = [
    ["La programación es divertida", "a"],
    ["JavaScript es genial", "e"]
];

contarAparicionesTexto(entradaDatos9);

// 10. Dividir varias oraciones en palabras
function dividirOraciones(oracionesArray) {
    for (let indice10 = 0; indice10 < oracionesArray.length; indice10++) {
        let palabras10 = oracionesArray[indice10].split(" ");
        console.log("Oración " + (indice10 + 1) + ": " + palabras10.join(", "));
        alert("Oración " + (indice10 + 1) + ": " + palabras10.join(", "));
    }
}

let oracionesArray10 = ["Me gusta aprender programación", "Hola mundo"];
dividirOraciones(oracionesArray10);

// BLOQUE 3 – Problemas Secuenciales Numéricos (sin arreglos)
// 17. Promedio de 5 números
function calcularPromedio17() {
    let suma17 = 0;
    
    for(let i17 = 1; i17 <= 5; i17++) {
        let numero17 = parseFloat(prompt("Ingresa el número " + i17 + ":"));
        suma17 += numero17;
    }
    
    let promedio17 = suma17 / 5;
    
    console.log("Promedio = " + promedio17);
    alert("Promedio = " + promedio17);
}

calcularPromedio17();

// 18. Contar cuántos de 5 números son impares
function contarImpares18() {
    let contador18 = 0;
    
    for(let i18 = 1; i18 <= 5; i18++) {
        let numero18 = parseInt(prompt("Ingresa el número " + i18 + ":"));
        if(numero18 % 2 !== 0) {
            contador18++;
        }
    }
    
    console.log("Cantidad de impares = " + contador18);
    alert("Cantidad de impares = " + contador18);
}

contarImpares18();

// 19. Contar mayores de edad
function contarMayoresEdad19() {
    let contador19 = 0;
    
    for(let i19 = 1; i19 <= 5; i19++) {
        let edad19 = parseInt(prompt("Ingresa la edad " + i19 + ":"));
        if(edad19 >= 18) {
            contador19++;
        }
    }
    
    console.log("Mayores de edad: " + contador19);
    alert("Mayores de edad: " + contador19);
}

contarMayoresEdad19();

// 20. Buscar valor
function buscarValor20() {
    let valorBuscado20 = parseInt(prompt("¿Qué valor quieres buscar?"));
    let encontrado20 = false;
    
    for(let i20 = 1; i20 <= 4; i20++) {
        let numero20 = parseInt(prompt("Ingresa el número " + i20 + ":"));
        if(numero20 === valorBuscado20) {
            encontrado20 = true;
        }
    }
    
    if(encontrado20) {
        console.log("El valor " + valorBuscado20 + " existe.");
        alert("El valor " + valorBuscado20 + " existe.");
    } else {
        console.log("El valor " + valorBuscado20 + " no existe.");
        alert("El valor " + valorBuscado20 + " no existe.");
    }
}

buscarValor20();

// 21. Concatenar 3 palabras
function concatenarPalabras21() {
    let frase21 = "";
    
    for(let i21 = 1; i21 <= 3; i21++) {
        let palabra21 = prompt("Ingresa la palabra " + i21 + ":");
        frase21 += palabra21 + " ";
    }
    
    console.log(frase21);
    alert(frase21);
}

concatenarPalabras21();

// 22. Cubo de 3 números
function calcularCubos22() {
    let resultados22 = "";
    
    for(let i22 = 1; i22 <= 3; i22++) {
        let numero22 = parseInt(prompt("Ingresa el número " + i22 + ":"));
        let cubo22 = numero22 * numero22 * numero22;
        resultados22 += cubo22 + ", ";
    }
    
    console.log(resultados22);
    alert(resultados22);
}

calcularCubos22();

// 23. Tabla de multiplicar
function tablaMultiplicar23() {
    let numero23 = parseInt(prompt("¿De qué número quieres la tabla?"));
    let tabla23 = "";
    
    for(let i23 = 1; i23 <= 10; i23++) {
        let resultado23 = numero23 * i23;
        tabla23 += resultado23 + ", ";
    }
    
    console.log(tabla23);
    alert(tabla23);
}

tablaMultiplicar23();

// 24. Factorial de un número
function calcularFactorial24() {
    let numero24 = parseInt(prompt("¿De qué número quieres el factorial?"));
    let factorial24 = 1;
    
    for(let i24 = 1; i24 <= numero24; i24++) {
        factorial24 *= i24;
    }
    
    console.log("Factorial de " + numero24 + " = " + factorial24);
    alert("Factorial de " + numero24 + " = " + factorial24);
}

calcularFactorial24();

// 25. Mostrar los pares de 4 números
function mostrarPares25() {
    let pares25 = "";
    
    for(let i25 = 1; i25 <= 4; i25++) {
        let numero25 = parseInt(prompt("Ingresa el número " + i25 + ":"));
        if(numero25 % 2 === 0) {
            pares25 += numero25 + ", ";
        }
    }
    
    console.log(pares25);
    alert(pares25);
}

mostrarPares25();

// 26. Sumar dos grupos de 3 números
function sumarGrupos26() {
    let grupoA26 = "";
    let grupoB26 = "";
    
    console.log("GRUPO A:");
    for(let i26 = 1; i26 <= 3; i26++) {
        let num26 = parseInt(prompt("Grupo A - número " + i26 + ":"));
        grupoA26 += num26 + ", ";
    }
    
    console.log("GRUPO B:");
    for(let i26 = 1; i26 <= 3; i26++) {
        let num26 = parseInt(prompt("Grupo B - número " + i26 + ":"));
        grupoB26 += num26 + ", ";
    }
    
    console.log("Grupo A: " + grupoA26);
    console.log("Grupo B: " + grupoB26);
    alert("Grupo A: " + grupoA26 + "\nGrupo B: " + grupoB26);
}

sumarGrupos26();

// BLOQUE 4 – Problemas con arreglos
// 17. Promedio de N números con arreglo
function calcularPromedioArreglo() {
    let numerosArray17 = [10, 20, 30, 40, 50];
    let suma17 = 0;
    
    for(let i17 = 0; i17 < numerosArray17.length; i17++) {
        suma17 += numerosArray17[i17];
    }
    
    let promedio17 = suma17 / numerosArray17.length;
    console.log("Promedio = " + promedio17);
    alert("Promedio = " + promedio17);
}

calcularPromedioArreglo();

// 18. Contar impares en arreglo
function contarImparesArreglo() {
    let numerosArray18 = [1, 4, 7, 10, 13];
    let contador18 = 0;
    
    for(let i18 = 0; i18 < numerosArray18.length; i18++) {
        if(numerosArray18[i18] % 2 !== 0) {
            contador18++;
        }
    }
    
    console.log("Cantidad de impares = " + contador18);
    alert("Cantidad de impares = " + contador18);
}

contarImparesArreglo();

// 19. Mayores de edad en arreglo
function contarMayoresEdadArreglo() {
    let edadesArray19 = [17, 25, 16, 30, 20];
    let contador19 = 0;
    
    for(let i19 = 0; i19 < edadesArray19.length; i19++) {
        if(edadesArray19[i19] >= 18) {
            contador19++;
        }
    }
    
    console.log("Mayores de edad: " + contador19);
    alert("Mayores de edad: " + contador19);
}

contarMayoresEdadArreglo();

// 20. Buscar valor en arreglo
function buscarValorArreglo() {
    let numerosArray20 = [3, 9, 12, 18];
    let valor20 = 12;
    let encontrado20 = false;
    
    for(let i20 = 0; i20 < numerosArray20.length; i20++) {
        if(numerosArray20[i20] === valor20) {
            encontrado20 = true;
        }
    }
    
    console.log("El valor " + valor20 + " existe: " + encontrado20);
    alert("El valor " + valor20 + " existe: " + encontrado20);
}

buscarValorArreglo();

// 21. Concatenar palabras de arreglo
function concatenarPalabrasArreglo() {
    let palabrasArray21 = ["Hola", "mundo", "JavaScript"];
    let frase21 = "";
    
    for(let i21 = 0; i21 < palabrasArray21.length; i21++) {
        frase21 += palabrasArray21[i21] + " ";
    }
    
    console.log(frase21);
    alert(frase21);
}

concatenarPalabrasArreglo();

// 22. Cubo de números en arreglo
function calcularCubosArreglo() {
    let numerosArray22 = [1, 5, 10];
    let cubos22 = "";
    
    for(let i22 = 0; i22 < numerosArray22.length; i22++) {
        let cubo22 = numerosArray22[i22] * numerosArray22[i22] * numerosArray22[i22];
        cubos22 += cubo22 + ", ";
    }
    
    console.log(cubos22);
    alert(cubos22);
}

calcularCubosArreglo();

// 23. Tabla de multiplicar con arreglo
function tablaMultiplicarArreglo() {
    let numero23 = 7;
    let tabla23 = "";
    
    for(let i23 = 1; i23 <= 10; i23++) {
        tabla23 += (numero23 * i23) + ", ";
    }
    
    console.log("Tabla del " + numero23 + ": " + tabla23);
    alert("Tabla del " + numero23 + ": " + tabla23);
}

tablaMultiplicarArreglo();

// 24. Factorial con arreglo
function calcularFactorialArreglo() {
    let numero24 = 5;
    let factorial24 = 1;
    
    for(let i24 = 1; i24 <= numero24; i24++) {
        factorial24 *= i24;
    }
    
    console.log("Factorial de " + numero24 + " = " + factorial24);
    alert("Factorial de " + numero24 + " = " + factorial24);
}

calcularFactorialArreglo();

// 25. Copiar pares de arreglo
function mostrarParesArreglo() {
    let numerosArray25 = [2, 5, 8, 11, 14];
    let pares25 = "";
    
    for(let i25 = 0; i25 < numerosArray25.length; i25++) {
        if(numerosArray25[i25] % 2 === 0) {
            pares25 += numerosArray25[i25] + ", ";
        }
    }
    
    console.log("Números pares: " + pares25);
    alert("Números pares: " + pares25);
}

mostrarParesArreglo();

// 26. Suma de dos arreglos
function sumarGruposArreglo() {
    let grupoA26 = [10, 20, 30];
    let grupoB26 = [5, 15, 25];
    let grupoC26 = [];
    
    for(let i26 = 0; i26 < grupoA26.length; i26++) {
        grupoC26.push(grupoA26[i26] + grupoB26[i26]);
    }
    
    console.log("Grupo A: " + grupoA26);
    console.log("Grupo B: " + grupoB26);
    console.log("Grupo C (suma): " + grupoC26);
    
    alert("Grupo A: " + grupoA26 + "\nGrupo B: " + grupoB26 + "\nGrupo C (suma): " + grupoC26);
}

sumarGruposArreglo();