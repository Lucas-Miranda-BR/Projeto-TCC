/* Ajustes comuns do painel admin. */
document.addEventListener('DOMContentLoaded', function () {

    /* Preço compacto: até R$ 999.999,99 aparece inteiro; de 1 milhão em
       diante vira R$ 1M, R$ 1,5M, R$ 1B... (o valor completo fica no tooltip). */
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

/* Ícones de lápis e lixeira iguais em todas as páginas (inclusive onde ainda
   estiver o ícone antigo da biblioteca). */
document.addEventListener('DOMContentLoaded', function () {

    var LAPIS = '<svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20h9"/><path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z"/></svg>';
    var LIXO = '<svg class="ico-svg" viewBox="0 0 24 24" aria-hidden="true"><path d="M3 6h18"/><path d="M8 6V4h8v2"/><path d="M19 6l-1 14H6L5 6"/><path d="M10 11v6"/><path d="M14 11v6"/></svg>';

    function trocar(seletor, svg) {
        document.querySelectorAll('.admin-main ' + seletor).forEach(function (i) {
            i.insertAdjacentHTML('afterend', svg);
            i.remove();
        });
    }

    trocar('i.bi-pencil, .admin-main i.bi-pencil-square', LAPIS);
    trocar('i.bi-trash, i.bi-trash3', LIXO);
});

/* Janela de erro: fecha no botão, no fundo escuro ou com Esc */
document.addEventListener('DOMContentLoaded', function () {

    var modal = document.getElementById('adm-erro-modal');
    if (!modal) return;

    function fechar() {
        modal.classList.add('fechando');
        setTimeout(function () { modal.remove(); }, 160);
    }

    modal.querySelectorAll('[data-fechar-modal]').forEach(function (b) { b.addEventListener('click', fechar); });
    modal.addEventListener('click', function (e) { if (e.target === modal) fechar(); });
    document.addEventListener('keydown', function (e) { if (e.key === 'Escape') fechar(); });

    var botao = modal.querySelector('[data-fechar-modal]');
    if (botao) botao.focus();
});
