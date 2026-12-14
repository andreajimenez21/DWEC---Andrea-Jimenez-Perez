// =====================================================================
// CLASE FANTASMA (módulo)
// Requisitos que se cumplen aquí:
//   - Propiedad privada   -> #secreto
//   - Método privado      -> #esOfrendaValida()
//   - Propiedad estática  -> total
//   - Método estático     -> contar()
//   - Lanza una excepción con throw (se recoge con try...catch en sala3.js)
//   - "export" para poder importarla desde otros archivos (módulos)
// =====================================================================

// export: hace que la clase se pueda importar en otro archivo con import
export class Fantasma {

    // Propiedad PRIVADA (empieza por #).
    // Solo se puede usar DENTRO de esta clase. Desde fuera, dama.#secreto da error.
    // Ni siquiera las clases hijas (Espectro) pueden leerla directamente.
    #secreto;

    // Propiedad ESTÁTICA: pertenece a la CLASE, no a cada fantasma.
    // Se usa con el nombre de la clase: Fantasma.total
    // Sirve para contar cuántos fantasmas se han creado.
    static total = 0;

    // El constructor se ejecuta al hacer "new Fantasma(...)"
    constructor(nombre, frase, secreto) {
        this.nombre = nombre;      // propiedad pública
        this.frase = frase;        // propiedad pública
        this.#secreto = secreto;   // propiedad privada
        Fantasma.total++;          // cada fantasma nuevo suma 1 al contador estático
    }

    // Método público: devuelve lo que dice el fantasma (es una pista)
    hablar() {
        return `${this.nombre} susurra: "${this.frase}"`;
    }

    // Método PRIVADO: comprueba si la ofrenda es la correcta.
    // Solo se puede llamar desde dentro de la clase (this.#esOfrendaValida(...))
    #esOfrendaValida(ofrenda) {
        return ofrenda === "vela";
    }

    // Método público que da acceso al secreto (que es privado)
    revelarSecreto(ofrenda) {
        // Si la ofrenda no es válida, LANZAMOS UNA EXCEPCIÓN con throw.
        // El código se para aquí y salta al "catch" de quien llamó al método.
        if (!this.#esOfrendaValida(ofrenda)) {
            throw new Error(`${this.nombre} rechaza tu ofrenda y grita: "¡Eso no es lo que busco!"`);
        }
        return this.#secreto;
    }

    // Método ESTÁTICO: se llama con la clase, no con un objeto -> Fantasma.contar()
    static contar() {
        return `En el desván hay ${Fantasma.total} fantasmas.`;
    }
}
