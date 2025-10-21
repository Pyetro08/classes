class CalculadoraSimples {
  somar(a, b) {
    return a + b;
  }

  subtrair(a, b) {
    return a - b;
  }

  multiplicar(a, b) {
    return a * b;
  }

  dividir(a, b) {
    if (b === 0) {
      return "Erro: divisão por zero!";
    }
    return a / b;
  }
}

const calc = new CalculadoraSimples();

console.log("Soma:", calc.somar(10, 5));
console.log("Subtração:", calc.subtrair(10, 5));
console.log("Multiplicação:", calc.multiplicar(10, 5));
console.log("Divisão:", calc.dividir(10, 5));
console.log("Divisão por zero:", calc.dividir(10, 0));