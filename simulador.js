// 1. Estado do Sistema (Banco de dados fictício)
let saldoUsuario = 1000;
const precoAtivo = 150;
const taxaRede = 0.05;

// 2. Mapeando os elementos da tela HTML para o JavaScript
const txtSaldo = document.getElementById('txt-saldo');
const inputQuantidade = document.getElementById('qtd-ativo');
const btnComprar = document.getElementById('btn-comprar');
const painelLog = document.getElementById('painel-log');

// 3. Função principal de negócio adaptada para a tela
function processarCompra() {
    // Captura o valor do input e converte para número inteiro
    let quantidade = parseInt(inputQuantidade.value);

    // Validação básica para evitar números negativos ou vazios
    if (isNaN(quantidade) || quantidade <= 0) {
        painelLog.innerHTML = "<span style='color: red;'>Erro: Digite uma quantidade válida.</span>";
        return;
    }

    let custoBruto = quantidade * precoAtivo;
    let valorTaxa = custoBruto * taxaRede;
    let custoTotal = custoBruto + valorTaxa;

    if (saldoUsuario >= custoTotal) {
        // Atualiza o saldo
        saldoUsuario = saldoUsuario - custoTotal;
        
        // Atualiza a interface gráfica do usuário
        txtSaldo.innerText = saldoUsuario.toFixed(2);
        
        // Exibe o recibo de sucesso na tela
        painelLog.innerHTML = `
            <span style='color: green;'>✔ Transação Sucesso!</span><br>
            Qtd: ${quantidade} | Taxa: R$ ${valorTaxa.toFixed(2)}<br>
            Total Debitado: R$ ${custoTotal.toFixed(2)}
        `;
    } else {
        // Exibe o erro na tela se não houver saldo
        painelLog.innerHTML = `<span style='color: red;'>❌ Erro: Saldo insuficiente. Custo Total: R$ ${custoTotal.toFixed(2)}</span>`;
    }
}

// 4. O Ouvinte de Eventos: Avisa o JS para rodar a função quando o botão for clicado
btnComprar.addEventListener('click', processarCompra);