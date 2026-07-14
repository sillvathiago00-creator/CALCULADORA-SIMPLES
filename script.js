let expressao = "";

// 1. Quando você clica nos números ou sinais
function adicionarNaTela(valor) {
    const tela = document.getElementById("expressao-tela");

    // Se o visor estiver com "0", limpamos a tela e a variável antes de começar
    if (tela.innerText === "0" && valor !== '.') {
        expressao = "";
    }

    if (valor === '%') {
        expressao += '/100';
    } else {
        expressao += valor;
    }
    
    // Mostra o texto atualizado na tela cinza
    let expressaoParaMostrar = expressao.replace(/\/100/g, '%');
    tela.innerText = expressaoParaMostrar;
}

// 2. Quando você clica no botão de IGUAL (=)
function calcularResultado() {
    const visorResultado = document.getElementById("resultado-final");
    const visorExpressao = document.getElementById("expressao-tela");

    try {
        // Pegamos o texto que está visível na tela cinza
        let conta = visorExpressao.innerText;

        // Se houver algo para calcular e não for apenas o "0" inicial
        if (conta && conta !== "0") {
            // Substitui o sinal de '%' de volta para '/100' para que o JS entenda a matemática
            let contaFormatada = conta.replace(/%/g, '/100');

            // O eval() resolve a conta matemática (ex: "6+3" vira 9)
            let resultado = eval(contaFormatada);

            // Mostra o resultado final no visor de baixo (em destaque)
            visorResultado.innerText = resultado;

            // Atualiza a variável para que você possa continuar somando/subtraindo em cima do resultado obtido!
            expressao = resultado.toString();
        }
    } catch (erro) {
        // Se a conta for matematicamente impossível, mostra "Erro"
        visorResultado.innerText = "Erro";
        expressao = "";
    }
}

// 3. Botão 'C' (Limpar)
function limparTela() {
    expressao = "";
    document.getElementById("expressao-tela").innerText = "0";
    document.getElementById("resultado-final").innerText = "0";
}

// 4. Botão 'Del' (Apagar último caractere)
function apagarUltimo() {
    expressao = expressao.slice(0, -1);
    
    if (expressao === "") {
        document.getElementById("expressao-tela").innerText = "0";
    } else {
        let expressaoParaMostrar = expressao.replace(/\/100/g, '%');
        document.getElementById("expressao-tela").innerText = expressaoParaMostrar;
    }
}