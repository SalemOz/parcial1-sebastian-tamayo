let contador = 0

function solicitarServicio() {
    contador++
    alert("Servicios solicitados: " + contador)
}

const form = document.getElementById("formulario")
const modalElement = document.getElementById("registroModal")
const modal = new bootstrap.Modal(modalElement)

const campos = {
    nombre: {
        el: document.getElementById("nombre"),
        regex: /^[A-Za-zÀ-ÿ\s]{2,40}$/
    },
    apellido: {
        el: document.getElementById("apellido"),
        regex: /^[A-Za-zÀ-ÿ\s]{2,60}$/
    },
    edad: {
        el: document.getElementById("edad"),
        regex: /^(?:1[01][0-9]|120|[1-9][0-9]?)$/
    },
    ciudad: {
        el: document.getElementById("ciudad"),
        regex: /^[A-Za-zÀ-ÿ\s]{2,40}$/
    },
    telefono: {
        el: document.getElementById("telefono"),
        regex: /^[0-9]{7,10}$/
    },
    correo: {
        el: document.getElementById("correo"),
        regex: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
    },
    servicio: {
        el: document.getElementById("servicio"),
        regex: /^(?!\s*$).+/
    }
}

function validarCampo(campo) {
    const valor = campo.el.value.trim()
    const valido = campo.regex.test(valor)
    campo.el.classList.toggle("is-invalid", !valido)
    campo.el.classList.toggle("is-valid", valido)
    return valido
}

function llenarModal() {
    document.getElementById("mNombre").textContent = campos.nombre.el.value.trim()
    document.getElementById("mApellido").textContent = campos.apellido.el.value.trim()
    document.getElementById("mEdad").textContent = campos.edad.el.value.trim()
    document.getElementById("mCiudad").textContent = campos.ciudad.el.value.trim()
    document.getElementById("mTelefono").textContent = campos.telefono.el.value.trim()
    document.getElementById("mCorreo").textContent = campos.correo.el.value.trim()
    document.getElementById("mServicio").textContent = campos.servicio.el.value.trim()
}

Object.values(campos).forEach((campo) => {
    campo.el.addEventListener("input", () => validarCampo(campo))
    campo.el.addEventListener("blur", () => validarCampo(campo))
})

form.addEventListener("submit", (e) => {
    e.preventDefault()

    const resultados = Object.values(campos).map((campo) => validarCampo(campo))
    const todoValido = resultados.every(Boolean)

    if (!todoValido) {
        return
    }

    llenarModal()
    modal.show()
    form.reset()
    Object.values(campos).forEach((campo) => {
        campo.el.classList.remove("is-valid")
    })
})

document.getElementById("modoBtn").addEventListener("click", function () {
    document.body.classList.toggle("dark")
})

function modoOscuro() {
    if (!oscuro) {
        document.body.style.backgroundColor = "black";
        document.body.style.color = "white";
        document.getElementById("modoBtn").textContent = "Modo Claro";
        oscuro = true;
    } else {
        document.body.style.backgroundColor = "white";
        document.body.style.color = "black";
        document.getElementById("modoBtn").textContent = "Modo Oscuro";
        oscuro = false;
    }
}