// =========================
// FUNCIÓN PARA BOTÓN HERO
// =========================
function mostrarMensaje() {
    alert("¡Gracias por elegir Bella Italia! 🇮🇹");
}
// =========================
// FUNCIÓN PARA PROCESAR RESERVA
// =========================

/* ==========================================
   FUNCIÓN PARA CONFIRMAR RESERVA
   Se ejecuta cuando el usuario hace clic
   en el botón "Confirmar Reserva"
========================================== */

function reservarMesa() {

    // ================================
    // ================================

    // .getElementById busca el input por su id en el HTML
    // .value obtiene lo que el usuario escribió

    let nombre = document.getElementById("nombre").value;
    let fecha = document.getElementById("fecha").value;
    let hora = document.getElementById("hora").value;
    let personas = document.getElementById("personas").value;


    // ================================
    // 2. VALIDACIÓN SIMPLE
    // Revisamos si algún campo está vacío
    // ================================
    if (nombre === "" || fecha === "" || hora === "" || personas === "") {

        // alert() muestra una ventana emergente
        alert("Por favor completa todos los campos antes de confirmar la reserva.");

    } else {

        // ================================
        // 3. MOSTRAR CONFIRMACIÓN
        // Si todo está completo, mostramos
        // un mensaje con los datos ingresados
        // ================================

        alert(
            "Reserva confirmada 🍷\n\n" +
            "Nombre: " + nombre + "\n" +
            "Fecha: " + fecha + "\n" +
            "Hora: " + hora + "\n" +
            "Personas: " + personas
        );

    }
}