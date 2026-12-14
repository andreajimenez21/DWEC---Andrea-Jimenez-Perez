// =====================================================================
// SALA 3: EL DESVÁN DE LOS FANTASMAS
// Requisitos de la práctica que se cumplen aquí:
//   - Clases con herencia, privados y estáticos  -> Fantasma y Espectro (carpeta js/clases)
//   - Las clases están en módulos y se importan  -> import ... from "./clases/..."
//   - Control de excepciones                     -> try...catch al hacer la ofrenda
//
// Solución del enigma: vela
//   La Dama Gris pide "luz" y el Espectro habla de algo que "se enciende y se derrite".
// =====================================================================


// ===== Importación de módulos =====
// Traemos las clases desde sus archivos. Para que funcione, el HTML carga
// este script con type="module".
import { Fantasma } from "./clases/Fantasma.js";
import { Espectro } from "./clases/Espectro.js";


// ===== Control de acceso =====
// Si no se ha superado la sala 2, volvemos a la portada
if (sessionStorage.getItem("sala2") !== "superada") {
    window.location.href = "index.html";
}


// ===== Objetos creados a partir de las clases =====
// new Fantasma(nombre, frase, secreto)
const dama = new Fantasma(
    "La Dama Gris",
    "Solo confío en quien me trae luz...",
    "La salida está"
);

// new Espectro(nombre, frase, secreto, poder) -> hereda de Fantasma
const espectro = new Espectro(
    "El Espectro",
    "Lo que buscas se enciende y se derrite...",
    "detrás del espejo",
    "temblar los cristales"
);


// ===== Elementos de la página =====
const pista = document.getElementById("pista");
const inputOfrenda = document.getElementById("ofrenda");
const mensaje = document.getElementById("mensaje");
const spanIntentos = document.getElementById("intentos");
const btnSiguiente = document.getElementById("btnSiguiente");

let intentos = 3;


// ===== Pistas =====
// hablar() de la dama es el de Fantasma
document.getElementById("btnFantasma").addEventListener("click", () => {
    pista.textContent = dama.hablar();
});

// hablar() del espectro es el sobrescrito en Espectro (usa super.hablar())
document.getElementById("btnEspectro").addEventListener("click", () => {
    pista.textContent = espectro.hablar();
});

// Método ESTÁTICO: se llama con el nombre de la clase, no con un objeto.
// Como hemos creado 2 fantasmas (la dama y el espectro), dice que hay 2.
document.getElementById("btnContar").addEventListener("click", () => {
    pista.textContent = Fantasma.contar();
});


// ===== Ofrenda con control de excepciones =====
document.getElementById("btnOfrecer").addEventListener("click", () => {
    // toLowerCase() pasa a minúsculas, así vale "Vela" o "VELA"
    const ofrenda = inputOfrenda.value.trim().toLowerCase();

    // TRY: intentamos ejecutar este código.
    // Si revelarSecreto() hace "throw new Error(...)", se salta directamente al CATCH.
    try {
        const parte1 = dama.revelarSecreto(ofrenda);
        const parte2 = espectro.revelarSecreto(ofrenda);

        // Si llegamos aquí es que no ha habido error: ¡ofrenda correcta!
        mensaje.textContent = `"${parte1} ${parte2}". Atraviesas el espejo... ¡Has escapado de la casa encantada! 🎉`;
        mensaje.classList.remove("error");
        mensaje.classList.add("acierto");
        btnSiguiente.classList.remove("oculto");

    } catch (error) {
        // CATCH: recibe el error lanzado. error.message es el texto que pusimos
        // en "new Error(...)" dentro de la clase Fantasma.
        intentos--;
        spanIntentos.textContent = intentos;
        mensaje.textContent = error.message;
        mensaje.classList.remove("acierto");
        mensaje.classList.add("error");

        // Sin intentos: se recarga la sala
        if (intentos === 0) {
            alert("Los fantasmas se enfadan. ¡La sala se reinicia!");
            window.location.reload();
        }
    }
});

// Al terminar, volvemos a la portada para jugar otra vez
btnSiguiente.addEventListener("click", () => {
    window.location.href = "index.html";
});
