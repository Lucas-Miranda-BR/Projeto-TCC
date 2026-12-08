/* Paginação das listas de notificações (feita no navegador, sem mexer no controller).
   Cada lista é um bloco: seletor da lista, seletor dos itens e itens por página.
   Funciona junto com a pesquisa do admin: itens escondidos pela busca não contam. */
(function () {
    var LISTAS = [
        { lista: '.notificacoes-lista', item: '.notificacao-card', por: 6 },
        { lista: '.notificacoes-lista', item: '.notificacao-item', por: 8 }
    ];

    function criar(cfg) {
        var lista = document.querySelector(cfg.lista);
        if (!lista) return;
        var itens = [].slice.call(lista.querySelectorAll(cfg.item));
        if (!itens.length) return;

        var pagina = 1;
        var nav = document.createElement('nav');
        nav.className = 'paginacao';
        nav.setAttribute('aria-label', 'Paginação');
        lista.parentNode.insertBefore(nav, lista.nextSibling);

        function visiveis() {
            return itens.filter(function (i) { return i.style.display !== 'none'; });
        }

        function botao(txt, alvo, opc) {
            opc = opc || {};
            var b = document.createElement('button');
            b.type = 'button';
            b.className = 'pg-botao' + (opc.ativo ? ' ativo' : '') + (opc.seta ? ' seta' : '');
            b.innerHTML = txt;
            if (opc.rotulo) b.setAttribute('aria-label', opc.rotulo);
            if (opc.ativo) b.setAttribute('aria-current', 'page');
            if (opc.off) b.disabled = true;
            else b.addEventListener('click', function () { ir(alvo); });
            return b;
        }

        function numeros(total) {
            var out = [], i;
            if (total <= 7) { for (i = 1; i <= total; i++) out.push(i); return out; }
            out.push(1);
            var ini = Math.max(2, pagina - 1), fim = Math.min(total - 1, pagina + 1);
            if (pagina <= 3) { ini = 2; fim = 4; }
            if (pagina >= total - 2) { ini = total - 3; fim = total - 1; }
            if (ini > 2) out.push('…');
            for (i = ini; i <= fim; i++) out.push(i);
            if (fim < total - 1) out.push('…');
            out.push(total);
            return out;
        }

        function desenhar() {
            var v = visiveis();
            var total = Math.max(1, Math.ceil(v.length / cfg.por));
            if (pagina > total) pagina = total;
            itens.forEach(function (i) { i.classList.add('pg-oculto'); });
            v.slice((pagina - 1) * cfg.por, pagina * cfg.por).forEach(function (i) { i.classList.remove('pg-oculto'); });

            nav.innerHTML = '';
            nav.hidden = total <= 1;
            if (total <= 1) return;

            var de = (pagina - 1) * cfg.por + 1, ate = Math.min(pagina * cfg.por, v.length);
            var info = document.createElement('p');
            info.className = 'pg-info';
            info.textContent = 'Mostrando ' + de + '–' + ate + ' de ' + v.length;

            var barra = document.createElement('div');
            barra.className = 'pg-barra';
            barra.appendChild(botao('&lsaquo;', pagina - 1, { seta: true, off: pagina === 1, rotulo: 'Página anterior' }));
            numeros(total).forEach(function (n) {
                if (n === '…') { var s = document.createElement('span'); s.className = 'pg-pontos'; s.textContent = '…'; barra.appendChild(s); }
                else barra.appendChild(botao(String(n), n, { ativo: n === pagina, rotulo: 'Página ' + n }));
            });
            barra.appendChild(botao('&rsaquo;', pagina + 1, { seta: true, off: pagina === total, rotulo: 'Próxima página' }));

            nav.appendChild(barra);
            nav.appendChild(info);
        }

        function ir(n) {
            pagina = n;
            desenhar();
            var topo = lista.getBoundingClientRect().top + window.pageYOffset - 90;
            window.scrollTo({ top: topo, behavior: 'smooth' });
        }

        /* busca do admin: volta para a página 1 e recalcula */
        document.addEventListener('input', function () { pagina = 1; setTimeout(desenhar, 30); });
        if (window.MutationObserver) {
            new MutationObserver(function () { desenhar(); })
                .observe(lista, { attributes: true, attributeFilter: ['style'], subtree: true });
        }
        desenhar();
    }

    function iniciar() { LISTAS.forEach(criar); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
