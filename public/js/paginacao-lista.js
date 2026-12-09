/* Paginação das listas de notificações (feita no navegador, sem mexer no controller).
   Cada lista é um bloco: seletor da lista, seletor dos itens e itens por página.
   Funciona junto com a pesquisa do admin: itens escondidos pela busca não contam. */
(function () {
    var LISTAS = [
        { lista: '.notificacoes-lista', item: '.notificacao-card', por: 5 },
        { lista: '.notificacoes-lista', item: '.notificacao-item', por: 5 },
        /* tabelas: a barra de páginas vem depois do bloco que envolve a tabela */
        { lista: '#tabela-movimentacao', item: 'tr', por: function () { return window.innerWidth <= 700 ? 10 : 8; }, depois: '.dash-tabela-scroll', dinamica: true },
        { lista: '.descontos-tabela tbody', item: 'tr', por: function () { return window.innerWidth <= 700 ? 5 : 8; }, depois: '.descontos-tabela-wrapper', semOutra: '.descontos-paginacao nav' }
    ];

    function criar(cfg) {
        var lista = document.querySelector(cfg.lista);
        if (!lista) return;
        /* se o servidor já paginou a lista, não pagina de novo */
        if (cfg.semOutra && document.querySelector(cfg.semOutra)) return;
        var itens = [].slice.call(lista.querySelectorAll(cfg.item));
        if (!itens.length && !cfg.dinamica) return;
        var por = function () { return typeof cfg.por === 'function' ? cfg.por() : cfg.por; };

        var pagina = 1;
        var nav = document.createElement('nav');
        nav.className = 'paginacao';
        nav.setAttribute('aria-label', 'Paginação');
        var ancora = cfg.depois ? lista.closest(cfg.depois) : null;
        if (ancora) ancora.parentNode.insertBefore(nav, ancora.nextSibling);
        else lista.parentNode.insertBefore(nav, lista.nextSibling);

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
            if (cfg.dinamica) itens = [].slice.call(lista.querySelectorAll(cfg.item));
            /* linha "Carregando..." / "Nenhuma movimentação" não entra na paginação */
            if (cfg.dinamica && itens.length === 1 && itens[0].querySelector('td[colspan]')) { nav.hidden = true; nav.innerHTML = ''; return; }
            var v = visiveis();
            var total = Math.max(1, Math.ceil(v.length / por()));
            if (pagina > total) pagina = total;
            itens.forEach(function (i) { i.classList.add('pg-oculto'); });
            v.slice((pagina - 1) * por(), pagina * por()).forEach(function (i) { i.classList.remove('pg-oculto'); });

            nav.innerHTML = '';
            nav.hidden = total <= 1;
            if (total <= 1) return;

            var de = (pagina - 1) * por() + 1, ate = Math.min(pagina * por(), v.length);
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
            var busy = false;
            new MutationObserver(function () {
                if (busy) return;
                busy = true;
                desenhar();
                setTimeout(function () { busy = false; }, 0);
            }).observe(lista, cfg.dinamica
                ? { childList: true }
                : { attributes: true, attributeFilter: ['style'], subtree: true });
        }
        var larg = window.innerWidth;
        window.addEventListener('resize', function () { if (window.innerWidth !== larg) { larg = window.innerWidth; desenhar(); } });
        desenhar();
    }

    function iniciar() { LISTAS.forEach(criar); }
    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();
})();
