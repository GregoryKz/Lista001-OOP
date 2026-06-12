class Conta {
  constructor(saldo){
    this.saldo = saldo;
  }

  transferir(valor,destino){
    if(valor <= this.saldo){
      this.saldo -= valor;
      destino.saldo += valor;
    }
  }
}