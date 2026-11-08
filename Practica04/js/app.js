console.log("Hola Mundo, desde JavaScript");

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

    // Redes Sociales y QR (Paso 2)
    const checkFacebook = document.getElementById("checkFacebook");
    const urlFacebook = document.getElementById("urlFacebook");
    const groupFacebook = document.getElementById("groupFacebook");
    const errorFacebookMsg = document.getElementById("errorFacebookMsg");
    const checkLinkedIn = document.getElementById("checkLinkedIn");
    const urlLinkedIn = document.getElementById("urlLinkedIn");
    const groupLinkedIn = document.getElementById("groupLinkedIn");
    const errorLinkedInMsg = document.getElementById("errorLinkedInMsg");
    const groupWhatsApp = document.getElementById("groupWhatsApp");
    const errorWhatsAppMsg = document.getElementById("errorWhatsAppMsg");
    const checkWhatsApp = document.getElementById("checkWhatsApp");

    // Paso 3 (Acceso)
    const inputUsuario = document.getElementById("usuario");
    const groupUsuario = document.getElementById("groupUsuario");
    const errorUsuarioMsg = document.getElementById("errorUsuarioMsg");

    const inputContrasena = document.getElementById("contrasena");
    const groupContrasena = document.getElementById("groupContrasena");
    const errorContrasenaMsg = document.getElementById("errorContrasenaMsg");
    const toggleContrasena = document.getElementById("toggleContrasena");

    const inputConfirmarContrasena = document.getElementById("confirmarContrasena");
    const groupConfirmarContrasena = document.getElementById("groupConfirmarContrasena");
    const errorConfirmarContrasenaMsg = document.getElementById("errorConfirmarContrasenaMsg");
    const toggleConfirmarContrasena = document.getElementById("toggleConfirmarContrasena");

    // Paso 4 (Ubicación y Términos)
    const checkboxValidado = document.getElementById("validado");
    const groupTerms = document.getElementById("groupTerms");
    const errorTermsMsg = document.getElementById("errorTermsMsg");

    // Elementos del QR
    const inputQR = document.getElementById("whatsAppQR");
    const previewBox = document.getElementById("previewBox");
    const previewImg = document.getElementById("previewImg");
    const previewText = document.getElementById("previewText");
    const previewIcon = document.getElementById("previewIcon");
    const fileInfoContainer = document.getElementById("fileInfoContainer");
    const fileNameLabel = document.getElementById("fileNameLabel");
    const btnRemoveFile = document.getElementById("btnRemoveFile");

    // REFERENCIAS PASO 5 (FACTURACIÓN Y TÉRMINOS)
    const checkFacturacion = document.getElementById("checkFacturacion");

    const inputRFC = document.getElementById("rfc");
    const groupRFC = document.getElementById("groupRFC");
    const wrapperRFC = document.getElementById("wrapperRFC");
    const errorRFCMsg = document.getElementById("errorRFCMsg");

    const inputRazonSocial = document.getElementById("razonSocial");
    const groupRazonSocial = document.getElementById("groupRazonSocial");
    const wrapperRazonSocial = document.getElementById("wrapperRazonSocial");
    const errorRazonSocialMsg = document.getElementById("errorRazonSocialMsg");

    const selectRegimenFiscal = document.getElementById("regimenFiscal");
    const groupRegimenFiscal = document.getElementById("groupRegimenFiscal");
    const wrapperRegimenFiscal = document.getElementById("wrapperRegimenFiscal");
    const errorRegimenFiscalMsg = document.getElementById("errorRegimenFiscalMsg");

    const selectUsoCFDI = document.getElementById("usoCFDI");
    const groupUsoCFDI = document.getElementById("groupUsoCFDI");
    const wrapperUsoCFDI = document.getElementById("wrapperUsoCFDI");
    const errorUsoCFDIMsg = document.getElementById("errorUsoCFDIMsg");

    const inputCPFiscal = document.getElementById("cpFiscal");
    const groupCPFiscal = document.getElementById("groupCPFiscal");
    const wrapperCPFiscal = document.getElementById("wrapperCPFiscal");
    const errorCPFiscalMsg = document.getElementById("errorCPFiscalMsg");

    const inputConstanciaPDF = document.getElementById("constanciaPDF");
    const groupConstanciaPDF = document.getElementById("groupConstanciaPDF");

    let currentStep = 1;
    const totalSteps = formSteps.length;

    // ACTIVACIÓN DINÁMICA DE CAMPOS DE FACTURACIÓN
    // ACTIVACIÓN DINÁMICA DE CAMPOS DE FACTURACIÓN
    // ==========================================
    if (checkFacturacion) {
        checkFacturacion.addEventListener("change", () => {
            const enabled = checkFacturacion.checked;
            const camposFacturacion = [
                { input: inputRFC, wrapper: wrapperRFC, group: groupRFC },
                { input: inputRazonSocial, wrapper: wrapperRazonSocial, group: groupRazonSocial },
                { input: selectRegimenFiscal, wrapper: wrapperRegimenFiscal, group: groupRegimenFiscal },
                { input: selectUsoCFDI, wrapper: wrapperUsoCFDI, group: groupUsoCFDI },
                { input: inputCPFiscal, wrapper: wrapperCPFiscal, group: groupCPFiscal }
            ];

            camposFacturacion.forEach(({ input, wrapper, group }) => {
                if (input) {
                    input.disabled = !enabled;
                    if (!enabled) input.value = "";
                }
                if (wrapper) {
                    wrapper.classList.toggle("disabled-wrapper", !enabled);
                }
                if (group) {
                    group.classList.remove("has-error");
                    group.classList.toggle("hidden-field", !enabled); // <-- Línea agregada
                }
            });

            if (inputConstanciaPDF) {
                inputConstanciaPDF.disabled = !enabled;
                if (!enabled) inputConstanciaPDF.value = "";
            }
            if (groupConstanciaPDF) {
                groupConstanciaPDF.classList.remove("has-error");
                groupConstanciaPDF.classList.toggle("hidden-field", !enabled); // <-- Línea agregada
            }
        });
    }


    // 1. FUNCIONES DE VALIDACIÓN ESPECÍFICAS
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

        const regexFormato = /^[0-9\s()+-]+$/;
        if (!regexFormato.test(val)) {
            return { isValid: false, message: "El formato contiene caracteres no válidos." };
        }

        const digitos = val.replace(/\D/g, "");
        if (digitos.length < 10) {
            return { isValid: false, message: "Ingresa un número válido de al menos 10 dígitos." };
        }
        return { isValid: true };
    }

    function vincularCheckboxInput(checkbox, input, group, errorMsg, funcValidacion) {
        if (!checkbox || !input) return;

        checkbox.addEventListener("change", () => {
            if (checkbox.checked) {
                input.disabled = false;
                input.focus();
            } else {
                input.disabled = true;
                input.value = "";
                const group = input.closest(".form-group");
                if (group) group.classList.remove("has-error");
            }
        });
        input.addEventListener("input", () => {
            if (checkbox.checked && funcionValidacion) {
                const res = funcionValidacion();
                if (!res.isValid) {
                    if (group) group.classList.add("has-error");
                    if (errorMsg) errorMsg.textContent = res.message;
                } else {
                    if (group) group.classList.remove("has-error");
                }
            }
        });
    }
    vincularCheckboxInput(checkFacebook, urlFacebook, groupFacebook, errorFacebookMsg, validarURLFacebook);
    vincularCheckboxInput(checkLinkedIn, urlLinkedIn, groupLinkedIn, errorLinkedInMsg, validarURLLinkedIn);

    // Control específico para WhatsApp y QR
    if (checkWhatsApp && inputQR) {
        checkWhatsApp.addEventListener("change", () => {
            if (checkWhatsApp.checked) {
                inputQR.disabled = false;
            } else {
                inputQR.disabled = true;
                if (groupWhatsApp) groupWhatsApp.classList.remove("has-error");
                resetPreview();
            }
        });
    }
    // Validar URL de Facebook
    function validarURLFacebook() {
        if (!checkFacebook || !checkFacebook.checked || !urlFacebook) return { isValid: true };
        const val = urlFacebook.value.trim();

        if (!val) {
            return { isValid: false, message: "Ingresa la URL de tu perfil de Facebook." };
        }

        // Expresión regular que exige protocolo (opcional), dominio facebook.com o fb.com y usuario/página
        const regexFB = /^(https?:\/\/)?(www\.)?(facebook\.com|fb\.com)\/.+$/i;
        if (!regexFB.test(val)) {
            return { isValid: false, message: "Ingresa una URL válida de Facebook (ej. https://facebook.com/usuario)." };
        }
        return { isValid: true };
    }

    // Validar URL de LinkedIn
    function validarURLLinkedIn() {
        if (!checkLinkedIn || !checkLinkedIn.checked || !urlLinkedIn) return { isValid: true };
        const val = urlLinkedIn.value.trim();

        if (!val) {
            return { isValid: false, message: "Ingresa la URL de tu perfil de LinkedIn." };
        }

        // Expresión regular que exige protocolo (opcional), dominio linkedin.com y usuario/perfil
        const regexLinkedIn = /^(https?:\/\/)?(www\.)?linkedin\.com\/(in|company)\/.+$/i;
        if (!regexLinkedIn.test(val)) {
            return { isValid: false, message: "Ingresa una URL válida de LinkedIn (ej. https://linkedin.com/in/usuario)." };
        }
        return { isValid: true };
    }

    function validarWhatsApp() {
        if (!checkWhatsApp || !checkWhatsApp.checked) return { isValid: true };

        if (!inputQR || inputQR.files.length === 0) {
            return { isValid: false, message: "Debe adjuntar una imagen con su código QR de WhatsApp." };
        }

        if (previewBox && previewBox.classList.contains("has-error")) {
            return { isValid: false, message: "El archivo adjunto no es una imagen válida." };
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

    function vincularTogglePassword(btnToggle, inputField) {
        if (!btnToggle || !inputField) return;
        btnToggle.addEventListener("click", () => {
            const isPassword = inputField.getAttribute("type") === "password";
            inputField.setAttribute("type", isPassword ? "text" : "password");
            btnToggle.classList.toggle("ri-eye-line", isPassword);
            btnToggle.classList.toggle("ri-eye-off-line", !isPassword);
        });
    }

    vincularTogglePassword(toggleContrasena, inputContrasena);
    vincularTogglePassword(toggleConfirmarContrasena, inputConfirmarContrasena);

    function validarContrasenas() {
        if (!inputContrasena || !inputConfirmarContrasena) return { resPass: { isValid: true }, resConfirm: { isValid: true } };

        const pass = inputContrasena.value;
        const confirm = inputConfirmarContrasena.value;

        let resPass = { isValid: true, message: "" };
        let resConfirm = { isValid: true, message: "" };

        if (!pass) {
            resPass = { isValid: false, message: "Este campo es obligatorio." };
        } else if (/\s/.test(pass)) {
            resPass = { isValid: false, message: "La contraseña no debe contener espacios." };
        } else if (pass.length < 6) {
            resPass = { isValid: false, message: "La contraseña debe tener al menos 6 caracteres." };
        } else if (!/[A-Z]/.test(pass)) {
            resPass = { isValid: false, message: "Debe contener al menos una letra mayúscula." };
        } else if (!/[^a-zA-Z0-9\s]/.test(pass)) {
            resPass = { isValid: false, message: "Debe incluir al menos un símbolo especial (ej. @, #, $, !)." };
        }

        if (!confirm) {
            resConfirm = { isValid: false, message: "Este campo es obligatorio." };
        } else if (pass && confirm && pass !== confirm) {
            resConfirm = { isValid: false, message: "Las contraseñas no coinciden." };
        }

        return { resPass, resConfirm };
    }

    // 2. LISTENERS EN TIEMPO REAL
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

    // FUNCIONES DE VALIDACIÓN PASO 5
    function validarRFC() {
        if (!checkFacturacion || !checkFacturacion.checked) return { isValid: true };
        const val = inputRFC ? inputRFC.value.trim().toUpperCase() : "";

        if (!val) return { isValid: false, message: "Este campo es obligatorio." };

        // Formato RFC Persona Física (13 car.) o Moral (12 car.)
        const regexRFC = /^[A-Z&Ñ]{3,4}\d{6}[A-Z0-9]{3}$/i;
        if (!regexRFC.test(val)) {
            return { isValid: false, message: "Ingresa un RFC válido (12 o 13 caracteres alfa-numéricos)." };
        }
        return { isValid: true };
    }

    function validarCPFiscal() {
        if (!checkFacturacion || !checkFacturacion.checked) return { isValid: true };
        const val = inputCPFiscal ? inputCPFiscal.value.trim() : "";

        if (!val) return { isValid: false, message: "Este campo es obligatorio." };
        if (!/^\d{5}$/.test(val)) {
            return { isValid: false, message: "Ingresa un código postal fiscal válido de 5 dígitos." };
        }
        return { isValid: true };
    }
    function validarConstanciaPDF() {
        if (!checkFacturacion || !checkFacturacion.checked || !inputConstanciaPDF) return { isValid: true };
        const file = inputConstanciaPDF.files[0];
        if (file && file.type !== "application/pdf") {
            return { isValid: false, message: "El archivo adjunto debe ser en formato PDF." };
        }
        return { isValid: true };
    }

    // 3. CAMBIO DE PASOS Y VALIDACIÓN INTEGRADA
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

            // Validar Facebook si la casilla está marcada
            const resFB = validarURLFacebook();
            if (!resFB.isValid) {
                if (groupFacebook) groupFacebook.classList.add("has-error");
                if (errorFacebookMsg) errorFacebookMsg.textContent = resFB.message;
                isStepValid = false;
            } else {
                if (groupFacebook) groupFacebook.classList.remove("has-error");
            }

            // Validar LinkedIn si la casilla está marcada
            const resLinkedIn = validarURLLinkedIn();
            if (!resLinkedIn.isValid) {
                if (groupLinkedIn) groupLinkedIn.classList.add("has-error");
                if (errorLinkedInMsg) errorLinkedInMsg.textContent = resLinkedIn.message;
                isStepValid = false;
            } else {
                if (groupLinkedIn) groupLinkedIn.classList.remove("has-error");
            }
            // Validar WhatsApp si la casilla está marcada
            const resWA = validarWhatsApp();
            if (!resWA.isValid) {
                if (groupWhatsApp) groupWhatsApp.classList.add("has-error");
                if (errorWhatsAppMsg) errorWhatsAppMsg.textContent = resWA.message;
                isStepValid = false;
            } else {
                if (groupWhatsApp) groupWhatsApp.classList.remove("has-error");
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
            } else {
                if (groupContrasena) groupContrasena.classList.remove("has-error");
            }

            if (!resConfirm.isValid) {
                if (groupConfirmarContrasena) groupConfirmarContrasena.classList.add("has-error");
                if (errorConfirmarContrasenaMsg) errorConfirmarContrasenaMsg.textContent = resConfirm.message;
                isStepValid = false;
            } else {
                if (groupConfirmarContrasena) groupConfirmarContrasena.classList.remove("has-error");
            }
        }

        if (step === 5) {
            if (checkFacturacion && checkFacturacion.checked) {
                const resRFC = validarRFC();
                if (!resRFC.isValid) {
                    if (groupRFC) groupRFC.classList.add("has-error");
                    if (errorRFCMsg) errorRFCMsg.textContent = resRFC.message;
                    isStepValid = false;
                } else if (groupRFC) groupRFC.classList.remove("has-error");

                if (inputRazonSocial && !inputRazonSocial.value.trim()) {
                    if (groupRazonSocial) groupRazonSocial.classList.add("has-error");
                    isStepValid = false;
                } else if (groupRazonSocial) groupRazonSocial.classList.remove("has-error");

                if (selectRegimenFiscal && !selectRegimenFiscal.value) {
                    if (groupRegimenFiscal) groupRegimenFiscal.classList.add("has-error");
                    isStepValid = false;
                } else if (groupRegimenFiscal) groupRegimenFiscal.classList.remove("has-error");

                if (selectUsoCFDI && !selectUsoCFDI.value) {
                    if (groupUsoCFDI) groupUsoCFDI.classList.add("has-error");
                    isStepValid = false;
                } else if (groupUsoCFDI) groupUsoCFDI.classList.remove("has-error");

                const resCP = validarCPFiscal();
                if (!resCP.isValid) {
                    if (groupCPFiscal) groupCPFiscal.classList.add("has-error");
                    if (errorCPFiscalMsg) errorCPFiscalMsg.textContent = resCP.message;
                    isStepValid = false;
                } else if (groupCPFiscal) groupCPFiscal.classList.remove("has-error");

                const resPDF = validarConstanciaPDF();
                if (!resPDF.isValid) {
                    if (groupConstanciaPDF) groupConstanciaPDF.classList.add("has-error");
                    if (errorConstanciaPDFMsg) errorConstanciaPDFMsg.textContent = resPDF.message;
                    isStepValid = false;
                } else if (groupConstanciaPDF) groupConstanciaPDF.classList.remove("has-error");
            }

            // Validación obligatoria de Términos y Condiciones en el último paso
            if (checkboxValidado && !checkboxValidado.checked) {
                if (groupTerms) groupTerms.classList.add("has-error");
                if (errorTermsMsg) errorTermsMsg.textContent = "Debes aceptar los términos y condiciones.";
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

    // 4. MANEJADORES DE EVENTOS DE BOTONES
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

    // ==========================================
    // LIMPIAR SOLO LOS CAMPOS DEL PASO ACTUAL
    // ==========================================
    if (btnStepReset) {
        btnStepReset.addEventListener("click", () => {
            // 1. Obtener el contenedor del paso activo
            const currentStepContainer = document.querySelector(`.form-step[data-step="${currentStep}"]`);
            if (!currentStepContainer) return;

            // 2. Limpiar valores de los inputs, selects y textareas dentro del paso actual
            const inputs = currentStepContainer.querySelectorAll("input, select, textarea");
            inputs.forEach(input => {
                if (input.type === "checkbox" || input.type === "radio") {
                    input.checked = false;
                } else {
                    input.value = "";
                }
            });

            // 3. Remover clases de error en los grupos del paso actual
            currentStepContainer.querySelectorAll(".form-group").forEach(g => g.classList.remove("has-error"));

            // 4. Ocultar la alerta superior del paso actual
            const currentAlertBanner = currentStepContainer.querySelector(".alert-banner");
            if (currentAlertBanner) {
                currentAlertBanner.style.display = "none";
                currentAlertBanner.classList.remove("alert-warning");
                currentAlertBanner.innerHTML = `<i class="ri-alert-line"></i> Completa los campos obligatorios antes de continuar.`;
            }

            // 5. Ajustes específicos según el paso activo
            if (currentStep === 1 && contenedorMensaje) {
                contenedorMensaje.textContent = "Selecciona una fecha para calcular tu edad.";
                contenedorMensaje.style.color = "#64748b";
            }

            if (currentStep === 2) {
                if (urlFacebook) urlFacebook.disabled = true;
                if (urlLinkedIn) urlLinkedIn.disabled = true;
                if (inputQR) inputQR.disabled = true;
                resetPreview();
            }

            if (currentStep === 3) {
                if (inputContrasena) inputContrasena.setAttribute("type", "password");
                if (inputConfirmarContrasena) inputConfirmarContrasena.setAttribute("type", "password");

                if (toggleContrasena) {
                    toggleContrasena.classList.remove("ri-eye-line");
                    toggleContrasena.classList.add("ri-eye-off-line");
                }
                if (toggleConfirmarContrasena) {
                    toggleConfirmarContrasena.classList.remove("ri-eye-line");
                    toggleConfirmarContrasena.classList.add("ri-eye-off-line");
                }
            }
        });
    }

    // Previsualización y reseteo de QR
    if (inputQR && previewImg) {
        inputQR.addEventListener("change", (e) => {
            const file = e.target.files[0];
            if (file) {
                if (!file.type.startsWith("image/")) { // Verificar si el archivo es una imagen válida
                    // Mostrar estado de error en rojo
                    if (previewBox) previewBox.classList.add("has-error");
                    previewImg.src = "";
                    previewImg.style.display = "none";
                    if (previewIcon) previewIcon.style.display = "block";

                    if (previewText) {
                        previewText.textContent = "No se puede mostrar el archivo seleccionado";
                        previewText.style.display = "block";
                    }

                    if (fileNameLabel && fileInfoContainer) {
                        fileNameLabel.textContent = `Archivo: ${file.name}`;
                        fileInfoContainer.style.display = "flex";
                    }
                    return;
                }
                // Archivo válido: procesar la imagen
                if (previewBox) previewBox.classList.remove("has-error");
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
        if (previewBox) previewBox.classList.remove("has-error");

        if (previewImg) {
            previewImg.src = "";
            previewImg.style.display = "none";
        }
        if (previewIcon) previewIcon.style.display = "block";
        if (previewText) {
            previewText.textContent = "Ningún archivo seleccionado";
            previewText.style.display = "block";
        }
        if (fileInfoContainer) fileInfoContainer.style.display = "none";
    }
});