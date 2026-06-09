class Pagamento {
    constructor(valor) {
        this.valor = valor;
    }

    processar() {
        throw new Error("Método deve ser implementado");
    }
}

class CartaoCredito extends Pagamento {
    processar() {
        console.log(`Pagamento de R$${this.valor} no cartão.`);
    }
}

class Pix extends Pagamento {
    processar() {
        console.log(`Pagamento de R$${this.valor} via PIX.`);
    }
}

class Boleto extends Pagamento {
    processar() {
        console.log(`Pagamento de R$${this.valor} por boleto.`);
    }
}

function processarTodos(pagamentos) {
    pagamentos.forEach(p => p.processar());
}

const pagamentos = [
    new CartaoCredito(100),
    new Pix(50),
    new Boleto(80)
];

processarTodos(pagamentos);