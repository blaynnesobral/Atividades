class Livro {
    constructor(nome) {
        this.nome = nome;
    }

    toString() {
        return `Livro: ${this.nome}`;
    }
}

class Filme {
    constructor(nome) {
        this.nome = nome;
    }

    toString() {
        return `Filme: ${this.nome}`;
    }
}

class Musica {
    constructor(nome) {
        this.nome = nome;
    }

    toString() {
        return `Música: ${this.nome}`;
    }
}

const itens = [
    new Livro("Dom Casmurro"),
    new Filme("Avatar"),
    new Musica("Imagine")
];

itens.forEach(item => console.log(item.toString()));