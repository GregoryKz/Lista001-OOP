class Conta {
  constructor(saldo){
    this.saldo = saldo;
  }
}

class ContaPoupanca extends Conta {
  aplicarJuros(){
    this.saldo *= 1.05;
  }
}