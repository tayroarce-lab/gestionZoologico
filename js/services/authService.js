// Lógica de sesión (login, logout, validaciones)

import Usuario from "../clases/Usuario.js";
import { buscarUsuario, registrarUsuario, validarCredenciales } from "./usuarioService.js";

const CLAVE_SESION = "sesionActual";

// Crea cuenta verificando que no exista el username
export function crearCuenta(id, username, password, rol) {
    if (buscarUsuario(username)) return null;

    const nuevoUsuario = new Usuario(id, username, password, rol);
    registrarUsuario({
        id: nuevoUsuario.id,
        username: nuevoUsuario.username,
        password: nuevoUsuario.password,
        rol: nuevoUsuario.rol
    });

    return nuevoUsuario;
}

// Verifica e inicia la sesión
export function login(username, password) {
    const usuario = validarCredenciales(username, password);
    if (!usuario) return null;

    localStorage.setItem(CLAVE_SESION, JSON.stringify(usuario));
    return usuario;
}

// Cierra la sesión
export function logout() {
    localStorage.removeItem(CLAVE_SESION);
}

// Obtiene el usuario en sesión
export function obtenerUsuarioActual() {
    const datos = localStorage.getItem(CLAVE_SESION);
    return datos ? JSON.parse(datos) : null;
}

export function verificarSesion() {
    return obtenerUsuarioActual() !== null;
}
