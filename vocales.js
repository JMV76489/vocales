contarVocales = (cadena) => {
    let contadorVocal = 0;
    for (let i of cadena.toLowerCase()) {
        if (['a', 'e', 'i', 'o', 'u', 'á', 'é', 'í', 'ó', 'ú'].includes(i)) {
            contadorVocal++;
        }
    }
    return contadorVocal;
}

contarVocalesTradicional = (cadena) => {
    let contadorVocal = 0;
    let cadenaProcesada = cadena.toLowerCase();
    for (let i = 0; i < cadenaProcesada.length; i++) {
        if (cadenaProcesada[i] == 'a' ||
            cadenaProcesada[i] == 'e' ||
            cadenaProcesada[i] == 'i' ||
            cadenaProcesada[i] == 'o' ||
            cadenaProcesada[i] == 'u' ||
            cadenaProcesada[i] == 'á' ||
            cadenaProcesada[i] == 'é' ||
            cadenaProcesada[i] == 'í' ||
            cadenaProcesada[i] == 'ó' ||
            cadenaProcesada[i] == 'ú') {
            contadorVocal++;
        }
    }
    return contadorVocal;
}

const palabra = prompt("Ingresa palabra");
console.log(`El número de vocales es: ${contarVocales(palabra)}`);