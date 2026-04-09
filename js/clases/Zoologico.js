class Zoologico {
    constructor(nombre, animales = []) {
        this.nombre = nombre;
        this.animales = animales;
    }

    agregarAnimal(animal) {
        this.animales.push(animal);
    }

    eliminarAnimal(id) {
        this.animales = this.animales.filter(function(animal) {
            return animal.id !== id;
        });
    }

    listarAnimales() {
        this.animales.forEach(function(animal) {
            animal.mostrarInfo();
        });
    }

    buscarAnimal(id) {
        return this.animales.find(function(animal) {
            return animal.id === id;
        });
    }

    mostrarInfo() {
        console.log(`Nombre: ${this.nombre}`);
        console.log(`Cantidad de animales: ${this.animales.length}`);
    }
}

export default Zoologico;