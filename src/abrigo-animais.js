class AbrigoAnimais {
  constructor() {
    this.animais = {
      Rex: { tipo: "cão", brinquedos: ["RATO", "BOLA"] },
      Mimi: { tipo: "gato", brinquedos: ["BOLA", "LASER"] },
      Fofo: { tipo: "gato", brinquedos: ["BOLA", "RATO", "LASER"] },
      Zero: { tipo: "gato", brinquedos: ["RATO", "BOLA"] },
      Bola: { tipo: "cão", brinquedos: ["CAIXA", "NOVELO"] },
      Bebe: { tipo: "cão", brinquedos: ["LASER", "RATO", "BOLA"] },
      Loco: { tipo: "jabuti", brinquedos: ["SKATE", "RATO"], relaxado: true }
    };

    this.todosBrinquedos = new Set(
      Object.values(this.animais).flatMap(a => a.brinquedos)
    );
  }

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const p1 = brinquedosPessoa1.split(",").map(b => b.trim());
    const p2 = brinquedosPessoa2.split(",").map(b => b.trim());
    const ordem = ordemAnimais.split(",").map(a => a.trim());

    if (new Set(p1).size !== p1.length || new Set(p2).size !== p2.length) {
      return { erro: "Brinquedo inválido" };
    }
    if (
      p1.some(b => !this.todosBrinquedos.has(b)) ||
      p2.some(b => !this.todosBrinquedos.has(b))
    ) {
      return { erro: "Brinquedo inválido" };
    }

    if (new Set(ordem).size !== ordem.length) {
      return { erro: "Animal inválido" };
    }
    if (ordem.some(a => !this.animais[a])) {
      return { erro: "Animal inválido" };
    }

    const resultados = [];
    const adotadosPorPessoa = { 1: 0, 2: 0 };

    const subsequencia = (preferidos, lista, ignorarOrdem = false) => {
      if (ignorarOrdem) {
        return preferidos.every(b => lista.includes(b));
      }
      let i = 0;
      for (let b of lista) {
        if (b === preferidos[i]) i++;
        if (i === preferidos.length) return true;
      }
      return false;
    };

    for (let nome of ordem) {
      const animal = this.animais[nome];
      const pessoa1ok = subsequencia(
        animal.brinquedos,
        p1,
        animal.relaxado
      );
      const pessoa2ok = subsequencia(
        animal.brinquedos,
        p2,
        animal.relaxado
      );

      let destino = "abrigo";

      if (pessoa1ok && !pessoa2ok && adotadosPorPessoa[1] < 3) {
        destino = "pessoa 1";
        adotadosPorPessoa[1]++;
      } else if (!pessoa1ok && pessoa2ok && adotadosPorPessoa[2] < 3) {
        destino = "pessoa 2";
        adotadosPorPessoa[2]++;
      } else if (pessoa1ok && pessoa2ok) {
        destino = "abrigo";
      }

      resultados.push(`${nome} - ${destino}`);
    }

    if (resultados.find(r => r.startsWith("Loco"))) {
      const locoRes = resultados.find(r => r.startsWith("Loco"));
      const companheiros = resultados.filter(
        r => !r.startsWith("Loco") && !r.endsWith("abrigo")
      );
      if (companheiros.length === 0) {
        const idx = resultados.indexOf(locoRes);
        resultados[idx] = "Loco - abrigo";
      }
    }

    return { lista: resultados.sort(), erro: null };
  }
}

export { AbrigoAnimais as AbrigoAnimais };