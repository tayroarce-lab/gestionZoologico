class Animal {
    constructor(id, nombre, especie, claseAnimal) {
        this.id = id;
        this.nombre = nombre;
        this.especie = especie;
        this.claseAnimal = claseAnimal;
    }

    mostrarInfo() {
        const info = `ID: ${this.id} | Nombre: ${this.nombre} | Especie: ${this.especie} | Clase: ${this.claseAnimal}`;
        console.log(info);
        return info;
    }

    getNombre() {
        return this.nombre;
    }

    getEspecie() {
        return this.especie;
    }

    getClaseAnimal() {
        return this.claseAnimal;
    }
}

export default Animal;