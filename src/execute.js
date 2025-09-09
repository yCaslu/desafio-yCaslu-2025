import { AbrigoAnimais } from './abrigo-animais.js';

const abrigo = new AbrigoAnimais();
const resultado = abrigo.encontraPessoas(
  "BOLA, RATO, LASER",
  "CAIXA,NOVELO",
  "Rex, Mimi, Fofo, Zero, Bola, Bebe, Loco"
);

console.log(resultado);
