function brasil(){
    console.log('Função de callback executou.')
}

function f4() { 
    setTimeout(brasil, 10000);
    console.log('Função 4 executou.');
}

function f3() {
    console.log('Função 3 executou.');
    f4();
}

function f2() {
    console.log('Função 2 executou.');
    f3();
}

function f1(){
    console.log('Função 1 executou.');
    f2();
}
// Chama f1()
f1();

console.log('Script finalizou.')
    