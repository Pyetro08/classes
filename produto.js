class Produto {
  constructor(nome, preco, estoque) {
    this.nome = nome;
    this.preco = preco;
    this.estoque = estoque;
  }

  comprar(qtd) {
    if (qtd > this.estoque) {
      console.log(`Estoque insuficiente para comprar ${qtd} unidades de ${this.nome}.`);
    } else {
      this.estoque -= qtd;
      console.log(`Compra realizada: ${qtd} unidade(s) de ${this.nome}.`);
    }
  }

  repor(qtd) {
    this.estoque += qtd;
    console.log(`Estoque de ${this.nome} reposto em ${qtd} unidade(s).`);
  }

  mostrar_estoque() {
    console.log(`Estoque atual de ${this.nome}: ${this.estoque}`);
  }
}

const produto1 = new Produto("Camisa", 50, 10);

produto1.mostrar_estoque(); 
produto1.comprar(3);        
produto1.mostrar_estoque();  
produto1.comprar(10);        
produto1.repor(5);           
produto1.mostrar_estoque();