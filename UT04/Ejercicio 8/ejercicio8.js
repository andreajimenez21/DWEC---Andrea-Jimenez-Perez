let output = document.getElementById("output");

// Alternativa para escribir en el div de salida con una función
function log(msg) {
  output.innerHTML += msg + "<br>";
}

// Función para mostrar el contenido de un Map de películas
// Recorremos directamente los valores
function mostrarMapPeliculas(peliculas) {
  for (const [clave,valor] of peliculas.entries()) {
    log(`Título: ${clave}`);
    log(`Año: ${valor.año}`);
    log(`Director: ${valor.director}`);
    log(`Género: ${valor.genero}<br>`);
  }
  log("<br>")
}

// Crear un Map con Symbol como clave y objetos como valor
let peliculas = new Map();

// Objetos de prueba (normalmente vendrían en JSON)
let peli1 = { titulo: "Inception", año: 2010, director: "Christopher Nolan", genero: "Ciencia-ficción" };
let peli2 = { titulo: "Titanic", año: 1997, director: "James Cameron", genero: "Romance" };
let peli3 = { titulo: "Matrix", año: 1999, director: "Lana Wachowski", genero: "Acción" };

// Simulamos constantes que representarían el código de la película
const key1Inception = 1;
const key2Titanic = 2;
const key3Matrix = 3;

// Añadir las películas al Map
peliculas.set(1, peli1);
peliculas.set(2, peli2);
peliculas.set(3, peli3);


// Convertimos el Map para que las claves sean los títulos (descripciones de los Symbol)
const peliculasPorTitulo = new Map();
for (const [clave, valor] of peliculas.entries()) {
  const { titulo, ...resto } = valor;
  peliculasPorTitulo.set(titulo, resto);
}

// Formato con Array.from
/*const peliculasPorTitulo = new Map(
  Array.from(peliculas.values(), ({ titulo, ...resto }) => [titulo, resto])
)*/

mostrarMapPeliculas(peliculasPorTitulo);

// Obtenemos las películas anteriores al 2000
const anteriores2000 = Array.from(peliculas.entries(), ([titulo, datos]) => ({
  titulo: titulo,
  ...datos
})).filter(({ año }) => año < 2000);

// Obtenemos el primero de los recientes, lo clonamos y creamos variables para sus propiedades
if (anteriores2000.length > 0){
  const objPrimeroAntiguo = {...anteriores2000[0]};
  const { titulo, año, director, genero } = objPrimeroAntiguo;

  log(`Primera película encontrada anterior al 2000: ${titulo} (${año}), dirigida por ${director}, género: ${genero}`);
}
