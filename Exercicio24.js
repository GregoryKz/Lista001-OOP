class Empresa {
  constructor(){
    this.veiculos = [];
  }

  listarManutencao(){
    return this.veiculos.filter(
      v => v.manutencao
    );
  }
}