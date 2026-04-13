import { login, logout, obtenerUsuarioActual, verificarSesion, crearCuenta } from "./services/authService.js";
import { obtenerAnimales, crearAnimal, actualizarAnimal, eliminarAnimal, crearObjetoAnimal } from "./services/animalService.js";

// --- Crear cuentas de prueba por si se borró el localStorage ---
crearCuenta(1, "admin", "admin123", "administrador");
crearCuenta(2, "visitante", "visit123", "visitante");

// --- 1. CAPTURAR ELEMENTOS DEL DOM ---
const loginContainer = document.getElementById("login-container");
const zooContainer = document.getElementById("zoo-container");
const adminPanel = document.getElementById("adminPanel");

const inputUsername = document.getElementById("username");
const inputPassword = document.getElementById("password");
const btnLogin = document.getElementById("btnLogin");
const errorLogin = document.getElementById("errorLogin");

const userInfo = document.getElementById("userInfo");
const btnLogout = document.getElementById("btnLogout");

const listaAnimales = document.getElementById("listaAnimales");

// Formulario de animales
const animalForm = document.getElementById("animalForm");
const animalId = document.getElementById("animalId");
const animalNombre = document.getElementById("animalNombre");
const animalEspecie = document.getElementById("animalEspecie");
const animalClase = document.getElementById("animalClase");
const extraInputValue = document.getElementById("extraInputValue");
const formTitle = document.getElementById("formTitle");
const btnCancelarEdicion = document.getElementById("btnCancelarEdicion");

// --- 2. FUNCIONES DE INTERFAZ ---

function mostrarPanelCorrecto() {
    if (verificarSesion()) {
        const usuario = obtenerUsuarioActual();
        loginContainer.style.display = "none";
        zooContainer.style.display = "block";
        userInfo.innerText = usuario.username + " (" + usuario.rol + ")";
        
        if (usuario.rol === "administrador") {
            adminPanel.style.display = "block";
        } else {
            adminPanel.style.display = "none";
        }
        
        renderizarAnimales();
    } else {
        loginContainer.style.display = "block";
        zooContainer.style.display = "none";
        adminPanel.style.display = "none";
    }
}

function renderizarAnimales() {
    listaAnimales.innerHTML = "";
    const animales = obtenerAnimales();
    const usuario = obtenerUsuarioActual();
    
    if (animales.length === 0) {
        listaAnimales.innerHTML = "<p>El zoológico está vacío en este momento.</p>";
        return;
    }

    animales.forEach(dataAnimal => {
        // Utilizamos polimorfismo instanciando la clase correspondiente
        const objAnimal = crearObjetoAnimal(dataAnimal);
        if (!objAnimal) return;

        let extraData = "";
        let sonidoTexto = "";
        
        if (dataAnimal.claseAnimal === "Mamífero") {
            extraData = `Pelaje: ${objAnimal.tipoPelaje}`;
        } else if (dataAnimal.claseAnimal === "Ave") {
            extraData = `Tamaño Pico: ${objAnimal.tamañoPico}`;
        } else if (dataAnimal.claseAnimal === "Reptil") {
            extraData = `Temp Corporal: ${objAnimal.temperaturaCorporal}`;
        }

        const card = document.createElement("div");
        card.className = "animal-card";
        
        card.innerHTML = `
            <div>
                <strong>${objAnimal.getNombre()}</strong> (${objAnimal.getEspecie()})
                <span class="badge badge-${dataAnimal.claseAnimal.toLowerCase().replace("í", "i")}">${objAnimal.getClaseAnimal()}</span>
                <p>${extraData}</p>
            </div>
        `;

        if (usuario && usuario.rol === "administrador") {
            const actions = document.createElement("div");
            actions.className = "actions";
            
            const btnEdit = document.createElement("button");
            btnEdit.className = "btn btn-info btn-sm";
            btnEdit.innerText = "Editar";
            btnEdit.onclick = () => cargarDatosEdicion(dataAnimal);
            
            const btnDelete = document.createElement("button");
            btnDelete.className = "btn btn-danger btn-sm";
            btnDelete.innerText = "Eliminar";
            btnDelete.onclick = () => borrarAnimal(dataAnimal.id);
            
            actions.appendChild(btnEdit);
            actions.appendChild(btnDelete);
            card.appendChild(actions);
        }
        
        listaAnimales.appendChild(card);
    });
}

