console.log("Hola Mundo , desde JavaScript");

document.addEventListener("DOMContentLoaded", () => {
    const inputFecha = document.getElementById("fechaNacimiento");
    const contenedorMensaje = document.getElementById("mensajeEdad");

    if (inputFecha && contenedorMensaje) {
        inputFecha.addEventListener("change", () => {
            const valorFecha = inputFecha.value;

            if (!valorFecha) {
                contenedorMensaje.textContent = "";
                return;
            }

            const fechaNacimiento = new Date(valorFecha);
            const hoy = new Date();

            let edad = hoy.getFullYear() - fechaNacimiento.getUTCFullYear();
            const diferenciaMeses = hoy.getMonth() - fechaNacimiento.getUTCMonth();

            if (
                diferenciaMeses < 0 || 
                (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getUTCDate())
            ) {
                edad--;
            }

            if (edad < 0) {
                contenedorMensaje.textContent = " ⚠️ La fecha ingresada es futura.";
                contenedorMensaje.style.color = "orange";
            } else if (edad >= 18) {
                contenedorMensaje.textContent = ` (Edad: ${edad} años - Eres mayor de edad)`;
                contenedorMensaje.style.color = "green";
            } else {
                contenedorMensaje.textContent = ` (Edad: ${edad} años - Eres menor de edad)`;
                contenedorMensaje.style.color = "red";
            }
        });
    }
});