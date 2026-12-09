// ===== Objeto principal de la sala =====
const cofre = {
    // Propiedades de tipos simples
    nombre: "cofre del sótano",
    color: "rojo oscuro",
    peso: 7,
    cerrado: true,

    // Propiedad con un objeto anidado
    cerradura: {
        tipo: "numérica",
        cifras: 3,
        codigo: "731"
    },

    // Propiedades con funciones (métodos)
    examinar() {
        return `Es un ${this.nombre} de color ${this.color}. Pesa ${this.peso} kilos.
    En la tapa hay algo grabado: "Mi peso, mis cifras y las salidas que tiene esta sala".`;
    },

    mirarCerradura() {
        return `La cerradura es ${this.cerradura.tipo} y tiene ${this.cerradura.cifras} cifras.`;
    },

    escuchar() {
        return "Una voz susurra desde dentro: «Solo hay UNA puerta para salir de aquí...»";
    }
};

// ===== Elementos de la página =====
const pista = document.getElementById("pista");
const btnExaminar = document.getElementById("btnExaminar");
const btnCerradura = document.getElementById("btnCerradura");
const btnEscuchar = document.getElementById("btnEscuchar");

// ===== Botones de pistas =====
btnExaminar.addEventListener("click", () => {
    pista.textContent = cofre.examinar();
});

btnCerradura.addEventListener("click", () => {
    pista.textContent = cofre.mirarCerradura();
});

btnEscuchar.addEventListener("click", () => {
    pista.textContent = cofre.escuchar();
});