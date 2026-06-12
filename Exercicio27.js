class Agenda {
  constructor(){
    this.contatos = [];
  }

  excluir(nome){
    this.contatos =
      this.contatos.filter(
        c => c.nome !== nome
      );
  }
}