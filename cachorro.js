class Cachorro {
  constructor(nome, raca) {
    this.nome = nome;
    this.raca = raca;
  }

  latir() {
    console.log(`Au au! Eu sou o ${this.nome}, da raça ${this.raca}.`);
  }
}

const cachorro1 = new Cachorro("boriz", "Pastor Alemão");
const cachorro2 = new Cachorro("sasha", "Poodle");
const cachorro3 = new Cachorro("Thor", "Labrador");

cachorro1.latir();
cachorro2.latir();
cachorro3.latir();