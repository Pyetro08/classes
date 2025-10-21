class Carro {
  constructor(modelo) {
    this.modelo = modelo;
    this.velocidade = 0; 
  }

  acelerar() {
    this.velocidade += 10;
  }

  frear() {
    this.velocidade -= 10;
    if (this.velocidade < 0) {
      this.velocidade = 0;
    }
  }

  mostrar_velocidade() {
    console.log(`${this.modelo} está a ${this.velocidade} km/h`);
  }
}

const carro1 = new Carro("Fusca");

carro1.mostrar_velocidade();
carro1.acelerar();
carro1.mostrar_velocidade(); 
carro1.frear();
carro1.mostrar_velocidade(); 
carro1.frear();
carro1.frear(); 
carro1.mostrar_velocidade(); 