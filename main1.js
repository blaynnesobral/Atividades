class Pessoa {
    constructor(nome, idade, email) {
        this.nome = nome;
        this.idade = idade;
        this.email = email;
    }

    apresentar() {
        console.log(`Olá, meu nome é ${this.nome}, tenho ${this.idade} anos e meu email é ${this.email}.`);
    }

    fazerAniversario() {
        this.idade++;
    }
}

const p1 = new Pessoa("João", 18, "joao@gmail.com");
p1.apresentar();
p1.fazerAniversario();
p1.apresentar();