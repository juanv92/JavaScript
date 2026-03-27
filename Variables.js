// // Leer un número entero positivo de ocho cifras
// // Declaración de variables
// let num, sumaCentro, multExtremos, resta, potencia;

// // Ingreso de datos
// num = prompt("Ingrese un número entero positivo de ocho cifras (ej: 12345678)");

// // PROCESO
// // Validamos que tenga exactamente 8 caracteres
// if (num.length === 8 && !isNaN(num)) {
  
//     sumaCentro = Number(num[3]) + Number(num[4]);

//     multExtremos = Number(num[0]) * Number(num[7]);

//     resta = Number(num[6]) - Number(num[1]);

//     potencia = Math.pow(Number(num[2]), Number(num[5]));

//     // RESULTADOS
//     document.writeln('Número ingresado: ' + num + '<br>');
//     document.writeln('a. Suma de los centrales: ' + sumaCentro + '<br>');
//     document.writeln('b. Multiplicación de extremos: ' + multExtremos + '<br>');
//     document.writeln('c. Resta (7ma - 2da): ' + resta + '<br>');
//     document.writeln('d. Potencia (3ra ^ 6ta): ' + potencia + '<br>');

// } else {
//     document.writeln('Error: Debe ingresar un número de exactamente ocho cifras.');
// }