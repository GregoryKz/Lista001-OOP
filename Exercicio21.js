class Produto {
  constructor(nome,preco){
    this.nome = nome;
    this.preco = preco;
  }
}

class Carrinho {
  constructor(){
    this.produtos = [];
  }

  adicionarProduto(produto){
    this.produtos.push(produto);
  }

  calcularTotal(){
    return this.produtos.reduce(
      (s,p)=>s+p.preco,0
    );
  }
}