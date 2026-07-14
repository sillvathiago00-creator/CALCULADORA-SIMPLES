let expressao = "";

// 1. Quando você clica nos números ou sinais
function adicionarNaTela(valor) {
    if (valor === '%') {
        // Se for o %, nós salvamos como '/100' por trás dos panos para a matemática funcionar
        expressao += '/100';
    } else {
        expressao += valor;
    }
    
    // Na tela cinza de cima, trocemos o '/100' por '%' para o usuário ver certinho
    let expressaoParaMostrar = expressao.replace(/\/100/g, '%');
    document.getElementById("expressao-tela").innerText = expressaoParaMostrar;
}

// 2. Quando você clica no botão de IGUAL (=)
function calcularResultado() {
    try {
        // Se a expressão terminar com algo como +50/100, precisamos ajustar para a matemática do JavaScript.
        // Vamos usar uma lógica segura para calcular a porcentagem
        let contaParaCalcular = expressao;
        
        // O eval agora vai conseguir ler os números divididos por 100 sem quebrar
        let resultadoFinal = eval(contaParaCalcular);
        
        if (resultadoFinal === Infinity || resultadoFinal === -Infinity || isNaN(resultadoFinal)) {
            document.getElementById("resultado-final").innerText = "Erro";
            return;
        }

        // Mostra o resultado correto na linha de BAIXO
        document.getElementById("resultado-final").innerText = resultadoFinal;
        expressao = resultadoFinal.toString();
        
    } catch (erro) {
        document.getElementById("resultado-final").innerText = "Erro";
    }
}

// 3. Botão 'C' (Limpar)
function limparTela() {
    expressao = "";
    document.getElementById("expressao-tela").innerText = "0";
    document.getElementById("resultado-final").innerText = "0";
}
function apagarUltimo() {
    // Corta o último número
    expressao = expressao.slice(0, -1);
    
    // Se a tela ficar totalmente vazia, coloca o "0" de volta
    if (expressao === "") {
        document.getElementById("expressao-tela").innerText = "0";
    } else {
        // Atualiza a tela com o que sobrou
        let expressaoParaMostrar = expressao.replace(/\/100/g, '%');
        document.getElementById("expressao-tela").innerText = expressaoParaMostrar;
    }
}