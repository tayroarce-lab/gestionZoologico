// Manejo de lectura y guardado de usuarios en localStorage

const CLAVE_USUARIOS = "usuarios";

export function guardarUsuarios(usuarios) {
    localStorage.setItem(CLAVE_USUARIOS, JSON.stringify(usuarios));
}

// Lee y retorna todos los usuarios
export function obtenerUsuarios() {
    const datos = localStorage.getItem(CLAVE_USUARIOS);
    return datos ? JSON.parse(datos) : [];
}

// Busca un usuario por username
export function buscarUsuario(username) {
    return obtenerUsuarios().find(function(usuario) {
        return usuario.username === username;
    });
}

// Agrega un nuevo usuario a localStorage
export function registrarUsuario(usuario) {
    const usuarios = obtenerUsuarios();
    usuarios.push(usuario);
    guardarUsuarios(usuarios);
}

// Verifica las credenciales para login
export function validarCredenciales(username, password) {
    const usuario = buscarUsuario(username);
    if (usuario && usuario.password === password) {
        return usuario;
    }
    return null;
}
