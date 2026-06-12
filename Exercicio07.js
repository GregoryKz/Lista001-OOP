class Temperatura {
  constructor(celsius) {
    this.celsius = celsius;
  }

  paraFahrenheit() {
    return (this.celsius * 9/5) + 32;
  }
}

console.log(new Temperatura(25).paraFahrenheit());