let entradaUm;
let entradaDois = undefined;
let resultado = null;

// console.log(`Igualdade null vs 
//     undefined ${entradaUm == null}`);

// console.log(`Identidade null vs 
//     undefined ${entradaUm === null}`);

// console.log(`Entrada 1 
//     ${entradaUm ? 'tem valor' : 'não tem valor'}`); 
// console.log(`Resultado 
//     ${resultado ? 'tem valor' : 'não tem valor'}`); 
// console.log(`Entrada 2 
//     ${entradaDois ? 'tem valor' : 'não tem valor'}`); 

// Operador 'Ternário'
// condicional ? true : false ;
// console.log(Math.random(), entradaUm ? 'true' : 'false');

// let teste = entradaDois ? console.log('true') : console.log('false') ;

// let soma;
// if (resultado > 10) {
//     soma = resultado + 1;
// } else {
//     soma = resultado - 1;
// }

// soma =  (resultado > 10) ?  resultado + 1 : resultado - 1 ;

// console.log(`Soma: ${soma}`);

let indefinido = undefined;
let nulo = null;
let dois = 2;
let soma;

soma = dois + indefinido;
console.log(`Soma in: '${soma}', Tipo soma '${typeof soma}'`);

soma = soma + 1;
console.log(`Soma in2: '${soma}', Tipo soma '${typeof soma}'`);

soma = dois + nulo;
console.log(`Soma nu: '${soma}', Tipo soma '${typeof soma}'`);
