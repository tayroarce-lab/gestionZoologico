class Usuario {
    constructor(id, username, password, rol) {
        this.id = id;
        this.username = username;
        this.password = password;
        this.rol = rol;
    }

    iniciarSesion() {
        console.log(`El usuario ${this.username} ha iniciado sesión`);
    }

    cerrarSesion() {
        console.log(`El usuario ${this.username} ha cerrado sesión`);
    }

    mostrarInfo() {
        const info = `ID: ${this.id} | Username: ${this.username} | Rol: ${this.rol}`;
        console.log(info);
        return info;
    }

    getRol() {
        return this.rol;
    }
}

export default Usuario;