class ContaBancaria {
    #saldo;

    constructor(saldoInicial = 0) {
        this.#saldo = saldoInicial;
    }

    depositar(valor) {
        if (valor > 0) {
            this.#saldo += valor;
        }
    }

    sacar(valor) {
        if (valor <= this.#saldo) {
            this.#saldo -= valor;
            console.log(`Saque realizado: R$${valor}`);
        } else {
            console.log("Saldo insuficiente.");
        }
    }

    getSaldo() {
        return this.#saldo;
    }

    static converterParaDolarCanadense(valorReal) {
        const cotacao = 0.25; // exemplo
        return valorReal * cotacao;
    }
}

const conta = new ContaBancaria(1000);

conta.depositar(500);
conta.sacar(300);

console.log("Saldo:", conta.getSaldo());

console.log(
    "CAD:",
    ContaBancaria.converterParaDolarCanadense(100)
);