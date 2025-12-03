// Primitivos não são objetos
const nome = 'Emerson';
const altura = 1.79;
const filhos = true;

console.log("Type nome: ", typeof nome)
console.log("Type altura: ", typeof altura)
console.log("Type filhos: ", typeof filhos)

// Métodos em variáveis primitivas
console.log('Nome em caixa alta', nome.toUpperCase())
console.log('Altura 1 casa decimal:', altura.toFixed(1))
console.log('Filhos em caixa alta', 
    filhos.toString().toUpperCase())

console.log('Vendo a coersão')
console.log('Tamanho nome:', nome.length)
console.log("Type nome: ", typeof nome)

String.prototype.meuObjeto = function(){
    console.log(this);
    return this;
}

const copiaDoNome = nome.meuObjeto();

console.log('Nome cópia:', copiaDoNome)
console.log('Tamanho cópia do nome:', copiaDoNome.length)
console.log("Type copiaDoNome:", typeof copiaDoNome)
console.log("Type nome:", typeof nome)
