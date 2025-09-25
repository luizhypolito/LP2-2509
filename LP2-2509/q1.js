let despesas = []
let vendas = []

function atribuir() {

    let valornovo = Number(prompt("Digite o valor d a sua nova venda: "))
    vendas.push(valornovo)
    let total = 0
    total += valornovo

    mostrar(total)

}

function mostrar(total) {

    let vendasdia = Number(vendas.length)
    alert(`Total de vendas dia ${vendasdia}`)
    alert(`Valor total vandido: ${total}}`)


}

function atribuirdespesa() {

    let despesavalor = Number(prompt("Digite o valor de uma despesa:"))
    despesas.push(despesavalor)

}

function totaldespesa() {

    let despesasdia = Number(despesas.length)
    alert(`Total de despesas dia ${despesasdia}`)

}

function encerrar() {

    alert(`Despesas totais lançadas!`)

}

function operacao(esc, valortotal, totalvendas, totaldespesas, despesavalor) {

    switch (esc) {

        case "A":
            atribuir();
            break;

        case "B":
            mostrar(valortotal, totalvendas);
            break;

        case "C":
            atribuirdespesa();
            break;
        case "D":
            totaldespesa();
            break;
        case "E":
            encerrar();
            break;


    }
}

function menu() {

    do {
        var esc = prompt(` - MENU - 
    Escolha a opção de deseja realizar:  
    A) Inserir Valor de uma Venda
	B) Ver status das vendas do dia (numero de vendas e valor total vendido)
	C) Inserir Valor de uma Despesa 
	D) Ver total de despesas do dia
	E) Encerrar `)
        var resultado = operacao(esc)


    } while (esc != "E")


}

menu()