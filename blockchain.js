// Este código demonstra os conceitos fundamentais de uma blockchain: blocos ligados por hashes, mineração com prova de trabalho, e verificação de integridade da cadeia.
// Cada bloco tem o hash anterior: isso forma uma cadeia segura.
const SHA256 = require('crypto-js/sha256');
// Importa a função SHA256 da biblioteca crypto-js para criar hashes criptográficos

//Define a classe Bloco e seu construtor que recebe: índice, timestamp, dados e hash do bloco anterior
class Bloco {
  constructor(index, timestamp, dados, hashAnterior = '') {
    this.index = index;
    this.timestamp = timestamp;
    this.dados = dados;
    this.hashAnterior = hashAnterior;
    this.hash = this.calcularHash();
    this.nonce = 0;
  }

// index: posição do bloco na cadeia
// timestamp: momento da criação
// dados: informações armazenadas no bloco
// hashAnterior: hash do bloco anterior (para criar a ligação)
// hash: hash do bloco atual (calculado automaticamente)
// nonce: número usado na mineração (inicia em 0)


// Método para calcular o hash do bloco usando SHA256
  calcularHash() {
    return SHA256(this.index + this.hashAnterior + this.timestamp + JSON.stringify(this.dados) + this.nonce).toString();
  }

// Implementa a mineração (Proof of Work):
// Continua incrementando o nonce até que o hash comece com o número de zeros especificado pela dificuldade
// Recalcula o hash a cada tentativa
// Exibe o hash quando a mineração é concluída
    



  minerarBloco(dificuldade) {
    while (this.hash.substring(0, dificuldade) !== Array(dificuldade + 1).join("0")) {
      this.nonce++;
      this.hash = this.calcularHash();
    }

    console.log(`Bloco minerado: ${this.hash}`);
  }
}

class Blockchain {
  constructor() {
    this.cadeia = [this.criarBlocoGenesis()];
    this.dificuldade = 2;
  }
// Define a classe Blockchain com:
// cadeia: array que contém todos os blocos, iniciando com o bloco gênesis
// dificuldade: número de zeros que o hash deve começar (controla a dificuldade da mineração)

  criarBlocoGenesis() {
    return new Bloco(0, new Date().toISOString(), "Bloco Gênesis", "0");
  }
// Cria o primeiro bloco da cadeia (bloco gênesis) com índice 0 e hash anterior "0"
  
getUltimoBloco() {
    return this.cadeia[this.cadeia.length - 1];
  }
//Retorna o último bloco da cadeia

  adicionarBloco(novoBloco) {
    novoBloco.hashAnterior = this.getUltimoBloco().hash;
    novoBloco.minerarBloco(this.dificuldade);
    this.cadeia.push(novoBloco);
  }
// Adiciona um novo bloco à cadeia:
// Define o hash anterior como o hash do último bloco
// Inicia a mineração do bloco
// Adiciona o bloco minerado à cadeia
  
verificarIntegridade() {
    for (let i = 1; i < this.cadeia.length; i++) {
      const blocoAtual = this.cadeia[i];
      const blocoAnterior = this.cadeia[i - 1];

      if (blocoAtual.hash !== blocoAtual.calcularHash()) return false;
      if (blocoAtual.hashAnterior !== blocoAnterior.hash) return false;
    }
    return true;
  }
}
// Verifica se a blockchain é válida:
// Percorre todos os blocos (exceto o gênesis)
// Verifica se o hash de cada bloco está correto
// Verifica se o hash anterior de cada bloco corresponde ao hash do bloco anterior
// Retorna false se encontrar alguma inconsistência

let minhaBlockchain = new Blockchain();

console.log('Adicionando bloco 1...');
minhaBlockchain.adicionarBloco(new Bloco(1, new Date().toISOString(), { valor: 100 }));

console.log('Adicionando bloco 2...');
minhaBlockchain.adicionarBloco(new Bloco(2, new Date().toISOString(), { valor: 200 }));

console.log(JSON.stringify(minhaBlockchain, null, 2));
console.log("A cadeia é válida? " + minhaBlockchain.verificarIntegridade());
