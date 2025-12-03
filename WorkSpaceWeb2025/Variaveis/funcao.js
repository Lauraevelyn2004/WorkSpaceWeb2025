// O var faz hoiting de variáveis;

testeDeEscopo();

function testeDeEscopo(){
    const marca = "Fiat";
    let modelo = "Palio"
    var ano = 2015;

    if (false) {
        const marca2 = "Toyota";
        let modelo2 = "Corolla"
        var ano2 = 2020; 
    }

    console.log(marca, modelo, ano);
    console.log(ano2);
}