// --- 3. LOGICA FORMULARIO ---

animalClase.addEventListener("change", (e) => {
    actualizarCampoExtra(e.target.value);
});

function actualizarCampoExtra(clase) {
    if (clase === "Mamífero") {
        extraInputValue.style.display = "block";
        extraInputValue.placeholder = "Tipo de Pelaje";
    } else if (clase === "Ave") {
        extraInputValue.style.display = "block";
        extraInputValue.placeholder = "Tamaño del Pico (ej. Grande, Pequeño)";
    } else if (clase === "Reptil") {
        extraInputValue.style.display = "block";
        extraInputValue.placeholder = "Temperatura Corporal";
    } else {
        extraInputValue.style.display = "none";
        extraInputValue.value = "";
    }
}

animalForm.addEventListener("submit", (e) => {
    e.preventDefault();
    
    const id = animalId.value || Date.now(); // Generar ID si es nuevo
    const nombre = animalNombre.value;
    const especie = animalEspecie.value;
    const clase = animalClase.value;
    const extra = extraInputValue.value;

    const dataAnimal = {
        id: id,
        nombre: nombre,
        especie: especie,
        claseAnimal: clase
    };

    if (clase === "Mamífero") dataAnimal.tipoPelaje = extra;
    if (clase === "Ave") dataAnimal.tamañoPico = extra;
    if (clase === "Reptil") dataAnimal.temperaturaCorporal = extra;

    if (animalId.value) {
        actualizarAnimal(id, dataAnimal);
    } else {
        // Valida que el objeto pueda ser instanciado como clase
        const objetoReal = crearObjetoAnimal(dataAnimal);
        if (objetoReal) {
            crearAnimal(dataAnimal);
        }
    }

    limpiarFormulario();
    renderizarAnimales();
});

function cargarDatosEdicion(animal) {
    animalId.value = animal.id;
    animalNombre.value = animal.nombre;
    animalEspecie.value = animal.especie;
    animalClase.value = animal.claseAnimal;
    actualizarCampoExtra(animal.claseAnimal);
    
    if (animal.claseAnimal === "Mamífero") extraInputValue.value = animal.tipoPelaje;
    if (animal.claseAnimal === "Ave") extraInputValue.value = animal.tamañoPico;
    if (animal.claseAnimal === "Reptil") extraInputValue.value = animal.temperaturaCorporal;
    
    formTitle.innerText = "Editar Animal";
    btnCancelarEdicion.style.display = "inline-block";
}

function borrarAnimal(id) {
    if(confirm("¿Estás seguro de eliminar este animal?")) {
        eliminarAnimal(id);
        renderizarAnimales();
    }
}

function limpiarFormulario() {
    animalForm.reset();
    animalId.value = "";
    extraInputValue.style.display = "none";
    formTitle.innerText = "Agregar Animal";
    btnCancelarEdicion.style.display = "none";
}

btnCancelarEdicion.addEventListener("click", limpiarFormulario);

// --- 4. EVENTOS (CLICS) ---

btnLogin.addEventListener("click", function() {
    const usuarioTexto = inputUsername.value;
    const passwordTexto = inputPassword.value;
    
    const usuarioLogueado = login(usuarioTexto, passwordTexto);
    
    if (usuarioLogueado) {
        errorLogin.style.display = "none";
        inputUsername.value = "";
        inputPassword.value = "";
        mostrarPanelCorrecto();
    } else {
        errorLogin.style.display = "block";
    }
});

btnLogout.addEventListener("click", function() {
    logout();
    limpiarFormulario();
    mostrarPanelCorrecto();
});

// --- 5. ARRANQUE INICIAL ---
mostrarPanelCorrecto();
