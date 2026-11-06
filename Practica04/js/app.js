console.log("Hola Mundo, desde JavaScript");
console.log("MecaGest - Sistema de Registro con Alerta de Envío Simulado");

document.addEventListener("DOMContentLoaded", () => {
    // Elementos del Stepper
    const progressSteps = document.querySelectorAll(".progress-step");
    const formSteps = document.querySelectorAll(".form-step");
    const btnStepPrev = document.getElementById("btnStepPrev");
    const btnStepReset = document.getElementById("btnStepReset");
    const btnStepNext = document.getElementById("btnStepNext");

    // Elementos de Formulario
    const form = document.getElementById("registroForm");

    // Paso 1 (Edad)
    const inputFecha = document.getElementById("fechaNacimiento");
    const contenedorMensaje = document.getElementById("mensajeEdadBox");
    const groupFecha = document.getElementById("groupFechaNacimiento");
    const errorFechaMsg = document.getElementById("errorFechaMsg");

    // Paso 2 (Contacto)
    const inputEmail = document.getElementById("email");
    const groupEmail = document.getElementById("groupEmail");
    const errorEmailMsg = document.getElementById("errorEmailMsg");

    const inputTel = document.getElementById("numTelefonico");
    const groupTel = document.getElementById("groupTel");
    const errorTelMsg = document.getElementById("errorTelMsg");

    // Paso 3 (Acceso)
    const inputUsuario = document.getElementById("usuario");
    const groupUsuario = document.getElementById("groupUsuario");
    const errorUsuarioMsg = document.getElementById("errorUsuarioMsg");

    const inputContrasena = document.getElementById("contrasena");
    const groupContrasena = document.getElementById("groupContrasena");
    const errorContrasenaMsg = document.getElementById("errorContrasenaMsg");

    const inputConfirmarContrasena = document.getElementById("confirmarContrasena");
    const groupConfirmarContrasena = document.getElementById("groupConfirmarContrasena");
    const errorConfirmarContrasenaMsg = document.getElementById("errorConfirmarContrasenaMsg");

    // Paso 4 (Ubicación y Términos)
    const checkboxValidado = document.getElementById("validado");
    const groupTerms = document.getElementById("groupTerms");
    const errorTermsMsg = document.getElementById("errorTermsMsg");

    // Elementos del QR
    const inputQR = document.getElementById("whatsAppQR");
    const previewImg = document.getElementById("previewImg");
    const previewText = document.getElementById("previewText");
    const previewIcon = document.getElementById("previewIcon");
    const fileInfoContainer = document.getElementById("fileInfoContainer");
    const fileNameLabel = document.getElementById("fileNameLabel");
    const btnRemoveFile = document.getElementById("btnRemoveFile");

    let currentStep = 1;
    const totalSteps = formSteps.length;

    // ==========================================
    // 1. FUNCIONES DE VALIDACIÓN ESPECÍFICAS
    // ==========================================

    function validarEdad() {
        if (!inputFecha) return { isValid: true };
        const valorFecha = inputFecha.value;

        if (!valorFecha) {
            if (contenedorMensaje) {
                contenedorMensaje.textContent = "Selecciona una fecha para calcular tu edad.";
                contenedorMensaje.style.color = "#64748b";
            }
            return { isValid: false, message: "Este campo es obligatorio." };
        }

        const fechaNacimiento = new Date(valorFecha);
        const hoy = new Date();
        let edad = hoy.getFullYear() - fechaNacimiento.getUTCFullYear();
        const diferenciaMeses = hoy.getMonth() - fechaNacimiento.getUTCMonth();

        if (diferenciaMeses < 0 || (diferenciaMeses === 0 && hoy.getDate() < fechaNacimiento.getUTCDate())) {
            edad--;
        }

        if (edad < 0) {
            const msg = "No se puede calcular la edad. La fecha ingresada es futura.";
            if (contenedorMensaje) {
                contenedorMensaje.textContent = msg;
                contenedorMensaje.style.color = "#dc2626";
            }
            return { isValid: false, message: msg };
        } else if (edad < 18) {
            const msg = `Edad: ${edad} años - Debes ser mayor de edad (18+) para registrarte.`;
            if (contenedorMensaje) {
                contenedorMensaje.textContent = msg;
                contenedorMensaje.style.color = "#dc2626";
            }
            return { isValid: false, message: "Debes ser mayor de edad (18+)." };
        } else {
            if (contenedorMensaje) {
                contenedorMensaje.textContent = `Edad: ${edad} años - Eres mayor de edad`;
                contenedorMensaje.style.color = "#16a34a";
            }
            return { isValid: true };
        }
    }

    function validarEmail() {
        if (!inputEmail) return { isValid: true };
        const val = inputEmail.value.trim();
        if (!val) return { isValid: false, message: "Este campo es obligatorio." };

        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(val)) {
            return { isValid: false, message: "Ingresa un correo válido (ej. usuario@dominio.com)." };
        }
        return { isValid: true };
    }

    function validarTelefono() {
        if (!inputTel) return { isValid: true };
        const val = inputTel.value.trim();
        if (!val) return { isValid: false, message: "Este campo es obligatorio." };

        const digitos = val.replace(/\D/g, "");
        if (digitos.length < 10) {
            return { isValid: false, message: "Ingresa un número válido de al menos 10 dígitos." };
        }
        return { isValid: true };
    }

    function validarUsuario() {
        if (!inputUsuario) return { isValid: true };
        const val = inputUsuario.value.trim();
        if (!val) return { isValid: false, message: "Este campo es obligatorio." };
        if (val.length < 4) return { isValid: false, message: "Utiliza al menos 4 caracteres." };
        return { isValid: true };
    }

    function validarContrasenas() {
        if (!inputContrasena || !inputConfirmarContrasena) return { resPass: { isValid: true }, resConfirm: { isValid: true } };

        const pass = inputContrasena.value;
        const confirm = inputConfirmarContrasena.value;

        let resPass = { isValid: true, message: "" };
        let resConfirm = { isValid: true, message: "" };

        if (!pass) resPass = { isValid: false, message: "Este campo es obligatorio." };
        if (!confirm) resConfirm = { isValid: false, message: "Este campo es obligatorio." };

        if (pass && confirm && pass !== confirm) {
            resConfirm = { isValid: false, message: "Las contraseñas no coinciden." };
        }

        return { resPass, resConfirm };
    }

    // ==========================================
    // 2. LISTENERS EN TIEMPO REAL
    // ==========================================

    if (inputFecha) {
        inputFecha.addEventListener("change", () => {
            const res = validarEdad();
            if (!res.isValid) {
                if (groupFecha) groupFecha.classList.add("has-error");
                if (errorFechaMsg) errorFechaMsg.textContent = res.message;
            } else {
                if (groupFecha) groupFecha.classList.remove("has-error");
            }
        });
    }

    if (inputEmail) {
        inputEmail.addEventListener("input", () => {
            const res = validarEmail();
            if (!res.isValid) {
                if (groupEmail) groupEmail.classList.add("has-error");
                if (errorEmailMsg) errorEmailMsg.textContent = res.message;
            } else {
                if (groupEmail) groupEmail.classList.remove("has-error");
            }
        });
    }

    if (inputTel) {
        inputTel.addEventListener("input", () => {
            const res = validarTelefono();
            if (!res.isValid) {
                if (groupTel) groupTel.classList.add("has-error");
                if (errorTelMsg) errorTelMsg.textContent = res.message;
            } else {
                if (groupTel) groupTel.classList.remove("has-error");
            }
        });
    }

    if (inputUsuario) {
        inputUsuario.addEventListener("input", () => {
            const res = validarUsuario();
            if (!res.isValid) {
                if (groupUsuario) groupUsuario.classList.add("has-error");
                if (errorUsuarioMsg) errorUsuarioMsg.textContent = res.message;
            } else {
                if (groupUsuario) groupUsuario.classList.remove("has-error");
            }
        });
    }

    if (inputContrasena || inputConfirmarContrasena) {
        const handlePassInput = () => {
            const { resPass, resConfirm } = validarContrasenas();

            if (!resPass.isValid) {
                if (groupContrasena) groupContrasena.classList.add("has-error");
                if (errorContrasenaMsg) errorContrasenaMsg.textContent = resPass.message;
            } else {
                if (groupContrasena) groupContrasena.classList.remove("has-error");
            }

            if (!resConfirm.isValid) {
                if (groupConfirmarContrasena) groupConfirmarContrasena.classList.add("has-error");
                if (errorConfirmarContrasenaMsg) errorConfirmarContrasenaMsg.textContent = resConfirm.message;
            } else {
                if (groupConfirmarContrasena) groupConfirmarContrasena.classList.remove("has-error");
            }
        };

        if (inputContrasena) inputContrasena.addEventListener("input", handlePassInput);
        if (inputConfirmarContrasena) inputConfirmarContrasena.addEventListener("input", handlePassInput);
    }

    if (checkboxValidado) {
        checkboxValidado.addEventListener("change", () => {
            if (checkboxValidado.checked) {
                if (groupTerms) groupTerms.classList.remove("has-error");
            } else {
                if (groupTerms) groupTerms.classList.add("has-error");
                if (errorTermsMsg) errorTermsMsg.textContent = "Debe aceptar términos y condiciones antes de continuar.";
            }
        });
    }

    // ==========================================
    // 3. CAMBIO DE PASOS Y VALIDACIÓN INTEGRADA
    // ==========================================

    function goToStep(stepIndex) {
        if (stepIndex < 1 || stepIndex > totalSteps) return;

        currentStep = stepIndex;

        // Ocultar y resetear todas las alertas al cambiar de paso
        document.querySelectorAll(".alert-banner").forEach(b => {
            b.style.display = "none";
            b.classList.remove("alert-warning");
            b.innerHTML = `<i class="ri-alert-line"></i> Completa los campos obligatorios antes de continuar.`;
        });

        progressSteps.forEach(step => {
            const stepNum = parseInt(step.getAttribute("data-step"));
            if (stepNum === currentStep) {
                step.classList.add("active");
            } else {
                step.classList.remove("active");
            }
        });

        formSteps.forEach(step => {
            const stepNum = parseInt(step.getAttribute("data-step"));
            if (stepNum === currentStep) {
                step.classList.add("active");
            } else {
                step.classList.remove("active");
            }
        });

        if (btnStepPrev) btnStepPrev.disabled = (currentStep === 1);

        if (currentStep === totalSteps) {
            btnStepNext.innerHTML = `Enviar Solicitud <i class="ri-send-plane-fill"></i>`;
        } else {
            btnStepNext.innerHTML = `Siguiente <i class="ri-arrow-right-line"></i>`;
        }

        window.scrollTo({ top: 120, behavior: "smooth" });
    }

    function validateCurrentStep(step) {
        let isStepValid = true;
        const currentStepContainer = document.querySelector(`.form-step[data-step="${step}"]`);

        if (!currentStepContainer) return true;

        const currentAlertBanner = currentStepContainer.querySelector(".alert-banner");

        // Validar campos obligatorios generales
        const requiredInputs = currentStepContainer.querySelectorAll("input[required], select[required]");

        requiredInputs.forEach(input => {
            const group = input.closest(".form-group");
            if (!input.value.trim()) {
                if (group) group.classList.add("has-error");
                isStepValid = false;
            } else {
                if (group) group.classList.remove("has-error");
            }

            input.addEventListener("input", () => {
                if (input.value.trim() && group) {
                    group.classList.remove("has-error");
                }
            });
        });

        // Paso 1
        if (step === 1) {
            const resEdad = validarEdad();
            if (!resEdad.isValid) {
                if (groupFecha) groupFecha.classList.add("has-error");
                if (errorFechaMsg) errorFechaMsg.textContent = resEdad.message;
                isStepValid = false;
            }
        }

        // Paso 2
        if (step === 2) {
            const resEmail = validarEmail();
            if (!resEmail.isValid) {
                if (groupEmail) groupEmail.classList.add("has-error");
                if (errorEmailMsg) errorEmailMsg.textContent = resEmail.message;
                isStepValid = false;
            }

            const resTel = validarTelefono();
            if (!resTel.isValid) {
                if (groupTel) groupTel.classList.add("has-error");
                if (errorTelMsg) errorTelMsg.textContent = resTel.message;
                isStepValid = false;
            }
        }

        // Paso 3
        if (step === 3) {
            const resUser = validarUsuario();
            if (!resUser.isValid) {
                if (groupUsuario) groupUsuario.classList.add("has-error");
                if (errorUsuarioMsg) errorUsuarioMsg.textContent = resUser.message;
                isStepValid = false;
            }

            const { resPass, resConfirm } = validarContrasenas();
            if (!resPass.isValid) {
                if (groupContrasena) groupContrasena.classList.add("has-error");
                if (errorContrasenaMsg) errorContrasenaMsg.textContent = resPass.message;
                isStepValid = false;
            }

            if (!resConfirm.isValid) {
                if (groupConfirmarContrasena) groupConfirmarContrasena.classList.add("has-error");
                if (errorConfirmarContrasenaMsg) errorConfirmarContrasenaMsg.textContent = resConfirm.message;
                isStepValid = false;
            }
        }

        // Paso 4
        if (step === 4) {
            if (checkboxValidado && !checkboxValidado.checked) {
                if (groupTerms) groupTerms.classList.add("has-error");
                if (errorTermsMsg) errorTermsMsg.textContent = "Debe aceptar términos y condiciones antes de continuar.";
                isStepValid = false;
            } else if (groupTerms) {
                groupTerms.classList.remove("has-error");
            }
        }

        // Mostrar u ocultar alerta de error roja
        if (!isStepValid) {
            if (currentAlertBanner) {
                currentAlertBanner.classList.remove("alert-warning");
                currentAlertBanner.innerHTML = `<i class="ri-alert-line"></i> Completa los campos obligatorios antes de continuar.`;
                currentAlertBanner.style.display = "flex";
            }
            window.scrollTo({ top: 120, behavior: "smooth" });
        } else {
            if (currentAlertBanner) currentAlertBanner.style.display = "none";
        }

        return isStepValid;
    }

    // ==========================================
    // 4. MANEJADORES DE EVENTOS DE BOTONES
    // ==========================================

    progressSteps.forEach(stepBtn => {
        stepBtn.addEventListener("click", () => {
            const targetStep = parseInt(stepBtn.getAttribute("data-step"));
            if (targetStep < currentStep || validateCurrentStep(currentStep)) {
                goToStep(targetStep);
            }
        });
    });

    if (btnStepNext) {
        btnStepNext.addEventListener("click", () => {
            if (validateCurrentStep(currentStep)) {
                if (currentStep < totalSteps) {
                    goToStep(currentStep + 1);
                } else {
                    // Acción al enviar exitosamente el Paso 4 (Envío simulado)
                    const currentStepContainer = document.querySelector(`.form-step[data-step="${currentStep}"]`);
                    const currentAlertBanner = currentStepContainer ? currentStepContainer.querySelector(".alert-banner") : null;

                    if (currentAlertBanner) {
                        currentAlertBanner.innerHTML = `<i class="ri-error-warning-line"></i> Registro revisado! Envío simulado: los datos no se almacenan`;
                        currentAlertBanner.classList.add("alert-warning");
                        currentAlertBanner.style.display = "flex";
                        window.scrollTo({ top: 120, behavior: "smooth" });
                    }
                }
            }
        });
    }

    if (btnStepPrev) {
        btnStepPrev.disabled = (currentStep === 1);
        btnStepPrev.addEventListener("click", () => {
            if (currentStep > 1) {
                goToStep(currentStep - 1);
            }
        });
    }

    if (btnStepReset) {
        btnStepReset.addEventListener("click", () => {
            form.reset();
            document.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));
            document.querySelectorAll(".alert-banner").forEach(b => {
                b.style.display = "none";
                b.classList.remove("alert-warning");
                b.innerHTML = `<i class="ri-alert-line"></i> Completa los campos obligatorios antes de continuar.`;
            });

            if (contenedorMensaje) {
                contenedorMensaje.textContent = "Selecciona una fecha para calcular tu edad.";
                contenedorMensaje.style.color = "#64748b";
            }
            resetPreview();
            goToStep(1);
        });
    }

    // Previsualización y reseteo de QR
    if (inputQR && previewImg) {
        inputQR.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                const reader = new FileReader();
                reader.addEventListener("load", function () {
                    previewImg.src = this.result;
                    previewImg.style.display = "block";
                    if (previewIcon) previewIcon.style.display = "none";
                    if (previewText) previewText.style.display = "none";

                    if (fileNameLabel && fileInfoContainer) {
                        fileNameLabel.textContent = `Archivo: ${file.name}`;
                        fileInfoContainer.style.display = "flex";
                    }
                });
                reader.readAsDataURL(file);
            } else {
                resetPreview();
            }
        });
    }

    if (btnRemoveFile) {
        btnRemoveFile.addEventListener("click", resetPreview);
    }

    function resetPreview() {
        if (inputQR) inputQR.value = "";
        if (previewImg) {
            previewImg.src = "";
            previewImg.style.display = "none";
        }
        if (previewIcon) previewIcon.style.display = "block";
        if (previewText) previewText.style.display = "block";
        if (fileInfoContainer) fileInfoContainer.style.display = "none";
    }
});