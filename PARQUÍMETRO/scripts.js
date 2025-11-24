class Parquimetro {
  constructor(valor) {
    this.valor = valor;
  }

  calcular() {
    if (this.valor < 1 || isNaN(this.valor)) {
      return "Valor insuficiente. Insira no mínimo R$ 1,00.";
    }

    let tempo = 0;
    let custo = 0;

    if (this.valor >= 1 && this.valor < 2) {
      tempo = 30;
      custo = 1;
    } else if (this.valor >= 2 && this.valor < 3) {
      tempo = 60;
      custo = 2;
    } else {
      tempo = 120;
      custo = 3;
    }

    const troco = (this.valor - custo).toFixed(2);

    return `
            Tempo: <strong>${tempo} minutos</strong><br>
            Troco: <strong>R$ ${troco}</strong>
        `;
  }
}

document.getElementById("btnCalcular").addEventListener("click", () => {
  const valor = parseFloat(document.getElementById("valor").value);
  const p = new Parquimetro(valor);

  document.getElementById("resultado").innerHTML = p.calcular();
});
