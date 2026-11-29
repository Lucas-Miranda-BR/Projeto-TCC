/* Ajustes comuns do painel admin. */
document.addEventListener('DOMContentLoaded', function () {

    /* PÁGINA DE PROCEDIMENTOS (PARTE DO TEXTO DO PREÇO EXIBIDO)
    Preço compacto: até R$ 999.999,99 aparece inteiro; de 1 milhão em
       diante vira R$ 1M, R$ 1,5M, R$ 1B... 
       (o valor completo fica no tooltip). */
       
    document.querySelectorAll('.preco-procedimento').forEach(function (el) {

        var original = el.textContent.replace(/\s+/g, ' ').trim();
        var n = parseFloat(original.replace(/[^\d,]/g, '').replace(',', '.'));

        el.title = original;

        if (isNaN(n) || n < 1000000) return;

        var faixas = [[1e12, 'T'], [1e9, 'B'], [1e6, 'M']];

        for (var i = 0; i < faixas.length; i++) {
            if (n >= faixas[i][0]) {
                var v = (Math.floor(n / faixas[i][0] * 10) / 10)
                    .toLocaleString('pt-BR', { maximumFractionDigits: 1 });
                el.textContent = 'R$ ' + v + faixas[i][1];
                break;
            }
        }
    });

    /* Textos cortados com "..." ganham o texto completo como tooltip */
    document.querySelectorAll('.procedimentos-table .procedimento-nome, .procedimentos-table .procedimento-descricao, .procedimentos-table .tipo-badge')
        .forEach(function (el) { el.title = el.textContent.trim(); });
});
