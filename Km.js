// Aplicativo de Conversión de Unidades de Longitud
// Declaración de variables
let opcion, valor;
let km, millas, metros;

// Ingreso de la opción deseada
opcion = parseInt(prompt("Seleccione la unidad de medida que va a ingresar:\n1. Kilómetros\n2. Millas\n3. Metros"));

// PROCESO
if (opcion >= 1 && opcion <= 3) {
    valor = parseFloat(prompt("Ingrese la cantidad a convertir:"));

    switch (opcion) {
        case 1:
            km = valor;
            millas = km / 1.60934;
            metros = km * 1000;
            document.writeln('<h3>Unidad base: Kilómetros</h3>');
            break;

        case 2:
            millas = valor;
            km = millas * 1.60934;
            metros = millas * 1609.34;
            document.writeln('<h3>Unidad base: Millas</h3>');
            break;

        case 3:
            metros = valor;
            km = metros / 1000;
            millas = metros / 1609.34;
            document.writeln('<h3>Unidad base: Metros</h3>');
            break;
    }

    // Visualización de los resultados
    document.writeln('Valor ingresado: ' + valor + '<br><br>');
    document.writeln('Equivalencia en Kilómetros: ' + km.toFixed(4) + ' km<br>');
    document.writeln('Equivalencia en Millas: ' + millas.toFixed(4) + ' mi<br>');
    document.writeln('Equivalencia en Metros: ' + metros.toFixed(2) + ' m');

} else {
    document.writeln('Opción Incorrecta. Debe elegir entre 1, 2 o 3.');
}