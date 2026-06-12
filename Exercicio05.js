class Produto {
  constructor(nome, preco) {
    this.nome = nome;
    this.preco = preco;
  }

  aplicarDesconto(porcentagem) {
    this.preco -= this.preco * (porcentagem / 100);
  }
}

const p = new Produto("Notebook",3000);
p.aplicarDesconto(10);

console.log(p);