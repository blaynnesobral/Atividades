class Pilha {
    #itens;

    constructor() {
        this.#itens = [];
    }

    empilhar(item) {
        this.#itens.push(item);
    }

    desempilhar() {
        if (this.estaVazia()) {
            return "Pilha vazia";
        }
        return this.#itens.pop();
    }

    topo() {
        if (this.estaVazia()) {
            return "Pilha vazia";
        }
        return this.#itens[this.#itens.length - 1];
    }

    estaVazia() {
        return this.#itens.length === 0;
    }

    get tamanho() {
        return this.#itens.length;
    }
}

const pilha = new Pilha();
pilha.empilhar(10);
pilha.empilhar(20);
console.log(pilha.topo());
console.log(pilha.desempilhar());
console.log(pilha.tamanho);