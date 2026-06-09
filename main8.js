class Funcionario {
    constructor(nome, salario, cargo) {
        this.nome = nome;
        this.salario = salario;
        this.cargo = cargo;
    }
}

class Gerente extends Funcionario {
    constructor(nome, salario, cargo, bonus) {
        super(nome, salario, cargo);
        this.bonus = bonus;
        this.equipe = [];
    }

    adicionarMembro(func) {
        this.equipe.push(func);
    }

    calcularSalarioTotal() {
        return this.salario + this.bonus;
    }
}

const gerente = new Gerente("Carlos", 5000, "Gerente", 1500);
const f1 = new Funcionario("Ana", 2500, "Atendente");

gerente.adicionarMembro(f1);

console.log(gerente.equipe);
console.log(gerente.calcularSalarioTotal());