// =====================================================================
// SALA 1: EL COFRE DEL SÓTANO
// Requisitos de la práctica que se cumplen aquí:
//   - Objeto con propiedades de tipos simples            -> nombre, color, peso, cerrado
//   - Al menos una propiedad con un objeto anidado        -> cerradura
//   - Al menos una propiedad con funciones (métodos)      -> examinar, mirarCerradura, escuchar
//   - Métodos de clonación de objetos al menos una vez    -> Object.assign (al acertar)
//
// Solución del enigma: 731
//   La tapa dice "mi peso, mis cifras y las salidas que tiene esta sala":
//   peso = 7, cifras de la cerradura = 3, salidas = 1 (lo dice la voz)
// =====================================================================


// ===== Objeto principal de la sala =====
// Un objeto es una "caja con cajones": cada cajón tiene un nombre (clave) y un valor.
const cofre = {
    // --- Propiedades de tipos simples ---
    nombre: "cofre del sótano",   // string
    color: "rojo oscuro",         // string
    peso: 7,                      // number  -> primera cifra del código
    cerrado: true,                // boolean

    // --- Propiedad con un objeto anidado (un objeto dentro de otro) ---
    // Se accede encadenando puntos: cofre.cerradura.cifras
    cerradura: {
        tipo: "numérica",
        cifras: 3,                // segunda cifra del código
        codigo: "731"             // la solución (string, porque input.value siempre es texto)
    },

    // --- Propiedades con funciones (métodos) ---
    // examinar() { } es la forma corta de escribir  examinar: function() { }
    // Dentro de un método, "this" es el objeto que está antes del punto al llamarlo:
    // en cofre.examinar(), this = cofre.
    // NO usamos funciones flecha aquí porque las flechas no tienen "this" propio.
    examinar() {
        return `Es un ${this.nombre} de color ${this.color}. Pesa ${this.peso} kilos.
    En la tapa hay algo grabado: "Mi peso, mis cifras y las salidas que tiene esta sala".`;
    },

    mirarCerradura() {
        // this.cerradura.tipo -> entramos en el objeto anidado
        return `La cerradura es ${this.cerradura.tipo} y tiene ${this.cerradura.cifras} cifras.`;
    },

    escuchar() {
        // Tercera cifra del código: 1 (una sola puerta)
        return "Una voz susurra desde dentro: «Solo hay UNA puerta para salir de aquí...»";
    }
};


// ===== Elementos de la página =====
// Guardamos en constantes los elementos del HTML que vamos a usar
const pista = document.getElementById("pista");
const btnExaminar = document.getElementById("btnExaminar");
const btnCerradura = document.getElementById("btnCerradura");
const btnEscuchar = document.getElementById("btnEscuchar");


// ===== Botones de pistas =====
// Cada botón llama a un método del cofre y escribe lo que devuelve en la caja de pistas.
// textContent cambia el texto de un elemento.
btnExaminar.addEventListener("click", () => {
    pista.textContent = cofre.examinar();
});

btnCerradura.addEventListener("click", () => {
    pista.textContent = cofre.mirarCerradura();
});

btnEscuchar.addEventListener("click", () => {
    pista.textContent = cofre.escuchar();
});


// ===== Comprobar el código =====
const inputCodigo = document.getElementById("codigo");
const btnComprobar = document.getElementById("btnComprobar");
const mensaje = document.getElementById("mensaje");
const spanIntentos = document.getElementById("intentos");
const btnSiguiente = document.getElementById("btnSiguiente");

// Intentos que le quedan al jugador. Es "let" porque va a cambiar.
let intentos = 3;

btnComprobar.addEventListener("click", () => {
    // .value -> lo que el jugador ha escrito en el input (siempre es un string)
    // .trim() -> quita los espacios del principio y del final
    const respuesta = inputCodigo.value.trim();

    // Comparación estricta (===) con el código guardado en el objeto anidado
    if (respuesta === cofre.cerradura.codigo) {

        // ----- CLONACIÓN -----
        // Object.assign(destino, origen1, origen2...) copia las propiedades de los
        // orígenes en el destino y lo devuelve.
        //   1. Copia todas las propiedades de "cofre" en un objeto vacío {}
        //   2. Después copia { cerrado: false }, que sobrescribe "cerrado"
        // Así tenemos un cofre abierto SIN tocar el objeto original.
        //
        // OJO (pregunta típica de examen): es una COPIA SUPERFICIAL.
        // cofreAbierto.cerradura y cofre.cerradura son el MISMO objeto (se copia la
        // referencia, no el objeto). Para una copia profunda se usaría structuredClone,
        // pero aquí no sirve porque cofre tiene métodos y structuredClone no clona funciones.
        const cofreAbierto = Object.assign({}, cofre, { cerrado: false });

        // Lo mostramos en la consola (F12) para comprobar que el original no cambia
        console.log("Original cerrado:", cofre.cerrado);       // true
        console.log("Copia cerrado:", cofreAbierto.cerrado);   // false

        mensaje.textContent = "¡Clic! El cofre se abre... Dentro hay una llave oxidada 🗝️";

        // classList cambia las clases CSS: quitamos la roja y ponemos la verde
        mensaje.classList.remove("error");
        mensaje.classList.add("acierto");

        // Mostramos el botón de la siguiente sala quitándole la clase "oculto"
        btnSiguiente.classList.remove("oculto");

        // Guardamos que la sala 1 está superada. La sala 2 lo comprueba al cargar.
        sessionStorage.setItem("sala1", "superada");

    } else {
        // Respuesta incorrecta: restamos un intento y lo mostramos
        intentos--;
        spanIntentos.textContent = intentos;

        mensaje.textContent = "El código no es correcto. La cerradura no se mueve...";
        mensaje.classList.remove("acierto");
        mensaje.classList.add("error");

        // Sin intentos: avisamos y recargamos la misma pantalla.
        // Al recargar, todo vuelve a empezar (intentos = 3).
        if (intentos === 0) {
            alert("Te has quedado sin intentos. ¡La sala se reinicia!");
            window.location.reload();
        }
    }
});

// Botón que aparece al acertar: pasamos a la sala 2
btnSiguiente.addEventListener("click", () => {
    window.location.href = "sala2.html";
});
