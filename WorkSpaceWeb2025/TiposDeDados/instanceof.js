const local = new String("Sacolão center");
const frutas = ["Melância", "Abacaxi", "Laranja"];
const nome = String("Emerson");
const idade = 43;

console.log(typeof local);
console.log("local é String?: ", local instanceof String);
console.log("local é Object?: ", local instanceof String);

console.log(typeof frutas);
console.log("frutas é Vetor?", frutas instanceof Array);
console.log("frutas é Objeto?", frutas instanceof Object);

if (local instanceof Array) {
    console.log("é seguro usar local como String");
}

console.log('Literais')
console.log("Tipo nome?", typeof nome)
console.log("nome é String?", nome instanceof String);
console.log("Tipo idade?", typeof idade)
console.log("idade é Number?", idade instanceof Number);

console.log('Propriedade "constructor"')
console.log("Tipo nome?", typeof nome)
console.log('nome é String:', nome.constructor == String)
