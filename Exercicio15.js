class Veiculo {
  mover(){
    console.log("Movendo...");
  }
}

class Aviao extends Veiculo {
  mover(){
    console.log("Voando...");
  }
}

class Carro extends Veiculo {
  mover(){
    console.log("Dirigindo...");
  }
}