class Biblioteca {
  constructor(){
    this.livros = [];
  }

  buscarPorAutor(nome){
    return this.livros.filter(
      livro => livro.autor === nome
    );
  }
}