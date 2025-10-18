document.addEventListener("DOMContentLoaded", () => {
    const loginForm = document.getElementById("login-form");
    const registerForm = document.getElementById("register-form");
    const loginToggle = document.getElementById("login-toggle");
    const registerToggle = document.getElementById("register-toggle");

    // Función para alternar entre Login y Registro
    const toggleForms = (formToShow) => {
        if (formToShow === "login") {
            loginForm.classList.remove("hidden");
            registerForm.classList.add("hidden");
            loginToggle.classList.add("active");
            registerToggle.classList.remove("active");
        } else {
            loginForm.classList.add("hidden");
            registerForm.classList.remove("hidden");
            loginToggle.classList.remove("active");
            registerToggle.classList.add("active");
        }
    };

    // Eventos para alternar vistas
    loginToggle.addEventListener("click", () => toggleForms("login"));
    registerToggle.addEventListener("click", () => toggleForms("register"));

    // Validación básica para ambos formularios
    const validateField = (field, errorMessage, condition) => {
        const errorElement = field.nextElementSibling;
        if (condition) {
            errorElement.textContent = errorMessage;
            field.classList.add("error");
            return false;
        } else {
            errorElement.textContent = "";
            field.classList.remove("error");
            return true;
        }
    };

    const validateLogin = () => {
        const email = document.getElementById("login-email");
        const password = document.getElementById("login-password");

        const emailValid = validateField(
            email,
            "Por favor, introduce un correo válido.",
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
        );

        const passwordValid = validateField(
            password,
            "La contraseña no puede estar vacía.",
            password.value.trim() === ""
        );

        return emailValid && passwordValid;
    };

    const validateRegister = () => {
        const name = document.getElementById("register-name");
        const email = document.getElementById("register-email");
        const password = document.getElementById("register-password");

        const nameValid = validateField(
            name,
            "El nombre no puede estar vacío.",
            name.value.trim() === ""
        );

        const emailValid = validateField(
            email,
            "Por favor, introduce un correo válido.",
            !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)
        );

        const passwordValid = validateField(
            password,
            "La contraseña debe tener al menos 6 caracteres.",
            password.value.trim().length < 6
        );

        return nameValid && emailValid && passwordValid;
    };

    // Eventos para manejar el envío de formularios
    loginForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (validateLogin()) {
            alert("¡Inicio de sesión exitoso!");
            loginForm.reset();
        }
    });

    registerForm.addEventListener("submit", (e) => {
        e.preventDefault();
        if (validateRegister()) {
            alert("¡Registro exitoso!");
            registerForm.reset();
        }
    });
});
