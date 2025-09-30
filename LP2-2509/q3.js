let livros = []

function inserirdados() {

    let nome = String(prompt("Digite o nome do livro: "))
    let autor = String(prompt("Digite o autor do livro: "))
    let publicao = Number(prompt("Digite o ano de publicação do livro: "))
    let avaliacao = String(prompt("Digite a nota do livro: "))

    livros.push({ nome: nome, autor: autor, publicao: publicao, avaliacao: avaliacao });

    menu()


}

function todosnomes() {

    alert(`- NOMES DE TODOS OS LIVROS -`)

    for (i = 0; i < livros.length; i++) {

        alert(`Nome do livro ${i + 1}: ${livros[i].nome}`)

    }

}

function livrodados() {

    let I

    let livroesc = prompt(`Qual livro deseja ver as informações? `)
    livroescolhido = livros.find(I => I.nome === livroesc)

    if (livroescolhido) {

        alert(`- DADOS DO LIVRO - \n Nome : ${livroescolhido.nome} \n Autor: ${livroescolhido.autor} \n Ano de publicação: ${livroescolhido.publicao} \n Avaliação: ${livroescolhido.avaliacao}`)

    }  else {

        alert(`Livro não encontrado`)

    }


}

function autordados() {

    let I

    let autoresc = prompt(`Qual autor deseja ver? `)
    autorescolhido = livros.filter(I => livros.autor === autoresc)

    if (autorescolhido.length > 0 ) {

        for( let i = 0; i < autorescolhido.length; i ++){

            alert(`- DADOS DO LIVRO - \n Nome : ${autorescolhido.nome} \n Autor: ${autorescolhido.autor} \n Ano de publicação: ${autorescolhido.publicao} \n Avaliação: ${autorescolhido.avaliacao}`)

        }


    } else {

        prompt(`Autor não encontrado`)

    }

}

function encerrar() {

    alert(`Código finalizado!`)

}

function acao(esc) {

    switch (esc) {

        case "A":
            inserirdados();
            break;

        case "B":
            todosnomes();
            break;

        case "C":
            livrodados();
            break;
        case "D":
            autordados();
            break;
        case "E":
            encerrar();
            break;


    }
}

function menu() {

    do {
        var esc = prompt(` - MENU INICIAL - 
    Escolha a opção de deseja realizar:  
    A) Inserir dados de um livro
	B) Visualizar todos os livros inseridos
	C) Procurar dados de um livro 
	D) Procurar dados dos livros de um detrminado autor
	E) Encerrar `)
        var resultado = acao(esc)


    } while (esc != "E")


}

menu()