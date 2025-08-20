// Ejercicio 1: Saludo y Café callbacks

// c. Función callback
function gustasDeUnCafe() {
    document.getElementById("preguntaCafe").textContent = "¿Quieres un café?";
}

// b. Función principal
function saludar(callback) {
    document.getElementById("saludo").textContent = "Buenos días";
    // Al final, llamamos a la función callback
    callback();
}

// Interacción con el usuario para el Ejercicio 1
document.getElementById("activarSaludo").addEventListener("click", function() {
    saludar(gustasDeUnCafe);
});

// Ejercicio 2: Operaciones Matemáticas callbacks
function operaciones(a, b, minora, potencias) {
    var diferencia = a - b;
    var elevado = Math.pow(a, b);
    minora(diferencia, a, b); // invocamos la 1ª función anónima
    potencias(elevado, a, b); // invocamos la 2ª función anónima
}

// Interacción con el usuario para el Ejercicio 2
document.getElementById("calcularOperaciones").addEventListener("click", function() {
    const numeroA = parseInt(document.getElementById("numeroA").value);
    const numeroB = parseInt(document.getElementById("numeroB").value);

    operaciones(numeroA, numeroB,
        function (diferencia, a, b) {
            document.getElementById("resultadoDiferencia").textContent = "La diferencia entre " + a + " y " + b + " es: " + diferencia;
        },
        function (elevado, a, b) {
            document.getElementById("resultadoElevado").textContent = "Elevando " + a + " a la " + b + " se obtiene: " + elevado;
        }
    );
});