console.log("Hola Mundo, desde JavaScript");

document.addEventListener("DOMContentLoaded", () => {
    const form = document.getElementById("registroForm");
    const inputFecha = document.getElementById("fechaNacimiento");
    const contenedorMensaje = document.getElementById("mensajeEdadBox");
    const alertBanner = document.getElementById("alertBanner");
    const checkboxValidado = document.getElementById("validado");
    const btnSubmit = document.getElementById("btnSubmit");
    const inputQR = document.getElementById("whatsAppQR");
    const previewImg = document.getElementById("previewImg");
    const previewText = document.getElementById("previewText");
    const previewIcon = document.getElementById("previewIcon");

    // Habilitar/deshabilitar botón enviar según términos y condiciones
    if (checkboxValidado && btnSubmit) {
        checkboxValidado.addEventListener("change", () => {
            btnSubmit.disabled = !checkboxValidado.checked;
        });
    }

    // Cálculo de Edad al cambiar fecha
    if (inputFecha && contenedorMensaje) {
        inputFecha.addEventListener("change", () => {
            const valorFecha = inputFecha.value;

            if (!valorFecha) {
                contenedorMensaje.textContent = "Selecciona una fecha para calcular tu edad.";
                contenedorMensaje.style.color = "#64748b";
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
                contenedorMensaje.textContent = "No se puede calcular la edad con los datos elegidos. La fecha ingresada es futura.";
                contenedorMensaje.style.color = "orange";
            } else if (edad >= 18) {
                contenedorMensaje.textContent = `Edad: ${edad} años - Eres mayor de edad`;
                contenedorMensaje.style.color = "green";
            } else {
                contenedorMensaje.textContent = `Edad: ${edad} años - Eres menor de edad`;
                contenedorMensaje.style.color = "red";
            }
        });
    }

    // Validación del Formulario al hacer Submit
    if (form) {
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            let hasErrors = false;

            // Obtener todos los campos del formulario
            const formGroups = form.querySelectorAll(".form-group");

            formGroups.forEach((group) => {
                const input = group.querySelector("input[required], select[required]");

                if (input) {
                    if (!input.value.trim()) {
                        group.classList.add("has-error");
                        hasErrors = true;
                    } else {
                        group.classList.remove("has-error");
                    }

                    // Limpiar estado de error al empezar a escribir/cambiar
                    input.addEventListener("input", () => {
                        if (input.value.trim()) {
                            group.classList.remove("has-error");
                        }
                    });
                }
            });

            // Mostrar/Ocultar Banner Superior
            if (hasErrors) {
                alertBanner.style.display = "flex";
                window.scrollTo({ top: 0, behavior: "smooth" });
            } else {
                alertBanner.style.display = "none";
                alert("Formulario enviado con éxito.");
            }
        });

        // Limpiar errores al resetear
        form.addEventListener("reset", () => {
            alertBanner.style.display = "none";
            const formGroups = form.querySelectorAll(".form-group");
            formGroups.forEach(group => group.classList.remove("has-error"));
            if (contenedorMensaje) {
                contenedorMensaje.textContent = "Selecciona una fecha para calcular tu edad.";
                contenedorMensaje.style.color = "#64748b";
            }
        });
    }

    if (inputQR && previewImg) {
        inputQR.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.onload = (event) => {
                    previewImg.src = event.target.result;
                    previewImg.style.display = "block";
                    previewText.style.display = "none";
                    previewIcon.style.display = "none";
                };
                reader.readAsDataURL(file);
            } else {
                previewImg.src = "";
                previewImg.style.display = "none";
                previewText.style.display = "inline";
                previewIcon.style.display = "inline-block";
            }
        });
    }
});