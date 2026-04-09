import Animal from "./Animal.js";

class Mamifero extends Animal {
    constructor(id, nombre, especie, tipoPelaje) {
        super(id, nombre, especie, "Mamífero");
        this.tipoPelaje = tipoPelaje;
    }

    emitirSonido() {
        console.log(`El ${this.nombre} está emitiendo un sonido`);
    }

    tipoMovimiento() {
        console.log(`El ${this.nombre} está moviéndose`);
    }

    mostrarInfo() {
        const infoBase = super.mostrarInfo();
        const infoCompleta = `${infoBase} | Tipo de pelaje: ${this.tipoPelaje}`;
        console.log(`Tipo de pelaje: ${this.tipoPelaje}`);
        return infoCompleta;
    }
}

export default Mamifero;