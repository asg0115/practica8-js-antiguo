// Lista de jugadores (imagen y nombre)
const jugadores = [
    { nombre: "Cristiano Ronaldo", imagen: "img/cristiano.png" },
    { nombre: "Lionel Messi", imagen: "img/messi.png" }
];

const colorInicial = "#1e8449";

// Devuelve un jugador al azar de la lista
function jugadorAlAzar() {
    const numero = Math.floor(Math.random() * jugadores.length);
    return jugadores[numero];
}

// Crea una tarjeta con un jugador y la añade a la página
function anadirElemento(jugador) {
    const tarjeta = $(`
        <div class="tarjeta">
            <div class="fondo"><img src="${jugador.imagen}" alt="${jugador.nombre}"></div>
            <h3>${jugador.nombre}</h3>
            <button class="cambiar">Cambiar</button>
            <button class="borrar">Borrar</button>
        </div>
    `);
    $("#elementos").append(tarjeta);
}

// Estado inicial: 4 tarjetas alternando Cristiano y Messi
function estadoInicial() {
    $("#elementos").empty();
    $("#color").val(colorInicial);
    $("body").css("--color", colorInicial);
    for (let i = 0; i < 4; i++) {
        anadirElemento(jugadores[i % 2]);
    }
}

$(document).ready(function () {
    estadoInicial();

    // Cambiar el color de fondo (cambia la variable --color y con ella toda la página)
    $("#cambiarColor").click(function () {
        $("body").css("--color", $("#color").val());
    });

    // Añadir un elemento nuevo con una imagen al azar
    $("#anadir").click(function () {
        anadirElemento(jugadorAlAzar());
    });

    // Volver al estado inicial
    $("#resetear").click(function () {
        estadoInicial();
    });

    // Botón Cambiar de cada tarjeta (se usa .on porque las tarjetas se crean después)
    $("#elementos").on("click", ".cambiar", function () {
        const jugador = jugadorAlAzar();
        const tarjeta = $(this).parent();
        tarjeta.find("img").attr("src", jugador.imagen).attr("alt", jugador.nombre);
        tarjeta.find("h3").text(jugador.nombre);
    });

    // Botón Borrar de cada tarjeta
    $("#elementos").on("click", ".borrar", function () {
        $(this).parent().fadeOut(300, function () {
            $(this).remove();
        });
    });
});
