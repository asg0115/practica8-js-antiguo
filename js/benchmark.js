// Estados posibles: "inicio", "esperando", "pulsa", "resultado"
let estado = "inicio";
let temporizador;   // el setTimeout que pone la pantalla en rojo
let momentoRojo;    // momento (en ms) en que la pantalla se puso roja

const zona = document.getElementById("zona");

// Cambia el aspecto de la zona: clase (color), icono, título y texto
function mostrar(clase, icono, titulo, texto) {
    zona.className = clase;
    document.getElementById("icono").textContent = icono;
    document.getElementById("titulo").textContent = titulo;
    document.getElementById("texto").innerHTML = texto;
}

// Estado 2: esperar un tiempo al azar (entre 2 y 5 segundos)
function empezarEspera() {
    estado = "esperando";
    mostrar("esperando", "⏳", "Espera...", "Haz clic cuando se ponga roja");

    const espera = 2000 + Math.random() * 3000;
    temporizador = setTimeout(function () {
        // Estado 3: pantalla roja
        estado = "pulsa";
        momentoRojo = Date.now();
        mostrar("pulsa", "🔴", "¡PULSA!", "");
    }, espera);
}

zona.addEventListener("mousedown", function () {
    if (estado === "inicio" || estado === "resultado") {
        empezarEspera();

    } else if (estado === "esperando") {
        // Ha pulsado antes de tiempo
        clearTimeout(temporizador);
        estado = "resultado";
        mostrar("pronto", "⚠️", "¡Demasiado pronto!", "Haz clic para intentarlo de nuevo");

    } else if (estado === "pulsa") {
        // Estado 4: mostrar el tiempo
        const tiempo = Date.now() - momentoRojo;
        estado = "resultado";
        mostrar("resultado", "⏱️", tiempo + " ms", "Haz clic para volver a intentarlo");

        const li = document.createElement("li");
        li.textContent = tiempo + " ms";
        document.getElementById("tiempos").prepend(li);
    }
});
