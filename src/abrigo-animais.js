class AbrigoAnimais {

  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosValidos = ["RATO", "BOLA", "LASER", "CAIXA", "NOVELO", "SKATE"];
    const listaAnimais = {
      "Rex": { tipo: "cão", favoritos: ["RATO", "BOLA"] },
      "Mimi": { tipo: "gato", favoritos: ["BOLA", "LASER"] },
      "Fofo": { tipo: "gato", favoritos: ["BOLA", "RATO", "LASER"] },
      "Zero": { tipo: "gato", favoritos: ["RATO", "BOLA"] },
      "Bola": { tipo: "cão", favoritos: ["CAIXA", "NOVELO"] },
      "Bebe": { tipo: "cão", favoritos: ["LASER", "RATO", "BOLA"] },
      "Loco": { tipo: "jabuti", favoritos: ["SKATE", "RATO"] },
    };


    const p1 = brinquedosPessoa1.split(",").map(b => b.trim().toUpperCase());
    const p2 = brinquedosPessoa2.split(",").map(b => b.trim().toUpperCase());
    const ordem = ordemAnimais.split(",").map(a => a.trim());

    const todosBrinquedos = [...p1, ...p2];
    const brinquedoSet = new Set(todosBrinquedos);
    if (brinquedoSet.size !== todosBrinquedos.length || ![...brinquedoSet].every(b => brinquedosValidos.includes(b))) {
      return "Brinquedo inválido";
    }

  
    const animalSet = new Set(ordem);
    if (animalSet.size !== ordem.length || !ordem.every(a => listaAnimais.hasOwnProperty(a))) {
      return "Animal inválido";
    }

    let contadorP1 = 0;
    let contadorP2 = 0;
    let adotados = {};
    let totalAdotados = [];

    
    function contemEmOrdem(favoritos, lista) {
      let idx = 0;
      for (let i = 0; i < lista.length && idx < favoritos.length; i++) {
        if (lista[i] === favoritos[idx]) {
          idx++;
        }
      }
      return idx === favoritos.length;
    }

    
    function contemTodos(favoritos, lista) {
      return favoritos.every(f => lista.includes(f));
    }

    
    for (let nome of ordem) {
      const animal = listaAnimais[nome];
      let pessoa1Serve = false;
      let pessoa2Serve = false;

      if (nome === "Loco") {
        
        pessoa1Serve = contemTodos(animal.favoritos, p1);
        pessoa2Serve = contemTodos(animal.favoritos, p2);
      } else if (animal.tipo === "gato") {
       
        pessoa1Serve = contemEmOrdem(animal.favoritos, p1);
        pessoa2Serve = contemEmOrdem(animal.favoritos, p2);
      } else {
        pessoa1Serve = contemEmOrdem(animal.favoritos, p1);
        pessoa2Serve = contemEmOrdem(animal.favoritos, p2);
      }

      let destino = "abrigo";

      if (pessoa1Serve && !pessoa2Serve && contadorP1 < 3) {
        destino = "pessoa 1";
        contadorP1++;
      } else if (!pessoa1Serve && pessoa2Serve && contadorP2 < 3) {
        destino = "pessoa 2";
        contadorP2++;
      } else if (pessoa1Serve && pessoa2Serve) {
        destino = "abrigo";
      }

      adotados[nome] = destino;
      if (destino === "pessoa 1" || destino === "pessoa 2") {
        totalAdotados.push(nome);
      }
    }

    if (adotados["Loco"] === "pessoa 1" && totalAdotados.length === 1) {
      adotados["Loco"] = "abrigo";
      contadorP1--;
    }
    if (adotados["Loco"] === "pessoa 2" && totalAdotados.length === 1) {
      adotados["Loco"] = "abrigo";
      contadorP2--;
    }

    const nomesAnimaisOrdenados = Object.keys(adotados).sort();
    return nomesAnimaisOrdenados.map(nome => `${nome} - ${adotados[nome]}`);
  }
}

export { AbrigoAnimais as AbrigoAnimais };
