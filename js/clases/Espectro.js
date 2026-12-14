// =====================================================================
// CLASE ESPECTRO (módulo)
// Requisitos que se cumplen aquí:
//   - Herencia: Espectro "extends" Fantasma
//   - import de otro módulo y export de esta clase
// =====================================================================

// import: traemos la clase Fantasma desde su archivo (módulo)
import { Fantasma } from "./Fantasma.js";

// HERENCIA: Espectro tiene todo lo que tiene Fantasma (nombre, frase, hablar,
// revelarSecreto...) y además añade cosas nuevas (poder).
export class Espectro extends Fantasma {

    constructor(nombre, frase, secreto, poder) {
        // super(...) llama al constructor de la clase padre (Fantasma).
        // Es OBLIGATORIO llamarlo antes de usar "this" en una clase hija.
        super(nombre, frase, secreto);

        // Propiedad nueva que solo tienen los espectros
        this.poder = poder;
    }

    // SOBRESCRIBIMOS el método hablar() del padre.
    // super.hablar() ejecuta el hablar() de Fantasma y le añadimos algo más.
    hablar() {
        return `${super.hablar()} Y de repente hace ${this.poder}.`;
    }

    // revelarSecreto() no se escribe aquí: se HEREDA de Fantasma.
    // Por eso un Espectro puede revelar su #secreto aunque no pueda leerlo directamente.
}
