class Funcionario {
  calcularSalario(){
    return 2000;
  }
}

class Vendedor extends Funcionario {
  calcularSalario(){
    return 2000 + 500;
  }
}

class Diretor extends Funcionario {
  calcularSalario(){
    return 2000 + 1000;
  }
}