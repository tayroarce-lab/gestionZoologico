import { login, logout, obtenerUsuarioActual, verificarSesion, crearCuenta } from "./services/authService.js";

// --- Crear cuentas de prueba por si se borró el localStorage ---
crearCuenta(1, "admin", "admin123", "administrador");
crearCuenta(2, "visitante", "visit123", "visitante");

// --- 1. CAPTURAR ELEMENTOS DEL DOM ---
// Contenedores principales
const loginContainer = document.getElementById("login-container");
const zooContainer = document.getElementById("zoo-container");
const adminPanel = document.getElementById("adminPanel");

// Elementos del Login
const inputUsername = document.getElementById("username");
const inputPassword = document.getElementById("password");
const btnLogin = document.getElementById("btnLogin");
const errorLogin = document.getElementById("errorLogin");

// Elementos del Panel del Zoo
const userInfo = document.getElementById("userInfo");
const btnLogout = document.getElementById("btnLogout");


// --- 2. FUNCIONES DE INTERFAZ ---

function mostrarPanelCorrecto() {
    // Revisamos si hay sesión para saber qué mostrar
    if (verificarSesion()) {
        const usuario = obtenerUsuarioActual();
        
        // Ocultar login, mostrar zoo
        loginContainer.style.display = "none";
        zooContainer.style.display = "block";
        
        // Poner el nombre del usuario en el texto
        userInfo.innerText = usuario.username;
        
        // ¡LA MAGIA DE LOS ROLES!
        if (usuario.rol === "administrador") {
            adminPanel.style.display = "block"; // Se muestra a los admins
        } else {
            adminPanel.style.display = "none";  // Se oculta a los visitantes
        }
    } else {
        // No hay sesión: mostrar login, ocultar zoo
        loginContainer.style.display = "block";
        zooContainer.style.display = "none";
        adminPanel.style.display = "none";
    }
}


// --- 3. EVENTOS (CLICS) ---

// Evento para iniciar sesión
btnLogin.addEventListener("click", function() {
    const usuarioTexto = inputUsername.value;
    const passwordTexto = inputPassword.value;
    
    // Intentamos hacer login
    const usuarioLogueado = login(usuarioTexto, passwordTexto);
    
    if (usuarioLogueado) {
        // Login correcto: escondemos error y actualizamos pantalla
        errorLogin.style.display = "none";
        mostrarPanelCorrecto();
    } else {
        // Login fallido: mostramos el error
        errorLogin.style.display = "block";
    }
});

// Evento para cerrar sesión
btnLogout.addEventListener("click", function() {
    logout();
    
    // Limpiamos los campos para cuando vuelvan al login
    inputUsername.value = "";
    inputPassword.value = "";
    
    // Actualizamos la pantalla (esto lo mandará al login)
    mostrarPanelCorrecto();
});


// --- 4. ARRANQUE INICIAL ---
// Al recargar la página, miramos qué pantalla mostrar
mostrarPanelCorrecto();
