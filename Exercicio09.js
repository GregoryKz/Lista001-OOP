class Filme {
  constructor(titulo, anoLancamento) {
    this.titulo = titulo;
    this.anoLancamento = anoLancamento;
  }

  temMaisDe10Anos() {
    return new Date().getFullYear() - this.anoLancamento > 10;
  }
}

console.log(
  new Filme("Avatar",2009).temMaisDe10Anos()
);