document.addEventListener('DOMContentLoaded', () => {
    const prontuarioForm = document.querySelector('form');
    const tabelaMedicacao = document.querySelector('.table-custom tbody');

    // 1. Função para Salvar o Prontuário
    prontuarioForm.addEventListener('submit', (e) => {
        e.preventDefault(); // Impede o recarregamento da página

        // Coleta os dados básicos
        const dadosProntuario = {
            paciente: {
                nome: document.getElementById('nome').value,
                idade: document.getElementById('idade').value,
                genero: document.getElementById('genero').value,
            },
            sinaisVitais: {
                temp: document.getElementById('temperatura').value,
                fc: document.getElementById('fc').value,
                pa: document.getElementById('pa').value,
                sat: document.getElementById('sat').value,
            },
            evolucao: {
                data: document.getElementById('data_evolucao').value,
                texto: document.getElementById('anotacoes').value,
            }
        };

        // Simulação de salvamento
        console.log("Salvando dados no sistema...", dadosProntuario);
        
        // Feedback visual
        exibirFeedback("Prontuário salvo com sucesso!", "success");
    });

    // 2. Validação de Sinais Vitais (Alerta Visual)
    const inputTemp = document.getElementById('temperatura');
    inputTemp.addEventListener('blur', () => {
        const temp = parseFloat(inputTemp.value);
        if (temp > 37.8) {
            inputTemp.style.borderColor = "#dc3545"; // Vermelho se houver febre
            console.warn("Atenção: Paciente febril.");
        } else {
            inputTemp.style.borderColor = ""; // Volta ao normal
        }
    });

    // 3. Função de Feedback (Toast/Alerta)
    function exibirFeedback(mensagem, tipo) {
        const btn = document.querySelector('.btn-primary');
        const originalText = btn.innerHTML;
        
        btn.innerHTML = "✅ Salvo!";
        btn.classList.replace('btn-primary', 'btn-success');
        btn.disabled = true;

        setTimeout(() => {
            alert(mensagem);
            btn.innerHTML = originalText;
            btn.classList.replace('btn-success', 'btn-primary');
            btn.disabled = false;
        }, 1000);
    }
});

/**
 * DICA: Para tornar o sistema ainda mais informativo, 
 * você poderia adicionar um botão "Adicionar Medicamento" 
 * que insere uma nova <tr> na tabela via JS.
 */