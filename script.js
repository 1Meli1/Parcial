function validarNombre() {
    let nombre = document.getElementById("nombre").value.trim();
    let error = document.getElementById("errorNombre");

    let regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]{4,}$/;

    if (!regex.test(nombre)) {
        error.innerHTML = "El nombre debe tener solo letras y más de 3 caracteres.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarApellido() {
    let apellido = document.getElementById("apellido").value.trim();
    let error = document.getElementById("errorApellido");

    let regex = /^[A-Za-zÁÉÍÓÚáéíóúñÑ\s]{4,}$/;

    if (!regex.test(apellido)) {
        error.innerHTML = "El apellido debe tener solo letras y más de 3 caracteres.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarDni() {
    let dni = document.getElementById("dni").value.trim();
    let error = document.getElementById("errorDni");

    if (dni === "") {
        error.innerHTML = "El DNI es obligatorio.";
        return false;
    }

    if (isNaN(dni)) {
        error.innerHTML = "El DNI debe contener solo números.";
        return false;
    }

    if (dni.length < 7 || dni.length > 8) {
        error.innerHTML = "El DNI debe tener entre 7 y 8 dígitos.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarEmail() {
    let email = document.getElementById("email").value.trim();
    let error = document.getElementById("errorEmail");

    let regex = /^[a-zA-Z0-9._%+-]+@ucasal\.edu\.ar$/;

    if (!regex.test(email)) {
        error.innerHTML = "Debe ingresar un email institucional válido.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarFechaNacimiento() {
    let fecha = document.getElementById("fechaNacimiento").value;
    let error = document.getElementById("errorFecha");

    if (fecha === "") {
        error.innerHTML = "Debe ingresar una fecha.";
        return false;
    }

    let nacimiento = new Date(fecha);
    let hoy = new Date();

    let edad = hoy.getFullYear() - nacimiento.getFullYear();

    if (
        hoy.getMonth() < nacimiento.getMonth() ||
        (hoy.getMonth() === nacimiento.getMonth() &&
        hoy.getDate() < nacimiento.getDate())
    ) {
        edad--;
    }

    if (edad < 18 || edad > 40) {
        error.innerHTML = "La edad debe ser mayor a 18 y menor a 40 años.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarPassword() {
    let password = document.getElementById("password").value;
    let error = document.getElementById("errorPassword");

    if (password.length < 6) {
        error.innerHTML = "La contraseña debe tener al menos 6 caracteres.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function validarConfirmarPassword() {
    let password = document.getElementById("password").value;
    let confirmar = document.getElementById("confirmarPassword").value;
    let error = document.getElementById("errorConfirmarPassword");

    if (password !== confirmar) {
        error.innerHTML = "Las contraseñas no coinciden.";
        return false;
    }

    error.innerHTML = "";
    return true;
}

function realizarPreguntas() {

    let nacionalidad = prompt("¿Cuál es tu nacionalidad?");
    let nivel = prompt("¿Cuál es tu nivel de conocimiento en programación? (Básico / Intermedio / Avanzado)");
    let motivo = prompt("¿Por qué elegiste esta carrera?");

    if (nacionalidad === null) {
        nacionalidad = "No respondió";
    }

    if (nivel === null) {
        nivel = "No respondió";
    }

    if (motivo === null) {
        motivo = "No respondió";
    }

    document.getElementById("respuestas").innerHTML =
        "<h3>Respuestas de las preguntas</h3>" +
        "<p><strong>Pregunta 1:</strong> " + nacionalidad + "</p>" +
        "<p><strong>Pregunta 2:</strong> " + nivel + "</p>" +
        "<p><strong>Pregunta 3:</strong> " + motivo + "</p>";
}

document.getElementById("formulario").addEventListener("submit", function(e) {

    e.preventDefault();

    let nombreValido = validarNombre();
    let apellidoValido = validarApellido();
    let dniValido = validarDni();
    let emailValido = validarEmail();
    let fechaValida = validarFechaNacimiento();
    let passwordValida = validarPassword();
    let confirmarValida = validarConfirmarPassword();

    let mensaje = document.getElementById("mensaje");

    if (
       nombreValido &&
       apellidoValido &&
       dniValido &&
       emailValido &&
       fechaValida &&
       passwordValida &&
       confirmarValida
    ) {
       mensaje.innerHTML = "Registro exitoso.";
       mensaje.className = "success";
       
       realizarPreguntas();
       
    } else {
        mensaje.innerHTML = "";
    }
});