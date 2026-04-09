import Animal from "./Animal.js";

class Reptil extends Animal {
    constructor(id, nombre, especie, temperaturaCorporal) {
        super(id, nombre, especie, "Reptil");
        this.temperaturaCorporal = temperaturaCorporal;
    }

    mostrarInfo() {
        const infoBase = super.mostrarInfo();
        const infoCompleta = `${infoBase} | Temperatura corporal: ${this.temperaturaCorporal}`;
        console.log(`Temperatura corporal: ${this.temperaturaCorporal}`);
        return infoCompleta;
    }

    emitirSonido() {
        console.log(`El ${this.nombre} está emitiendo un sonido`);
    }

    desplazarse() {
        console.log(`El ${this.nombre} se está desplazando arrastrándose`);
    }
}

export default Reptil;