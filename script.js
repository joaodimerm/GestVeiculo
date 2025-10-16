// Classe base: Veiculo
class Veiculo {
    constructor(marca, modelo, ano) {
        this.marca = marca;
        this.modelo = modelo;
        this.ano = ano;
        this.capacidade_base = 4; 
    }

    calcularCapacidadeTotal() {
        return this.capacidade_base;
    }

    getTipo() {
        return "Veículo";
    }

    getDescricao() {
        return `${this.marca} ${this.modelo} (${this.ano})`;
    }
}

// Subclasse: Carro
class Carro extends Veiculo {
    constructor(marca, modelo, ano) {
        super(marca, modelo, ano);
        this.capacidade_base = 5;
    }

    calcularCapacidadeTotal() {
        return this.capacidade_base;
    }

    getTipo() {
        return "Carro";
    }
}

// Subclasse: Onibus
class Onibus extends Veiculo {
    constructor(marca, modelo, ano, lugaresEmPe) {
        super(marca, modelo, ano);
        this.lugaresEmPe = lugaresEmPe;
        this.capacidade_base = 30;
    }

    calcularCapacidadeTotal() {
        return this.capacidade_base + this.lugaresEmPe;
    }

    getTipo() {
        return "Ônibus";
    }

    getLugaresSentados() {
        return this.capacidade_base;
    }

    getLugaresEmPe() {
        return this.lugaresEmPe;
    }
}

// Subclasse: Moto
class Moto extends Veiculo {
    constructor(marca, modelo, ano) {
        super(marca, modelo, ano);
        this.capacidade_base = 2;
    }

    calcularCapacidadeTotal() {
        return this.capacidade_base;
    }

    getTipo() {
        return "Moto";
    }
}

// Bloco principal
const listaVeiculos = [];

// Veículos criados
const carro1 = new Carro("Toyota", "Corolla", 2020);
const carro2 = new Carro("Honda", "Civic", 2022);
const onibus1 = new Onibus("Mercedes Benz", "O-500", 2018, 15);
const moto1 = new Moto("Yamaha", "MT-03", 2023);

// Adiciona à lista
listaVeiculos.push(carro1, carro2, onibus1, moto1);

// Itera e imprime as informações
for (const v of listaVeiculos) {
    console.log(`Veículo: ${v.getDescricao()}`);
    console.log(`Tipo: ${v.getTipo()}`);

    if (v instanceof Onibus) {
        console.log(`Capacidade Total de Passageiros: ${v.calcularCapacidadeTotal()} (${v.getLugaresSentados()} sentados + ${v.getLugaresEmPe()} em pé)`);
    } else {
        console.log(`Capacidade Total de Passageiros: ${v.calcularCapacidadeTotal()}`);
    }

    console.log(); // linha em branco
}
