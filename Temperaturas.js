// //Aplicativo de Conversión de Temperaturas
// //Declaración de variables
// let opcion, grados;
// let celsius, kelvin, fahrenheit;

// // Menú de opciones
// opcion = parseInt(prompt("Seleccione la escala de temperatura que va a ingresar:\n1. Celsius\n2. Fahrenheit\n3. Kelvin"));

// // Validación de la opción
// if (opcion >= 1 && opcion <= 3) {
//     grados = parseFloat(prompt("Ingrese el valor de la temperatura:"));

//     switch (opcion) {
//         case 1: 
//             celsius = grados;
//             fahrenheit = (celsius * 9/5) + 32;
//             kelvin = celsius + 273.15;
//             document.writeln('<h3>Escala base: Celsius</h3>');
//             break;

//         case 2: 
//             fahrenheit = grados;
//             celsius = (fahrenheit - 32) * 5/9;
//             kelvin = (fahrenheit - 32) * 5/9 + 273.15;
//             document.writeln('<h3>Escala base: Fahrenheit</h3>');
//             break;

//         case 3:
//             kelvin = grados;
//             celsius = kelvin - 273.15;
//             fahrenheit = (kelvin - 273.15) * 9/5 + 32;
//             document.writeln('<h3>Escala base: Kelvin</h3>');
//             break;
//     }

//     // Visualización de valores equivalentes
//     document.writeln('Valor ingresado: ' + grados + '<br><br>');
//     document.writeln('Equivalencia en Celsius: ' + celsius.toFixed(2) + ' °C<br>');
//     document.writeln('Equivalencia en Fahrenheit: ' + fahrenheit.toFixed(2) + ' °F<br>');
//     document.writeln('Equivalencia en Kelvin: ' + kelvin.toFixed(2) + ' K');

// } else {
//     document.writeln('Opción de escala incorrecta. Debe ser 1, 2 o 3.');
// }