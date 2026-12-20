// Lista de jugadores (imagen y nombre)
const jugadores = [
    { nombre: "Cristiano Ronaldo", imagen: "img/cristiano.png" },
    { nombre: "Lionel Messi", imagen: "img/messi.png" }
];

const colorInicial = "#1e8449";
const contenedor = document.getElementById("elementos");
const inputColor = document.getElementById("color");

// Devuelve un jugador al azar de la lista
function jugadorAlAzar() {
    const numero = Math.floor(Math.random() * jugadores.length);
    return jugadores[numero];
}

// Crea una tarjeta con un jugador y la añade a la página
function anadirElemento(jugador) {
    const tarjeta = document.createElement("div");
    tarjeta.className = "tarjeta";
    tarjeta.innerHTML = `
        <div class="fondo"><img src="${jugador.imagen}" alt="${jugador.nombre}"></div>
        <h3>${jugador.nombre}</h3>
        <button class="cambiar">Cambiar</button>
        <button class="borrar">Borrar</button>
    `;
    contenedor.appendChild(tarjeta);
}

// Estado inicial: 4 tarjetas alternando Cristiano y Messi
function estadoInicial() {
    contenedor.innerHTML = "";
    inputColor.value = colorInicial;
    document.body.style.setProperty("--color", colorInicial);
    for (let i = 0; i < 4; i++) {
        anadirElemento(jugadores[i % 2]);
    }
}

estadoInicial();

// Cambiar el color de fondo (cambia la variable --color y con ella toda la página)
document.getElementById("cambiarColor").addEventListener("click", function () {
    document.body.style.setProperty("--color", inputColor.value);
});

// Añadir un elemento nuevo con una imagen al azar
document.getElementById("anadir").addEventListener("click", function () {
    anadirElemento(jugadorAlAzar());
});

// Volver al estado inicial
document.getElementById("resetear").addEventListener("click", estadoInicial);

// Botones Cambiar y Borrar de cada tarjeta (un solo listener en el contenedor)
contenedor.addEventListener("click", function (evento) {
    const boton = evento.target;
    const tarjeta = boton.parentElement;

    if (boton.classList.contains("cambiar")) {
        const jugador = jugadorAlAzar();
        const img = tarjeta.querySelector("img");
        img.src = jugador.imagen;
        img.alt = jugador.nombre;
        tarjeta.querySelector("h3").textContent = jugador.nombre;
    }

    if (boton.classList.contains("borrar")) {
        tarjeta.remove();
    }
});
