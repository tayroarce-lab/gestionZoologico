// Guarda, lee animales del localStorage y convierte a clases.

import Mamifero from "../clases/Mamifero.js";
import Ave from "../clases/Ave.js";
import Reptil from "../clases/Reptil.js";

const CLAVE_ANIMALES = "animales";

export function guardarAnimales(animales) {
    localStorage.setItem(CLAVE_ANIMALES, JSON.stringify(animales));
}

// Retorna animales guardados o un array vacío
export function obtenerAnimales() {
    const datos = localStorage.getItem(CLAVE_ANIMALES);
    return datos ? JSON.parse(datos) : [];
}

export function obtenerAnimalPorId(id) {
    return obtenerAnimales().find(function(animal) {
        return animal.id === id;
    });
}

export function crearAnimal(animal) {
    const animales = obtenerAnimales();
    animales.push(animal);
    guardarAnimales(animales);
}

export function actualizarAnimal(id, datosNuevos) {
    const animales = obtenerAnimales();
    const posicion = animales.findIndex(function(animal) {
        return animal.id === id;
    });

    if (posicion === -1) return false;

    animales[posicion] = datosNuevos;
    guardarAnimales(animales);
    return true;
}

export function eliminarAnimal(id) {
    const animales = obtenerAnimales();
    const animalesFiltrados = animales.filter(function(animal) {
        return animal.id !== id;
    });
    guardarAnimales(animalesFiltrados);
}

// Retorna la instancia de clase correcta según los datos
export function crearObjetoAnimal(dataAnimal) {
    if (dataAnimal.claseAnimal === "Mamífero") {
        return new Mamifero(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.tipoPelaje);
    }
    if (dataAnimal.claseAnimal === "Ave") {
        return new Ave(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.tamañoPico);
    }
    if (dataAnimal.claseAnimal === "Reptil") {
        return new Reptil(dataAnimal.id, dataAnimal.nombre, dataAnimal.especie, dataAnimal.temperaturaCorporal);
    }
    return null;
}
