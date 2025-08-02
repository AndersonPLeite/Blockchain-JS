Como essa blockchain garante segurança?

Este código demonstra os conceitos fundamentais de uma blockchain: blocos ligados por hashes, mineração com prova de trabalho, e verificação de integridade da cadeia.

Cada bloco tem o hash anterior: isso forma uma cadeia segura.

O uso do SHA-256 (função de hash segura) garante que se você mudar qualquer dado, o hash muda.

A prova de trabalho (mineração) torna a alteração da cadeia custosa.

npm install crypto-js


Executar -> node blockchain.js