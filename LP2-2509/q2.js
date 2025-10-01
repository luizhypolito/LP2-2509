let pokemonsNome = [

    { nome: "Charizard" },
    { nome: "Pikachu" },
    { nome: "Bubassauro" },
]

let pokemonsTipo = [

    { tipo: "Normal" },
    { tipo: "Raro" },
    { tipo: "Lendário" },
]

let arma = [

    { tipo: "Normal" },
    { tipo: "Raro" }

]



function gerar() {

    let numPokemon = Math.floor(Math.random() * 2);
    let pokemonSelect = pokemonsNome[numPokemon];

    let numTipo = Math.floor(Math.random() * 2);
    let pokemontipoSelect = pokemonsTipo[numTipo];

    alert(`Nome do Pokemon: ${pokemonSelect.nome}
    Tipo do Pokemon: ${pokemontipoSelect.tipo}`)

    let armaTipo = Math.floor(Math.random() * 1);
    let armaSelect = arma[armaTipo];

    let pokemonINFO = {

        nome: pokemonSelect,
        tipo: pokemontipoSelect

    }


    menu()

}

function taxacaptura() {

    let taxacapturan = 0;
    let taxacapturar = 80;
    let taxacaptural = 40;
    let taxacapturaf = 20;

    if (pokemontipoSelect == 0 && armaSelect == 0) {

        taxacapturaf = taxacapturan * 1.0

    }

    if (pokemontipoSelect == 1 && armaSelect == 0) {

        taxacapturaf = taxacapturar * 1.0

    }

    if (pokemontipoSelect == 2 && armaSelect == 0) {

        taxacapturaf = taxacaptural * 0.8

    }

    if (pokemontipoSelect == 0 && armaSelect == 1) {

        taxacapturaf = taxacapturan * 2.0

    }

    if (pokemontipoSelect == 1 && armaSelect == 1) {

        taxacapturaf = taxacapturar * 2.0

    }

    if (pokemontipoSelect == 2 && armaSelect == 1) {

        taxacapturaf = taxacaptural * 1.2

    }



    alert(`- Taxa de Captura desse Pokemon -
        ${taxacapturaf}`)



}

function hitorico() {

    let I

    let livroesc = prompt(`Qual livro deseja ver as informações? `)
    livroescolhido = livros.find(I => I.nome === livroesc)

    if (livroescolhido) {

        alert(`- DADOS DO LIVRO - \n Nome : ${livroescolhido.nome} \n Autor: ${livroescolhido.autor} \n Ano de publicação: ${livroescolhido.publicao} \n Avaliação: ${livroescolhido.avaliacao}`)

    } else {

        alert(`Livro não encontrado`)

    }


}



function encerrar() {

    alert(`Código finalizado!`)

}


function menu() {

    let esc = prompt(`- MENU - 
    A) Gerar Pokemon
    B)Capturar
    C)Histórico 
    D)Encerrar`)

    switch (esc) {

        case "A":
            gerar();
            break;

        case "B":
            taxacaptura();
            break;

        case "C":
            hitorico();
            break;

        case "D":
            encerrar();
            break;


    }


}

menu()