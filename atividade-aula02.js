console.log("\n== 1) Tipos primitivos ==");

const texto = "Olá mundo";
const numero = 10;
const verdadeiro = true;
const indefinido = undefined;
const vazio = null;
const grande = 12345678901234567890n;
const identificador = Symbol("id");

console.log(typeof texto); // string
console.log(typeof numero); // number
console.log(typeof verdadeiro); // boolean
console.log(typeof indefinido); // undefined
console.log(typeof vazio); // object (bug histórico do JS)
console.log(typeof grande); // bigint
console.log(typeof identificador); // symbol

console.log("\n== 2) BigInt e Symbol ==");

const numeroGrande = 999999999999999999999n;

console.log(numeroGrande); // 999999999999999999999n
console.log(typeof numeroGrande); // bigint
const id1 = Symbol("id");
const id2 = Symbol("id");

console.log(id1 === id2); // false
console.log(typeof id1); // symbol

console.log("\n== 3) Operadores matemáticos, lógicos e comparação ==");

console.log(5 + 3); // 8
console.log(10 * 2); // 20

console.log(true && false); // false
console.log(true || false); // trueconsole.log(10 > 5); // true

console.log(10 > 5); // true
console.log(5 < 3); // false

console.log(5 == "5"); // true
console.log(5 === "5"); // false

console.log("\n== 4) Concatenação e conversão dinâmica ==");

console.log(2 + "2"); // "22"
console.log(2 + (+"2")); // 4

console.log("Idade: " + 30); // "Idade: 30"

console.log("\n== 5) Escopo léxico e blocos {} ==");

{
    const dentro = "Estou dentro do bloco";
    console.log(dentro);// "Estou dentro do bloco"
}

const fora ="Estou fora";
{
    console.log(fora);// "Estou fora"
}

{
    const segredo = "só dentro do bloco";
    console.log(segredo);// só dentro
}
// console.log(segredo);// daria erro: segredo is not defined

if (true) {
    var vazou = " var vaza do bloco";
}

console.log(vazou);// var varabdo bloco


console.log("\n== 6) Shadowing com const ==");

const bloco = "valor original";
console.log(bloco); // valor original

if (true) {
  console.log(bloco); // valor original

  {
    const bloco = "outro valor";
    console.log(bloco); // outro valor
  }

  console.log(bloco); // valor original
}
console.log("\n== 7) Imutabilidade ==");

let palavra = "javascript";

palavra.toUpperCase();

console.log(palavra); // javascript

palavra = palavra.toUpperCase();

console.log(palavra); // JAVASCRIPT

console.log("\n== 8) Assincronismo com setTimeout ==");
console.log("setTimeout entra na fila e executa depois que o código atual termina.");

console.log("A");

setTimeout(() => {
  console.log("B"); // executa depois
}, 0);

console.log("C");

setTimeout(() => {
  console.log("Timeout 0ms"); // executa primeiro
}, 0);

setTimeout(() => {
  console.log("Timeout 100ms"); // executa depois
}, 100);
