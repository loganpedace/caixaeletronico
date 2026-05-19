// Definir classe contaBancaria

class ContaBancaria {
    //Propriedades
    #saldo;
    constructor(){
        this.#saldo = 0;
    }

    // Métodos
    depositar(valor){
        this.#saldo += valor;
    }

    sacar(valor){
        this.#saldo -= valor;
    }

    saldoDisponivel(valor){
        return valor <= this.#saldo;
    }

    get saldo(){
        return this.#saldo;
    }
}

// Definir classe CaixaEletronico

class CaixaEletronico {
    constructor(conta){
        this.conta = conta;
    }

    // Métodos

    depositar(){
        // Pegar o valor do depósito
        const valorDeposito = parseFloat(document.getElementById("valorDeposito").value);
        // Fazer o depósito na conta
        this.conta.depositar(valorDeposito);
        // Exibir o saldo atualizado
        this.mostrarSaldo(this.conta.saldo);
    }

    sacar(){
        // Pegar o valor do saque
        const valorSaque = parseFloat(document.getElementById("valorSaque").value);
        // Fazer o saque na conta
        if(this.conta.saldoDisponivel(valorSaque)){
            this.conta.sacar(valorSaque);
            this.mostrarSaldo(this.conta.saldo);
        }else{
            // Mostrar saldo insuficiente
            this.mostrarSaldo("Saldo insuficiente!");
        }
    }

    mostrarSaldo(saldo){
        document.getElementById("saldo").textContent = `Saldo: R$ ${saldo}`;
        document.getElementById("valorDeposito").value = ``;
        document.getElementById("valorSaque").value = ``;
    }
}

// Criar instâncias
const conta = new ContaBancaria();
const caixaEletronico = new CaixaEletronico(conta);