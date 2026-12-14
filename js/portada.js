// =====================================================================
// PORTADA (index.html)
// Solo tiene un botón que empieza la partida y nos lleva a la sala 1.
// =====================================================================

// Buscamos el botón en el HTML por su id (getElementById)
const btnEmpezar = document.getElementById("btnEmpezar");

// addEventListener: cuando se haga "click" en el botón, se ejecuta la función flecha
btnEmpezar.addEventListener("click", () => {
    // sessionStorage guarda datos mientras la pestaña esté abierta.
    // Lo vaciamos para que cada partida empiece de cero
    // (borra "sala1" y "sala2", que es donde guardamos las salas superadas).
    sessionStorage.clear();

    // window.location.href cambia de página: pasamos a la primera sala
    window.location.href = "sala1.html";
});
