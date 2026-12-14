// =====================================================================
// SALA 2: LA BIBLIOTECA MALDITA
// Requisitos de la práctica que se cumplen aquí:
//   - Al menos tres métodos de Arrays          -> map, filter, sort, join
//   - Un Map y un Set para almacenar pistas    -> libros (Map), leidos (Set)
//   - Operador spread al menos una vez         -> [...verdaderos]
//   - Desestructuración al menos una vez       -> const { letra, falso } = ...  y  ({ letra }) =>
//   - Array.from para convertir a Array        -> Array.from(leidos)
//
// Solución del enigma: LUNA
//   Se leen los 5 libros, se quita el falso (azul) y se ordenan las letras
//   por su posición: L - U - N - A
// =====================================================================


// ===== Control de acceso =====
// Si no se ha superado la sala 1 (no está guardado en sessionStorage),
// no se puede entrar aquí escribiendo la dirección: volvemos a la portada.
if (sessionStorage.getItem("sala1") !== "superada") {
    window.location.href = "index.html";
}


// ===== Map: cada libro (clave) guarda su pista (valor) =====
// Un Map es como un objeto, pero se usa con set/get/has y guarda el orden de inserción.
// Aquí se crea a partir de un array de pares [clave, valor].
// El valor de cada libro es un objeto con:
//   letra    -> la letra que esconde el libro
//   posicion -> el lugar que ocupa la letra en la palabra secreta
//   falso    -> true si es el libro trampa
const libros = new Map([
    ["rojo",    { letra: "N", posicion: 3, falso: false }],
    ["verde",   { letra: "L", posicion: 1, falso: false }],
    ["azul",    { letra: "X", posicion: 0, falso: true }],
    ["naranja", { letra: "A", posicion: 4, falso: false }],
    ["negro",   { letra: "U", posicion: 2, falso: false }]
]);


// ===== Set: libros que ya has leído (sin repetidos) =====
// Un Set es una lista que NO admite valores repetidos.
// Si lees el mismo libro dos veces, solo se guarda una vez.
const leidos = new Set();


// ===== Elementos de la página =====
const pista = document.getElementById("pista");
const spanLeidos = document.getElementById("leidos");


// ===== Leer un libro =====
// Recibe el color del libro (que es la clave del Map)
function leerLibro(color) {
    // libros.get(color) devuelve el objeto de ese libro, por ejemplo
    // { letra: "N", posicion: 3, falso: false }
    // DESESTRUCTURACIÓN: sacamos "letra" y "falso" en dos variables de una vez.
    // Es lo mismo que:  const letra = libros.get(color).letra;
    //                   const falso = libros.get(color).falso;
    const { letra, falso } = libros.get(color);

    // Añadimos el libro al Set (si ya estaba, no pasa nada)
    leidos.add(color);

    // size -> cuántos elementos tiene el Set (es una propiedad, sin paréntesis)
    spanLeidos.textContent = leidos.size;

    if (falso) {
        pista.textContent = `En el libro ${color} aparece la letra ${letra}... pero la tinta está corrida. Parece falsa.`;
    } else {
        pista.textContent = `En el libro ${color} encuentras la letra ${letra}.`;
    }
}

// Cada botón llama a leerLibro con su color
document.getElementById("btnRojo").addEventListener("click", () => leerLibro("rojo"));
document.getElementById("btnVerde").addEventListener("click", () => leerLibro("verde"));
document.getElementById("btnAzul").addEventListener("click", () => leerLibro("azul"));
document.getElementById("btnNaranja").addEventListener("click", () => leerLibro("naranja"));
document.getElementById("btnNegro").addEventListener("click", () => leerLibro("negro"));


// ===== Ordenar las pistas =====
document.getElementById("btnRevisar").addEventListener("click", () => {
    // Hasta que no se lean todos los libros no se pueden ordenar.
    // libros.size es 5 y leidos.size cuenta los leídos sin repetir.
    if (leidos.size < libros.size) {
        pista.textContent = "Todavía te quedan libros por leer...";
        return; // salimos de la función
    }

    // Paso a paso:
    //  1. Array.from(leidos)  -> convierte el Set en un array de verdad
    //                            ["rojo", "verde", ...] (un Set no tiene map ni filter)
    //  2. .map(...)           -> cambia cada color por los datos de ese libro (sacados del Map)
    //  3. .filter(...)        -> se queda solo con los libros que NO son falsos
    const verdaderos = Array.from(leidos)
        .map(color => libros.get(color))
        .filter(datos => !datos.falso);

    // sort ordena por posición (a.posicion - b.posicion = de menor a mayor).
    // sort MODIFICA el array original, así que primero hacemos una copia
    // con el operador SPREAD: [...verdaderos] "saca" los elementos a un array nuevo.
    const ordenados = [...verdaderos].sort((a, b) => a.posicion - b.posicion);

    // map con DESESTRUCTURACIÓN en el parámetro: de cada objeto solo cogemos "letra".
    // join(" - ") une el array en un string: "L - U - N - A"
    const letras = ordenados.map(({ letra }) => letra).join(" - ");

    pista.textContent = `Ordenas las letras de los libros verdaderos: ${letras}`;
});


// ===== Comprobar la respuesta =====
const inputRespuesta = document.getElementById("respuesta");
const mensaje = document.getElementById("mensaje");
const spanIntentos = document.getElementById("intentos");
const btnSiguiente = document.getElementById("btnSiguiente");

let intentos = 3;

document.getElementById("btnComprobar").addEventListener("click", () => {
    // toUpperCase() pasa a mayúsculas, así vale "luna", "Luna" o "LUNA"
    const respuesta = inputRespuesta.value.trim().toUpperCase();

    if (respuesta === "LUNA") {
        mensaje.textContent = "¡Una estantería se desliza y aparece una escalera hacia el desván! 🌙";
        mensaje.classList.remove("error");
        mensaje.classList.add("acierto");
        btnSiguiente.classList.remove("oculto");

        // Guardamos que la sala 2 está superada (lo comprueba la sala 3)
        sessionStorage.setItem("sala2", "superada");
    } else {
        intentos--;
        spanIntentos.textContent = intentos;
        mensaje.textContent = "Nada ocurre... esa no es la palabra.";
        mensaje.classList.remove("acierto");
        mensaje.classList.add("error");

        // Sin intentos: se recarga la sala y se empieza de nuevo
        if (intentos === 0) {
            alert("Te has quedado sin intentos. ¡La sala se reinicia!");
            window.location.reload();
        }
    }
});

// Pasamos a la sala 3
btnSiguiente.addEventListener("click", () => {
    window.location.href = "sala3.html";
});
