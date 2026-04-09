import Animal from "./Animal.js";

class Ave extends Animal {
    constructor(id, nombre, especie, tamañoPico) {
        super(id, nombre, especie, "Ave");
        this.tamañoPico = tamañoPico;
    }

    mostrarInfo() {
        const infoBase = super.mostrarInfo();
        const infoCompleta = `${infoBase} | Tamaño del pico: ${this.tamañoPico}`;
        console.log(`Tamaño del pico: ${this.tamañoPico}`);
        return infoCompleta;
    }

    emitirSonido() {
        console.log(`El ${this.nombre} está emitiendo un sonido`);
    }

    volar() {
        console.log(`El ${this.nombre} está volando`);
    }
}

export default Ave;