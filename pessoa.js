class Pessoa {
  constructor(nome, idade) {
    this.nome = nome;
    this.idade = idade;
  }

  apresentar() {
    console.log(`Olá, meu nome é ${this.nome} e tenho ${this.idade} anos.`);
  }
}

const pessoa1 = new Pessoa("Pyetro", 16);
const pessoa2 = new Pessoa("Ana luiza", 17);

pessoa1.apresentar();
pessoa2.apresentar();