const nome = "Emerson"
const altura = 1.79
const filhos = 1
const casado = true

const idade = function (dia, mes, ano) {
    const hoje = new Date();
    const nascimento = new Date(ano, mes - 1, dia);
    const miliSegundosPorAno = 31557600000
    return Math.floor((hoje - nascimento)/miliSegundosPorAno)
}

const hobbies = ['Futebol' , 'Corrida', 'Bike'];

// JavaScript Objet Notation (JSON)
const emerson = {
    nome: nome,
    altura: altura,
    filhos: filhos,
    casado: casado,
    idade: idade(11, 6, 1982),
    hobbies: hobbies 
}
console.log('Tipo Usuário:', typeof emerson);
console.log(`Tipo nome: ${typeof emerson.nome}`);
console.log(`Tipo altura: ${typeof emerson.altura}`);
console.log(`Tipo filhos: ${typeof emerson.filhos}`);
console.log(`Tipo casado: ${typeof emerson.casado}`);
console.log(`Tipo idade obj: ${typeof emerson.idade}`, 
    `Tipo idade ori: ${typeof idade}`);
console.log(`Tipo hobbies: ${typeof emerson.hobbies} 
    ${emerson.hobbies.constructor}`);


console.log('Usuário:', emerson);
console.log('Tipo:', emerson.constructor);

