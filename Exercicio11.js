class Animal {
  emitirSom() {
    return "Som";
  }
}

class Cachorro extends Animal {
  emitirSom() {
    return "Latido";
  }
}

console.log(new Cachorro().emitirSom());