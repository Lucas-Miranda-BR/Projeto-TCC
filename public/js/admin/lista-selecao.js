/* Transforma os <select multiple> de "Descontos" em uma caixa única de itens
   selecionáveis, com busca e paginação. O <select> original continua no
   formulário (escondido) e é atualizado a cada clique, então o envio e o
   controller não mudam. */
document.addEventListener('DOMContentLoaded', function () {

    function norm(t) {
        return (t || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
    }

    function el(tag, cls, txt) {
        var e = document.createElement(tag);
        if (cls) e.className = cls;
        if (txt) e.textContent = txt;
        return e;
    }

    function montar(select) {

        var larga = !select.closest('.desconto-selecao-grid');
        var porPagina = larga ? 9 : 5;
        var itens = Array.prototype.map.call(select.options, function (o) {
            return { op: o, texto: o.textContent.trim(), busca: norm(o.textContent) };
        });
        var termo = '';
        var pagina = 1;

        var box = el('div', 'sel-box' + (larga ? ' sel-larga' : ''));
        var topo = el('div', 'sel-topo');
        var busca = el('input', 'sel-busca');
        busca.type = 'search';
        busca.placeholder = 'Buscar item...';
        busca.setAttribute('aria-label', 'Buscar item');
        var contador = el('span', 'sel-contador');
        topo.appendChild(busca);
        topo.appendChild(contador);

        var lista = el('div', 'sel-lista');
        var rodape = el('div', 'sel-rodape');
        var anterior = el('button', 'sel-pg', 'Anterior');
        var info = el('span', 'sel-info');
        var proxima = el('button', 'sel-pg', 'Próxima');
        anterior.type = proxima.type = 'button';
        rodape.appendChild(anterior);
        rodape.appendChild(info);
        rodape.appendChild(proxima);

        box.appendChild(topo);
        box.appendChild(lista);
        box.appendChild(rodape);

        select.style.display = 'none';
        select.setAttribute('aria-hidden', 'true');
        select.tabIndex = -1;
        select.parentNode.insertBefore(box, select.nextSibling);

        function filtrados() {
            return itens.filter(function (i) { return i.busca.indexOf(termo) !== -1; });
        }

        function atualizarContador() {
            var n = itens.filter(function (i) { return i.op.selected; }).length;
            contador.textContent = n === 1 ? '1 selecionado' : n + ' selecionados';
            contador.classList.toggle('ativo', n > 0);
        }

        function desenhar() {

            var f = filtrados();
            var total = Math.max(1, Math.ceil(f.length / porPagina));
            if (pagina > total) pagina = total;

            lista.innerHTML = '';

            f.slice((pagina - 1) * porPagina, pagina * porPagina).forEach(function (i) {
                var l = el('label', 'sel-item');
                var c = document.createElement('input');
                c.type = 'checkbox';
                c.checked = i.op.selected;
                c.addEventListener('change', function () {
                    i.op.selected = c.checked;
                    atualizarContador();
                });
                var t = el('span', 'sel-texto', i.texto);
                t.title = i.texto;
                l.appendChild(c);
                l.appendChild(t);
                lista.appendChild(l);
            });

            if (!f.length) {
                lista.appendChild(el('p', 'sel-vazio', itens.length ? 'Nenhum item encontrado.' : 'Nenhum item cadastrado.'));
            }

            info.textContent = pagina + ' de ' + total;
            anterior.disabled = pagina <= 1;
            proxima.disabled = pagina >= total;
            rodape.style.visibility = total > 1 ? 'visible' : 'hidden';
            atualizarContador();
        }

        busca.addEventListener('input', function () {
            termo = norm(busca.value.trim());
            pagina = 1;
            desenhar();
        });
        busca.addEventListener('keydown', function (e) { if (e.key === 'Enter') e.preventDefault(); });
        anterior.addEventListener('click', function () { pagina--; desenhar(); });
        proxima.addEventListener('click', function () { pagina++; desenhar(); });

        desenhar();
    }

    document.querySelectorAll('.desconto-selecao select[multiple]').forEach(montar);
});
