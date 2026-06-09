class Usuario {
    #senha;

    constructor(nome, senha) {
        this.nome = nome;
        this.#senha = senha;
    }

    autenticar(senha) {
        return senha === this.#senha;
    }

    alterarSenha(senhaAtual, novaSenha) {
        if (this.autenticar(senhaAtual)) {
            this.#senha = novaSenha;
            console.log("Senha alterada!");
        } else {
            console.log("Senha incorreta!");
        }
    }
}