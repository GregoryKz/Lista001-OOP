class Contador {
  constructor() {
    this.valor = 0;
  }

  incrementar() {
    this.valor++;
  }

  decrementar() {
    this.valor--;
  }
}

const c = new Contador();
c.incrementar();
c.incrementar();

console.log(c.valor);