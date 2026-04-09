// main.js — Punto de entrada

import Zoologico from "./clases/Zoologico.js";
import { crearCuenta, login, logout, obtenerUsuarioActual, verificarSesion } from "./services/authService.js";
import { obtenerAnimales, crearAnimal, eliminarAnimal, crearObjetoAnimal } from "./services/animalService.js";

// --- 1. USUARIOS ---
crearCuenta(1, "admin", "admin123", "administrador");
crearCuenta(2, "visitante", "visit123", "visitante");

const usuario = login("admin", "admin123");
console.log("Sesión activa logueada como:", obtenerUsuarioActual().username);

// --- 2. ANIMALES EN LOCALSTORAGE ---
crearAnimal({ id: 1, nombre: "León", especie: "Panthera leo", claseAnimal: "Mamífero", tipoPelaje: "corto" });
crearAnimal({ id: 2, nombre: "Águila Real", especie: "Aquila chrysaetos", claseAnimal: "Ave", tamañoPico: "grande" });
crearAnimal({ id: 3, nombre: "Cocodrilo", especie: "Crocodylus niloticus", claseAnimal: "Reptil", temperaturaCorporal: "variable" });

// --- 3. CREAR ZOOLÓGICO ---
const datosAnimales = obtenerAnimales();
const objetosAnimales = [];

for (let i = 0; i < datosAnimales.length; i++) {
    const objeto = crearObjetoAnimal(datosAnimales[i]);
    if (objeto !== null) objetosAnimales.push(objeto);
}

const miZoologico = new Zoologico("Zoológico Nacional", objetosAnimales);

// --- 4. USO DEL ZOOLÓGICO ---
console.log("\n--- Info del Zoo ---");
miZoologico.mostrarInfo();
miZoologico.listarAnimales();

const aguila = miZoologico.buscarAnimal(2);
if (aguila) aguila.volar();

eliminarAnimal(3);
miZoologico.eliminarAnimal(3);

// --- 5. LOGOUT ---
logout();

